import type { CoarseSample, Color, ColorGap } from '@/types/color';
import { getPercent } from './math';

/**
 * Generate array of hue values for coarse scanning
 * @param stepSize - Degrees between each sample
 * @returns Array of hue values from 0 to 359
 */
export function generateCoarseSamples(stepSize = 10): number[] {
  const samples: number[] = [];
  for (let h = 0; h < 360; h += stepSize) {
    samples.push(h);
  }
  return samples;
}

/**
 * Generate array of hue values to check in a gap
 * @param startHue - Starting hue (exclusive)
 * @param endHue - Ending hue (exclusive)
 * @returns Array of hue values between start and end
 */
export function generateGapHues(startHue: number, endHue: number): number[] {
  const hues: number[] = [];

  // Handle wraparound case (e.g., 350° to 10°)
  const end = endHue === 0 ? 360 : endHue;

  for (let h = startHue + 1; h < end; h++) {
    hues.push(h % 360); // Ensure we stay within 0-359
  }

  return hues;
}

export function processColorBatch(
  results: (Color | null)[],
  hues: number[],
): CoarseSample[] {
  const samples: CoarseSample[] = [];

  for (let i = 0; i < results.length; i++) {
    const color = results[i];
    if (color) {
      samples.push({
        h: hues[i],
        name: color.name,
        data: color,
      });
    }
  }

  return samples;
}

function areColorsDifferent(name1: string, name2: string): boolean {
  return name1.toLowerCase() !== name2.toLowerCase();
}

// find the gaps between adjacent samples where colors can change
export function findColorGaps(samples: CoarseSample[]): ColorGap[] {
  const gaps: ColorGap[] = [];

  for (let i = 0; i < samples.length; i++) {
    const current = samples[i];
    const next = samples[(i + 1) % samples.length];

    if (areColorsDifferent(current.name, next.name)) {
      gaps.push({
        startHue: current.h,
        endHue: next.h,
        startName: current.name,
        endName: next.name,
      });
    }
  }

  return gaps;
}

export function calculateScanStats(totalCalls: number, colorsFound: number) {
  const savedCalls = 360 - totalCalls;
  const percentSaved = getPercent(savedCalls, 360).toFixed(1);
  const avgDegreesPerColor = (360 / colorsFound).toFixed(1);

  return {
    totalCalls,
    savedCalls,
    percentSaved: parseFloat(percentSaved),
    colorsFound,
    avgDegreesPerColor: parseFloat(avgDegreesPerColor),
  };
}
