import ColorInfo from '@/components/features/color-picker/ColorInfo';
import ColorPreview from '@/components/features/color-picker/ColorPreview';
import type { Color } from '@/types/color';

interface ColorSwatchProps {
  color: Color;
}

export function ColorSwatch({ color }: ColorSwatchProps) {
  return (
    <div>
      <ColorPreview color={color} />
      <ColorInfo color={color} />
    </div>
  );
}
