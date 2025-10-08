import { Badge } from '@/components/ui/badge';
import { CardContent } from '@/components/ui/card';
import type { Color } from '@/types/color';

interface ColorInfoProps {
  color: Color;
}

export default function ColorInfo({ color }: ColorInfoProps) {
  return (
    <CardContent className="p-3">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="font-semibold text-sm">{color.name}</h3>
        {color.exactMatch && (
          <Badge variant="secondary" className="text-xs">
            Perfect
          </Badge>
        )}
      </div>

      <div className="text-xs text-muted-foreground space-y-1">
        <div className="font-mono">Hue: {color.hue}°</div>
        <div className="font-mono">RGB: {color.rgb}</div>
        <div className="font-mono">HEX: {color.hex}</div>
        {color.distance !== undefined && color.distance > 0 && (
          <div className="font-mono">Distance: {color.distance}</div>
        )}
      </div>
    </CardContent>
  );
}
