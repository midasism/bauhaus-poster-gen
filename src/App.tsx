/**
 * @author midasgao
 * @date 2026-02-13
 */

import React, { useState } from 'react';
import { useStore } from './store';
import { Poster } from './components/Poster';
import { Controls } from './components/Controls';
import { Loader2 } from 'lucide-react';

function App() {
  const config = useStore((state) => state.config);
  const [isExporting, setIsExporting] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row items-center justify-center p-4 lg:p-12 gap-12 font-sans text-gray-900 overflow-hidden">
      
      {/* Left: Poster Preview */}
      <div className="flex-1 flex items-center justify-center relative w-full perspective-[2000px]">
         <div className="relative group transition-transform duration-500 hover:rotate-y-1 hover:rotate-x-1">
            {/* Shadow/Frame Effect */}
            <div className="absolute inset-0 bg-black/20 transform translate-x-8 translate-y-8 rounded-sm blur-2xl transition-all duration-700 group-hover:translate-x-12 group-hover:translate-y-12 group-hover:blur-3xl opacity-60" />
            
            <Poster 
              id="poster-canvas" 
              config={config} 
              width={500} 
              height={700}
              scale={0.8} 
              className="relative z-10 border-[16px] border-white shadow-2xl bg-white"
            />
         </div>
      </div>

      {/* Right: Controls */}
      <div className="flex-shrink-0 z-20 relative">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
        <Controls 
          onDownloadStart={() => setIsExporting(true)}
          onDownloadEnd={() => setIsExporting(false)}
        />
      </div>

      {/* Loading Overlay */}
      {isExporting && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
           <div className="bg-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in fade-in zoom-in duration-200">
             <Loader2 className="animate-spin text-blue-600" />
             <span className="font-medium text-gray-800">Generating High-Res Export...</span>
           </div>
        </div>
      )}
    </div>
  );
}

export default App;
