import { Slider } from '@/components/ui/slider';
import { useEffect, useState } from 'react';

interface ParameterSliderProps {
  label: string;
  value: number;
  // eslint-disable-next-line no-unused-vars
  onValueCommit: (value: number) => void;
  disabled?: boolean;
  max?: number;
  step?: number;
}

export default function ParameterSlider({
  label,
  value,
  onValueCommit,
  disabled = false,
  max = 100,
  step = 1,
}: ParameterSliderProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium">{label}</label>
        <span className="text-sm font-mono text-muted-foreground">
          {localValue}%
        </span>
      </div>
      <Slider
        value={[localValue]}
        onValueChange={(v) => setLocalValue(v[0])}
        onValueCommit={(v) => onValueCommit(v[0])}
        max={max}
        step={step}
        disabled={disabled}
        className="w-full"
      />
    </div>
  );
}
