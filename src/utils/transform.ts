import type { Color, ColorApiResponse } from '@/types/color';

export function transformApiResponse(
  data: ColorApiResponse,
  hue: number,
): Color {
  return {
    name: data.name.value,
    hue,
    rgb: data.rgb.value,
    hex: data.hex.value,
    hsl: data.hsl.value,
    distance: data.name.distance,
    exactMatch: data.name.exact_match_name,
  };
}

export function sortColorsByHue(colors: Color[]): Color[] {
  return [...colors].sort((a, b) => a.hue - b.hue);
}
