export interface DesignStyle {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompt: string;
}

export interface StyledRoom {
  id: string;
  originalImage: string;
  styledImage: string;
  style: DesignStyle;
  createdAt: Date;
}

export interface ComparisonPair {
  original: string;
  styled: string;
  style: DesignStyle;
}
