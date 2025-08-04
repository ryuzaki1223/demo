export interface GameObject {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PowerUp extends GameObject {
  type: 'health' | 'shield';
}
