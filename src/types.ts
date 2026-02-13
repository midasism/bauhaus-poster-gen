/**
 * @author midasgao
 * @date 2026-02-13
 */

export type ShapeType = 'rectangle' | 'circle' | 'quarter-circle' | 'triangle' | 'semi-circle' | 'line';

export interface Palette {
  name: string;
  colors: string[];
  background: string;
}

export interface Shape {
  id: string;
  type: ShapeType;
  color: string;
  rotation: number; // 0, 90, 180, 270
  x: number; // grid x
  y: number; // grid y
  width: number; // grid units
  height: number; // grid units
  zIndex: number;
  opacity?: number;
}

export interface PosterConfig {
  gridSize: number; // 3 or 4
  palette: Palette;
  shapes: Shape[];
  text: string;
  titleVisible: boolean;
}
