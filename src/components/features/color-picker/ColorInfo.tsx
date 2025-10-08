import type { Color } from '@/types/color';

type ColorInfoProps = {
  color: Color;
};

export default function ColorInfo({ color }: ColorInfoProps) {
  return <div>{color.name}</div>;
}
