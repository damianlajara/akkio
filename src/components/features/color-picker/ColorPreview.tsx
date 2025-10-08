import type { Color } from '@/types/color';

interface ColorPreviewProps {
  color: Color;
}

export default function ColorPreview({ color }: ColorPreviewProps) {
  return <div className="h-24 w-full" style={{ backgroundColor: color.hex }} />;
}
