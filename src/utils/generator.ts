/**
 * @author midasgao
 * @date 2026-02-13
 */

import { PosterConfig, Palette, Shape } from '../types';
import { SHAPE_TYPES } from '../constants';
import { getRandomInt, getRandomElement, getRandomColor, getRandomRotation, generateUUID } from './random';

export const generatePoster = (palette: Palette, gridSize: number, text: string): PosterConfig => {
  const shapes: Shape[] = [];

  // 1. Base Grid Layer: Fill most cells with basic shapes
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
       // 20% chance to leave empty
       if (Math.random() < 0.2) continue;

       const type = getRandomElement(SHAPE_TYPES);
       const color = getRandomColor(palette);
       const rotation = getRandomRotation();
       
       shapes.push({
         id: generateUUID(),
         type,
         color,
         rotation,
         x,
         y,
         width: 1,
         height: 1,
         zIndex: 10,
         opacity: 1,
       });
    }
  }

  // 2. Large Accent Shapes (Background)
  const numLargeShapes = getRandomInt(1, 3);
  for (let i = 0; i < numLargeShapes; i++) {
     const size = getRandomInt(2, Math.min(2, gridSize));
     const x = getRandomInt(0, gridSize - size);
     const y = getRandomInt(0, gridSize - size);
     
     shapes.push({
         id: generateUUID(),
         type: getRandomElement(['circle', 'rectangle', 'semi-circle']),
         color: getRandomColor(palette),
         rotation: getRandomRotation(),
         x,
         y,
         width: size,
         height: size,
         zIndex: 5,
         opacity: 0.8,
     });
  }

  // 3. Overlay Shapes (Foreground details)
  const numOverlayShapes = getRandomInt(2, 5);
  for (let i = 0; i < numOverlayShapes; i++) {
      const x = getRandomInt(0, gridSize - 1);
      const y = getRandomInt(0, gridSize - 1);
      
      shapes.push({
          id: generateUUID(),
          type: getRandomElement(['line', 'circle', 'triangle']),
          color: getRandomColor(palette),
          rotation: getRandomRotation(),
          x,
          y,
          width: 1,
          height: 1,
          zIndex: 20,
          opacity: 0.9,
      });
  }

  return {
    gridSize,
    palette,
    shapes,
    text,
    titleVisible: true,
  };
};
