/**
 * @author midasgao
 * @date 2026-02-13
 */

import React from 'react';
import { PosterConfig } from '../types';
import { Grid } from './Grid';
import { clsx } from 'clsx';
import { getRandomInt } from '../utils/random';

interface PosterProps {
  config: PosterConfig;
  width?: number;
  height?: number;
  className?: string;
  id?: string;
  scale?: number;
}

export const Poster: React.FC<PosterProps> = ({ config, width = 600, height = 800, className, id, scale = 1 }) => {
  const { gridSize, palette, shapes, text, titleVisible } = config;
  
  // Padding around the grid
  const padding = 60 * scale;
  const availableWidth = width - (padding * 2);
  const gridWidth = availableWidth;
  
  // Noise texture for paper effect
  const noiseSvg = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E`;

  return (
    <div 
      id={id}
      className={clsx("relative overflow-hidden flex flex-col shadow-xl", className)}
      style={{ 
        width, 
        height, 
        backgroundColor: palette.background,
        color: palette.colors[palette.colors.length - 1] // Default text color usually black/dark
      }}
    >
      {/* Paper Texture Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-[100] mix-blend-multiply opacity-20"
        style={{ backgroundImage: `url("${noiseSvg}")` }}
      />
      
      {/* Main Grid Area */}
      <div className="flex-1 flex items-start justify-center pt-16">
        <Grid 
          size={gridSize} 
          shapes={shapes} 
          width={gridWidth} 
          height={gridWidth} 
        />
      </div>

      {/* Typography Section */}
      {titleVisible && (
        <div className="absolute bottom-0 left-0 right-0 p-8 z-[60]">
           <div className="flex flex-col gap-2">
             <h1 
               className="font-bold uppercase tracking-tighter leading-none break-words"
               style={{ 
                 fontSize: `${4 * scale}rem`,
                 color: palette.colors[0], // Primary accent
                 mixBlendMode: 'difference'
               }} 
             >
               {text}
             </h1>
             
             <div className="w-full h-1 bg-current opacity-20 my-4" />
             
             <div className="flex justify-between items-end font-mono text-xs opacity-70">
                <div className="flex flex-col">
                  <span>FIG. {getRandomInt(1, 100)}</span>
                  <span>BAUHAUS ARCHIVE</span>
                </div>
                <div className="flex flex-col text-right">
                  <span>GENERATIVE STUDY</span>
                  <span>{new Date().getFullYear()}</span>
                </div>
             </div>
           </div>
        </div>
      )}
    </div>
  );
};
