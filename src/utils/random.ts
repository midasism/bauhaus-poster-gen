/**
 * @author midasgao
 * @date 2026-02-13
 */

import { Palette } from '../types';

export const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const getRandomElement = <T>(arr: T[] | readonly T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

export const getRandomColor = (palette: Palette): string => {
  return getRandomElement(palette.colors);
};

export const getRandomRotation = (): number => {
  return getRandomElement([0, 90, 180, 270]);
};

export const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};
