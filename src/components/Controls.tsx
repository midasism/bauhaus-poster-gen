/**
 * @author midasgao
 * @date 2026-02-13
 */

import React from 'react';
import { useStore } from '../store';
import { PALETTES, GRID_SIZES } from '../constants';
import { RefreshCw, Download, Grid, Palette as PaletteIcon, Type } from 'lucide-react';
import { toPng, toSvg } from 'html-to-image';
import { clsx } from 'clsx';

interface ControlsProps {
  onDownloadStart?: () => void;
  onDownloadEnd?: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ onDownloadStart, onDownloadEnd }) => {
  const { config, setPalette, setGridSize, setText, regenerate } = useStore();

  const handleDownload = async (format: 'png' | 'svg') => {
    const node = document.getElementById('poster-canvas');
    if (!node) return;
    
    onDownloadStart?.();

    try {
      const options = { pixelRatio: 2, cacheBust: true };
      let dataUrl;
      const filename = `bauhaus-poster-${Date.now()}`;

      if (format === 'png') {
        dataUrl = await toPng(node, options);
      } else {
        dataUrl = await toSvg(node, options);
      }
      
      const link = document.createElement('a');
      link.download = `${filename}.${format}`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to download', err);
    } finally {
      onDownloadEnd?.();
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl w-full max-w-sm flex flex-col gap-8 border border-white/20">
       {/* Header */}
       <div className="flex items-center justify-between border-b pb-4 border-gray-100">
         <h2 className="text-lg font-bold text-gray-800">Configuration</h2>
         <button 
           onClick={regenerate}
           className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
           title="Regenerate"
         >
           <RefreshCw className="w-5 h-5 text-gray-500 group-hover:rotate-180 transition-transform duration-500" />
         </button>
       </div>

       {/* Palette Selector */}
       <div className="space-y-3">
         <div className="flex items-center gap-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
           <PaletteIcon size={14} /> Palette
         </div>
         <div className="grid grid-cols-1 gap-2">
           {PALETTES.map((palette) => (
             <button
               key={palette.name}
               onClick={() => setPalette(palette)}
               className={clsx(
                 "flex items-center gap-3 p-2 rounded-lg border transition-all hover:bg-gray-50",
                 config.palette.name === palette.name ? "border-blue-500 ring-1 ring-blue-500 bg-blue-50/50" : "border-gray-200"
               )}
             >
               <div className="flex -space-x-1">
                 {palette.colors.map((c, i) => (
                   <div key={i} className="w-4 h-4 rounded-full border border-white shadow-sm" style={{ backgroundColor: c }} />
                 ))}
               </div>
               <span className="text-sm font-medium text-gray-700">{palette.name}</span>
             </button>
           ))}
         </div>
       </div>

       {/* Grid Size */}
       <div className="space-y-3">
         <div className="flex items-center gap-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
           <Grid size={14} /> Grid System
         </div>
         <div className="flex gap-2">
           {GRID_SIZES.map((size) => (
             <button
               key={size}
               onClick={() => setGridSize(size)}
               className={clsx(
                 "flex-1 py-2 px-4 rounded-lg text-sm font-medium border transition-all",
                 config.gridSize === size 
                   ? "bg-gray-900 text-white border-gray-900" 
                   : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
               )}
             >
               {size} × {size}
             </button>
           ))}
         </div>
       </div>

       {/* Typography */}
       <div className="space-y-3">
         <div className="flex items-center gap-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
           <Type size={14} /> Typography
         </div>
         <input 
           type="text" 
           value={config.text}
           onChange={(e) => setText(e.target.value)}
           maxLength={12}
           className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold uppercase tracking-wider"
         />
       </div>

       {/* Actions */}
       <div className="pt-4 border-t border-gray-100 flex gap-2">
         <button
           onClick={() => handleDownload('png')}
           className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-2.5 rounded-lg text-sm font-medium transition-colors"
         >
           <Download size={16} /> Export PNG
         </button>
         <button
            onClick={() => handleDownload('svg')}
            className="px-3 py-2.5 border border-gray-200 hover:bg-gray-50 rounded-lg text-gray-600 transition-colors"
            title="Export SVG"
         >
            SVG
         </button>
       </div>
    </div>
  );
};
