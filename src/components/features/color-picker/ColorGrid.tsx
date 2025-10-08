import { CopyButton } from '@/components/CopyButton';
import { ColorSwatch } from '@/components/features/color-picker/ColorSwatch';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from '@/components/ui/item';
import type { Color } from '@/types/color';
import { useCallback, useState } from 'react';

interface ColorGridProps {
  colors: Color[];
}
export default function ColorGrid({ colors }: ColorGridProps) {
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);

  const handleColorClick = useCallback((color: Color) => {
    setSelectedColor(color);
  }, []);

  const handleOpenChange = useCallback((open: boolean) => {
    if (!open) setSelectedColor(null);
  }, []);

  if (!colors.length) return null;

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-baseline gap-3">
          <h2 className="text-2xl font-bold">Colors</h2>
          <span className="text-muted-foreground">
            {colors.length} {colors.length === 1 ? 'color' : 'colors'}
          </span>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
          {colors.map((color) => (
            <ColorSwatch
              key={`${color.name}-${color.hue}`}
              color={color}
              onClick={handleColorClick}
            />
          ))}
        </div>
      </div>
      <Dialog open={!!selectedColor} onOpenChange={handleOpenChange}>
        <DialogContent className="pt-12">
          {selectedColor && (
            <>
              <div
                style={{ backgroundColor: selectedColor?.hex }}
                className="p-4 rounded-xl"
              >
                <div
                  style={{ backgroundColor: selectedColor?.hex }}
                  className="h-[14rem] lg:h-[21rem] rounded-lg border-[5px] border-white"
                ></div>
              </div>
              <h2 className="text-5xl font-medium text-center py-4 font-mono">
                {selectedColor.name}
              </h2>
              <Item variant="outline" className="bg-background">
                <ItemContent>
                  <ItemTitle>Hex Value</ItemTitle>
                  <ItemDescription className="font-mono">
                    {selectedColor.hex}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <CopyButton text={selectedColor.hex} />
                </ItemActions>
              </Item>
              <Item variant="outline" className="bg-background">
                <ItemContent>
                  <ItemTitle>RGB Value</ItemTitle>
                  <ItemDescription className="font-mono">
                    {selectedColor.rgb}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <CopyButton text={selectedColor.rgb} />
                </ItemActions>
              </Item>
              <Item variant="outline" className="bg-background">
                <ItemContent>
                  <ItemTitle>HSL Value</ItemTitle>
                  <ItemDescription className="font-mono">
                    {selectedColor.hsl}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <CopyButton text={selectedColor.hsl} />
                </ItemActions>
              </Item>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
