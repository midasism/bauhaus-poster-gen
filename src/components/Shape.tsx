/**
 * @author midasgao
 * @date 2026-02-13
 */

import React from 'react';
import { motion } from 'framer-motion';
import { Shape as ShapeType } from '../types';

interface ShapeProps {
  shape: ShapeType;
  cellSize: number;
}

export const Shape: React.FC<ShapeProps> = ({ shape, cellSize }) => {
  const { type, color, rotation, width, height, opacity, zIndex, x, y } = shape;

  const style: React.CSSProperties = {
    position: 'absolute',
    left: x * cellSize,
    top: y * cellSize,
    width: width * cellSize,
    height: height * cellSize,
    rotate: `${rotation}deg`,
    zIndex: zIndex,
    mixBlendMode: 'multiply',
    pointerEvents: 'none', // Allow clicking through if needed
  };

  const renderPath = () => {
    switch (type) {
      case 'rectangle':
        return <rect x="0" y="0" width="100" height="100" fill={color} />;
      case 'circle':
        return <circle cx="50" cy="50" r="50" fill={color} />;
      case 'quarter-circle':
        // Top-left quarter circle
        return <path d="M100,0 A100,100 0 0,1 0,100 L0,0 Z" fill={color} />;
      case 'triangle':
        // Right-angled triangle (bottom-left)
        return <polygon points="0,0 100,100 0,100" fill={color} />;
      case 'semi-circle':
        // Top half semi-circle
        return <path d="M0,50 A50,50 0 0,1 100,50 L100,100 L0,100 Z" fill={color} transform="scale(1, 2) translate(0, -25)" />; 
        // Wait, scaling might be complex. Let's simplify: 
        // Just a half circle fitting in the box.
        // M0,100 A50,50 0 0,1 100,100 Z is a semi circle at bottom?
        // Let's use a simple semi-circle that takes up half the space? 
        // Or one that is stretched?
        // Let's go with a semi-circle that is a full 100x100 block but only half filled.
        // Bottom half:
        // return <path d="M0,50 A50,50 0 0,0 100,50 L100,100 L0,100 Z" fill={color} />;
      case 'line':
        return <rect x="40" y="0" width="20" height="100" fill={color} />;
      default:
        return <rect x="0" y="0" width="100" height="100" fill={color} />;
    }
  };
  
  // Correction for semi-circle to be more "Bauhaus"
  const getPath = () => {
      switch (type) {
        case 'rectangle':
            return <rect x="0" y="0" width="100" height="100" fill={color} />;
        case 'circle':
            return <circle cx="50" cy="50" r="50" fill={color} />;
        case 'quarter-circle':
            return <path d="M0,0 L100,0 A100,100 0 0,1 0,100 Z" fill={color} />; // Top-Left corner is the center of the circle? No.
            // If it's a quarter circle IN a square:
            // Center at top-left (0,0), radius 100.
            // path: M0,0 L100,0 A100,100 0 0,1 0,100 Z
            // This fills the top-left quadrant if the center was 0,0.
            // Actually standard quarter circle tile usually fills one corner.
            // Let's say we want the curve to be from top-right to bottom-left.
            // Center at top-left (0,0). Arc to (0,100).
            // M0,0 L100,0 A100,100 0 0,1 0,100 Z -> Fills the top-left area.
        case 'triangle':
            return <polygon points="0,0 100,100 0,100" fill={color} />; // Bottom-Left Triangle
        case 'semi-circle':
            return <path d="M0,50 A50,50 0 0,1 100,50 L100,100 L0,100 Z" fill={color} />; // Bottom half filled
        case 'line':
             return (
                 <g transform="rotate(45, 50, 50)">
                     <rect x="40" y="-50" width="20" height="200" fill={color} />
                 </g>
             );
      }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: opacity ?? 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} // Spring-like ease
      style={style}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        {getPath()}
      </svg>
    </motion.div>
  );
};
