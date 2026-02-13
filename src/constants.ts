/**
 * @author midasgao
 * @date 2026-02-13
 */

import { Palette, ShapeType } from './types';

export const PALETTES: Palette[] = [
  {
    name: 'Bauhaus Classic',
    colors: ['#E3342F', '#F6993F', '#3490DC', '#1A202C'], // Red, Yellow, Blue, Black
    background: '#F8FAFC', // Cream/White
  },
  {
    name: 'Swiss Style',
    colors: ['#1A202C', '#FFFFFF', '#002FA7', '#FF4500'], // Black, White, Klein Blue, Orange Red
    background: '#E2E8F0', // Light Gray
  },
  {
    name: 'Minimal Mono',
    colors: ['#000000', '#333333', '#666666'],
    background: '#FFFFFF',
  }
];

export const SHAPE_TYPES: ShapeType[] = ['rectangle', 'circle', 'quarter-circle', 'triangle', 'semi-circle', 'line'];

export const GRID_SIZES = [3, 4];
