import ColorPicker from '@/components/features/color-picker';
import {
  DEFAULT_LIGHTNESS_VALUE,
  DEFAULT_SATURATION_VALUE,
} from '@/constants/color';
import { useEffect } from 'react';
import { scanForHues } from './api/color';

export default function App() {
  useEffect(() => {
    // prefetch the default slider values for instant feedback!
    requestIdleCallback(() => {
      scanForHues(DEFAULT_SATURATION_VALUE, DEFAULT_LIGHTNESS_VALUE).catch(
        () => {
          return null;
        },
      );
    });
  }, []);

  return (
    <div className="min-h-screen bg-background p-8">
      <ColorPicker />
      <footer className="flex mx-auto justify-center items-center pt-8">
        <small className="text-muted-foreground text-center">
          {'Made with love by Damian Lajara :)'}
        </small>
      </footer>
    </div>
  );
}
