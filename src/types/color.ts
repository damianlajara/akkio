export interface Color {
  name: string;
  hue: number;
  rgb: string;
  hex: string;
  distance?: number;
  exactMatch?: boolean;
}

export interface ColorApiResponse {
  hex: {
    value: string;
    clean: string;
  };
  rgb: {
    r: number;
    g: number;
    b: number;
    value: string;
  };
  hsl: {
    h: number;
    s: number;
    l: number;
    value: string;
  };
  name: {
    value: string;
    closest_named_hex: string;
    exact_match_name: boolean;
    distance: number;
  };
}
