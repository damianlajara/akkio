import { scanForHues } from '@/api/color';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  DEFAULT_LIGHTNESS_VALUE,
  DEFAULT_SATURATION_VALUE,
} from '@/constants/color';
import type { Color } from '@/types/color';
import { getPercent } from '@/utils/math';
import { calculateScanStats } from '@/utils/scan';
import { useCallback, useState } from 'react';
import ColorGrid from './ColorGrid';
import EmptyFallback from './EmptyFallback';
import ParameterSlider from './ParameterSlider';
import StickyProgressBar from './StickyProgressBar';

export default function ColorPicker() {
  const [saturation, setSaturation] = useState(DEFAULT_SATURATION_VALUE);
  const [lightness, setLightness] = useState(DEFAULT_LIGHTNESS_VALUE);
  const [colors, setColors] = useState<Color[]>([]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStats, setScanStats] = useState<{
    totalCalls: number;
    progress: string;
    progressPercent: number;
    duration?: number;
  } | null>(null);

  const handleSaturationChange = useCallback((value: number) => {
    setSaturation(value);
  }, []);

  const handleLightnessChange = useCallback((value: number) => {
    setLightness(value);
  }, []);

  const handleScan = async (): Promise<void> => {
    setIsScanning(true);
    setColors([]);
    const startTime = Date.now();
    setScanStats({
      totalCalls: 0,
      progress: 'Fetching...',
      progressPercent: 0,
    });

    try {
      const result = await scanForHues(
        saturation,
        lightness,
        (currentColors, stats) => {
          /*
            Instead of waiting with skeletons and empty messages, I decided on
            updating the UI progressively as colors are found for a better UX
           */
          setColors(currentColors);

          const progressPercent = getPercent(stats.completed, stats.total);

          setScanStats({
            totalCalls: stats.completed,
            progress: `Found (${currentColors.length} colors)`,
            progressPercent: Math.min(progressPercent, 99),
            duration: Date.now() - startTime,
          });
        },
      );

      setColors(result.colors);

      const duration = Date.now() - startTime;
      const stats = calculateScanStats(result.totalCalls, result.colors.length);

      setScanStats({
        totalCalls: result.totalCalls,
        progress: `Complete! Found ${result.colors.length} colors with ${result.totalCalls} API calls (${stats.percentSaved}% reduction)`,
        progressPercent: 100,
        duration,
      });
    } catch (error) {
      console.error('Scan failed:', error);
      setScanStats({
        totalCalls: 0,
        progress: `Error: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
        progressPercent: 0,
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <>
      <StickyProgressBar scanStats={scanStats} colorsFound={colors.length} />

      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">
              Color Swatches Generator
            </h1>
            <p className="text-muted-foreground">
              Automatically generates all possible hues from the given
              saturation and lightness values
            </p>
            <small className="block">
              <a
                href="https://akkio.notion.site/Color-Swatches-9f76cf88f21f4233a04f2f39b13f6c7e"
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className="text-muted-foreground">Assessment here:</span>
                <span className="text-blue-500 hover:text-blue-800 pl-1">
                  https://akkio.notion.site/Color-Swatches-9f76cf88f21f4233a04f2f39b13f6c7e
                </span>
              </a>
            </small>
            <small className="block">
              <a
                href="https://www.thecolorapi.com/docs"
                target="_blank"
                rel="noreferrer noopener"
              >
                <span className="text-muted-foreground">API here:</span>
                <span className="text-blue-500 hover:text-blue-800 pl-1">
                  https://www.thecolorapi.com/docs
                </span>
              </a>
            </small>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>HSL Picker</CardTitle>
              <CardDescription>
                Adjust and apply saturation and lightness values, then generate
                your color swatches!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <ParameterSlider
                label="Saturation"
                value={saturation}
                onValueCommit={handleSaturationChange}
                disabled={isScanning}
              />
              <ParameterSlider
                label="Lightness"
                value={lightness}
                onValueCommit={handleLightnessChange}
                disabled={isScanning}
              />
              <Separator />
              <Button
                onClick={() => void handleScan()}
                disabled={isScanning}
                className="w-full"
                size="lg"
              >
                {isScanning ? 'Loading...' : 'Generate Colors'}
              </Button>
            </CardContent>
          </Card>

          <ColorGrid colors={colors} />
          {colors.length === 0 && !isScanning && <EmptyFallback />}
        </div>
      </div>
    </>
  );
}
