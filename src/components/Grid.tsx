/**
 * @author midasgao
 * @date 2026-02-13
 */

import React from 'react';
import { Shape as ShapeType } from '../types';
import { Shape } from './Shape';

interface GridProps {
  size: number; // 3 or 4
  shapes: ShapeType[];
  width: number; // pixel width of container
  height: number; // pixel height of container
  showGridLines?: boolean;
}

export const Grid: React.FC<GridProps> = ({ size, shapes, width, height, showGridLines = true }) => {
  const cellSize = width / size;

  return (
    <div 
      style={{ 
        width, 
        height, 
        position: 'relative', 
        // overflow: 'hidden' // Allow shapes to bleed slightly if needed, but usually we want clean cuts
      }}
    >
      {showGridLines && (
        <div className="absolute inset-0 pointer-events-none z-50">
           {/* Vertical Lines */}
           {Array.from({ length: size - 1 }).map((_, i) => (
             <div 
               key={`v-${i}`} 
               className="absolute bg-black/5"
               style={{ 
                 left: (i + 1) * cellSize, 
                 top: 0, 
                 bottom: 0, 
                 width: 1 
               }} 
             />
           ))}
           {/* Horizontal Lines */}
           {Array.from({ length: size - 1 }).map((_, i) => (
             <div 
               key={`h-${i}`} 
               className="absolute bg-black/5"
               style={{ 
                 top: (i + 1) * cellSize, 
                 left: 0, 
                 right: 0, 
                 height: 1 
               }} 
             />
           ))}
        </div>
      )}

      {shapes.map((shape) => (
        <Shape key={shape.id} shape={shape} cellSize={cellSize} />
      ))}
    </div>
  );
};
