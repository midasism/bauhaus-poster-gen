/**
 * @author midasgao
 * @date 2026-02-13
 */

import { create } from 'zustand';
import { PosterConfig, Palette } from './types';
import { generatePoster } from './utils/generator';
import { PALETTES } from './constants';

interface AppState {
  config: PosterConfig;
  setPalette: (palette: Palette) => void;
  setGridSize: (size: number) => void;
  setText: (text: string) => void;
  regenerate: () => void;
}

export const useStore = create<AppState>((set, get) => ({
  config: generatePoster(PALETTES[0], 3, 'BAUHAUS'),
  
  setPalette: (palette) => set((state) => {
    // Regenerate shapes with new palette colors
    const newConfig = generatePoster(palette, state.config.gridSize, state.config.text);
    return { config: newConfig };
  }),
  
  setGridSize: (gridSize) => set((state) => ({
    config: generatePoster(state.config.palette, gridSize, state.config.text)
  })),

  setText: (text) => set((state) => ({
    config: { ...state.config, text }
  })),

  regenerate: () => set((state) => ({
    config: generatePoster(state.config.palette, state.config.gridSize, state.config.text)
  })),
}));
