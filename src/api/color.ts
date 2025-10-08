import type { Color } from '@/types/color';

const API_BASE = 'https://www.thecolorapi.com/id';

export async function fetchColor(
  h: number,
  s: number,
  l: number,
): Promise<Color | null> {
  console.log(API_BASE, h, s, l);
  return null;
}
