import type { Color } from '@/types/color';

type ColorPreviewProps = {
  color: Color;
};

export default function ColorPreview({ color }: ColorPreviewProps) {
  return <div>{color.hex}</div>;
}
