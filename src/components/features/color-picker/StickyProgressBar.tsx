import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

const DEBUG = true;

interface StickyProgressBarProps {
  scanStats: {
    totalCalls: number;
    progress: string;
    progressPercent: number;
    duration?: number;
  } | null;
  colorsFound: number;
}

export default function StickyProgressBar({
  scanStats,
  colorsFound,
}: StickyProgressBarProps) {
  if (!scanStats || scanStats.progressPercent >= 100) {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 animate-in slide-in-from-top duration-300">
      <div className="backdrop-blur-md bg-background/80 border-b shadow-sm">
        <div
          className={cn('max-w-7xl mx-auto', DEBUG && 'px-4 py-3 space-y-2')}
        >
          {DEBUG && (
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">{scanStats.progress}</span>
              <div className="flex gap-4 text-muted-foreground">
                <span className="font-mono">
                  {scanStats.totalCalls} API calls
                </span>
                <span className="font-mono">{colorsFound} colors</span>
                {scanStats.duration !== undefined && (
                  <span className="font-mono">
                    {(scanStats.duration / 1000).toFixed(2)}s
                  </span>
                )}
              </div>
            </div>
          )}
          <Progress value={scanStats.progressPercent} className="h-1.5" />
        </div>
      </div>
    </div>
  );
}
