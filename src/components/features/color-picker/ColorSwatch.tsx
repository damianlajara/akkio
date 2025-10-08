import ColorInfo from '@/components/features/color-picker/ColorInfo';
import ColorPreview from '@/components/features/color-picker/ColorPreview';
import { Card } from '@/components/ui/card';
import type { Color } from '@/types/color';
import { memo } from 'react';

interface ColorSwatchProps {
  color: Color;
  // eslint-disable-next-line no-unused-vars
  onClick?: (color: Color) => void;
}

export const ColorSwatch = memo(
  function ColorSwatch({ color, onClick }: ColorSwatchProps) {
    const handleClick = () => onClick?.(color);
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onClick?.(color);
      }
    };

    return (
      <Card
        title={color.name}
        className="overflow-hidden hover:shadow-lg transition-all animate-in fade-in duration-300 pt-0 gap-2 cursor-pointer focus-visible:outline-none
  focus-visible:ring-2 focus-visible:ring-neutral-400"
        onClick={handleClick}
        tabIndex={0}
        role="button"
        onKeyDown={handleKeyDown}
      >
        <ColorPreview color={color} />
        <ColorInfo color={color} />
      </Card>
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.color === nextProps.color &&
      prevProps.onClick === nextProps.onClick
    );
  },
);
