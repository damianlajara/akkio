import type { CoarseSample, Color, ColorApiResponse } from '@/types/color';
import { chunk } from '@/utils/batch';
import { getCacheKey, getFromCache, setInCache } from '@/utils/cache';
import {
  findColorGaps,
  generateCoarseSamples,
  generateGapHues,
  processColorBatch,
} from '@/utils/scan';
import { sortColorsByHue, transformApiResponse } from '@/utils/transform';

const API_BASE = 'https://www.thecolorapi.com/id';
const BATCH_SIZE = 8;

export async function fetchColor(
  h: number,
  s: number,
  l: number,
): Promise<Color | null> {
  const cacheKey = getCacheKey(h, s, l);
  const cached = getFromCache<Color>(cacheKey);
  if (cached) {
    return cached;
  }
  try {
    const response = await fetch(`${API_BASE}?hsl=${h},${s}%,${l}%`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = (await response.json()) as ColorApiResponse;
    const color = transformApiResponse(data, h);
    setInCache(cacheKey, color);
    return color;
  } catch (error) {
    console.error(`Error fetching color at H=${h}, S=${s}, L=${l}:`, error);
    return null;
  }
}

export async function fetchColorBatch(
  hues: number[],
  s: number,
  l: number,
): Promise<(Color | null)[]> {
  const promises = hues.map((h) => fetchColor(h, s, l));
  return Promise.all(promises);
}

export async function scanForHues(
  s: number,
  l: number,
  onProgress?: (
    // eslint-disable-next-line no-unused-vars
    colors: Color[],
    // eslint-disable-next-line no-unused-vars
    stats: { completed: number; total: number },
  ) => void,
): Promise<{ colors: Color[]; totalCalls: number }> {
  const colors = new Map<string, Color>();
  let totalCalls = 0;

  // broad scan with 10degree increments to see where colors change
  const coarseSamples: CoarseSample[] = [];
  const coarseHues = generateCoarseSamples(10);
  const coarseBatches = chunk(coarseHues, BATCH_SIZE);

  for (const batch of coarseBatches) {
    const results = await fetchColorBatch(batch, s, l);
    totalCalls += batch.length;

    const batchSamples = processColorBatch(results, batch);
    coarseSamples.push(...batchSamples);

    // save unique colors
    for (const sample of batchSamples) {
      if (!colors.has(sample.name)) {
        colors.set(sample.name, sample.data);
        console.log(`found initial color ${sample.name}`);
      }
    }

    // Note: Updates progress after each batch but we can prob batch this too to avoid so many frequent updates
    if (onProgress) {
      onProgress(Array.from(colors.values()), {
        completed: totalCalls,
        total: coarseHues.length,
      });
    }
  }

  // fine scan in between the degrees missed above if we detected color changes
  const gaps = findColorGaps(coarseSamples);
  const allGapHues: number[] = [];

  for (const gap of gaps) {
    const gapHues = generateGapHues(gap.startHue, gap.endHue);
    allGapHues.push(...gapHues);
  }

  const totalExpected = coarseHues.length + allGapHues.length;
  const gapBatches = chunk(allGapHues, BATCH_SIZE);

  for (const batch of gapBatches) {
    const results = await fetchColorBatch(batch, s, l);
    totalCalls += batch.length;

    for (let i = 0; i < results.length; i++) {
      const color = results[i];
      if (color && !colors.has(color.name)) {
        colors.set(color.name, color);
        console.log(`found new color: ${color.name} at ${batch[i]}°`);
      }
    }

    if (onProgress) {
      onProgress(Array.from(colors.values()), {
        completed: totalCalls,
        total: totalExpected,
      });
    }
  }
  const sortedColors = sortColorsByHue(Array.from(colors.values()));

  return { colors: sortedColors, totalCalls };
}
