/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { TrendingUp, TrendingDown, MinusCircle, Info, Calendar } from "lucide-react";
import { ForecastTickerItem } from "../types";

interface LiveTickerProps {
  forecasts: ForecastTickerItem[];
}

export default function LiveTicker({ forecasts }: LiveTickerProps) {
  const [selectedItem, setSelectedItem] = useState<ForecastTickerItem | null>(null);

  return (
    <div className="bg-[#052e16] border-y border-emerald-800 text-white select-none">
      
      {/* Upper bar indicating real-time feed status */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-[11px] font-mono text-emerald-300">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <span className="tracking-wider">LIVE FORECAST FEED (HADPP-04 ECONOMETRIC SIMULATION)</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span className="flex items-center gap-1"><Calendar className="h-3 w-3 text-amber-400" /> July 2026 Season</span>
          <span className="bg-emerald-900/60 px-2 py-0.5 rounded text-emerald-200 border border-emerald-700/50">CROP YEAR: 2026-27</span>
        </div>
      </div>

      {/* Interactive Continuous Marquee Container */}
      <div className="relative border-t border-emerald-800/80 bg-[#064e3b] overflow-hidden h-9 flex items-center group">
        
        {/* Lead Badge */}
        <div className="absolute left-0 top-0 bottom-0 px-3.5 bg-emerald-800 text-amber-300 font-bold text-[10px] uppercase tracking-widest flex items-center z-10 shadow-lg border-r border-emerald-700">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5 animate-pulse"></span>
          LIVE TRENDS
        </div>

        {/* Scrolling tape */}
        <div className="flex whitespace-nowrap animate-marquee py-1.5 pl-36 hover:[animation-play-state:paused] cursor-pointer">
          
          {/* We duplicate the array to guarantee seamless looping */}
          {[...forecasts, ...forecasts, ...forecasts].map((item, idx) => {
            const isUp = item.trend === "up";
            const isDown = item.trend === "down";

            return (
              <div
                key={`${item.id}-${idx}`}
                onClick={() => setSelectedItem(item)}
                className="inline-flex items-center gap-2.5 px-6 border-r border-emerald-800/60 hover:bg-emerald-850/60 transition-colors py-0.5 rounded"
              >
                <span className="font-bold text-white text-xs">{item.crop}</span>
                <span className="text-emerald-200/70 text-[11px] font-mono">({item.hub})</span>
                <span className="font-extrabold text-amber-300 text-xs font-mono">{item.priceRange}</span>
                
                <span className="text-[10px] text-emerald-200/60 font-mono">Arrivals: {item.arrivalQuantity}</span>

                <span className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${
                  isUp 
                    ? "bg-emerald-950 text-emerald-300 border border-emerald-800" 
                    : isDown 
                    ? "bg-red-950/60 text-red-300 border border-red-900/40" 
                    : "bg-emerald-900 text-slate-200 border border-emerald-800"
                }`}>
                  {isUp && <TrendingUp className="h-3 w-3" />}
                  {isDown && <TrendingDown className="h-3 w-3" />}
                  {!isUp && !isDown && <MinusCircle className="h-3 w-3" />}
                  {item.percentageChange}
                </span>
              </div>
            );
          })}

        </div>

        {/* Trail Fade effect */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none z-10" />
      </div>

      {/* Selected Item Modal Detail Overlay (Micro UX detail) */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs font-sans">
          <div className="bg-emerald-950 border border-emerald-800 rounded-xl max-w-md w-full p-6 text-white relative shadow-2xl">
            <h4 className="text-lg font-bold text-amber-400 flex items-center gap-2">
              <Info className="h-5 w-5 shrink-0" />
              Market Intelligence Detail
            </h4>
            <div className="mt-4 space-y-3.5">
              <div className="flex justify-between border-b border-emerald-900/60 pb-2">
                <span className="text-emerald-300 text-xs uppercase font-mono">Agricultural Commodity</span>
                <span className="font-bold text-slate-100">{selectedItem.crop}</span>
              </div>
              <div className="flex justify-between border-b border-emerald-900/60 pb-2">
                <span className="text-emerald-300 text-xs uppercase font-mono">Target Wholesale Hub</span>
                <span className="font-bold text-slate-100">{selectedItem.hub}</span>
              </div>
              <div className="flex justify-between border-b border-emerald-900/60 pb-2">
                <span className="text-emerald-300 text-xs uppercase font-mono">Wholesale Price Range</span>
                <span className="font-bold text-amber-300 font-mono">{selectedItem.priceRange}</span>
              </div>
              <div className="flex justify-between border-b border-emerald-900/60 pb-2">
                <span className="text-emerald-300 text-xs uppercase font-mono">Recent Daily Arrivals</span>
                <span className="font-bold text-slate-100 font-mono">{selectedItem.arrivalQuantity}</span>
              </div>
              <div className="flex justify-between pb-1">
                <span className="text-emerald-300 text-xs uppercase font-mono">Econometric 24h Trend</span>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-bold font-mono ${
                  selectedItem.trend === "up" 
                    ? "bg-emerald-900 text-emerald-400" 
                    : selectedItem.trend === "down" 
                    ? "bg-red-950 text-red-400" 
                    : "bg-slate-900 text-slate-300"
                }`}>
                  {selectedItem.trend === "up" ? "UPWARDS" : selectedItem.trend === "down" ? "DOWNWARDS" : "STABLE"}
                  ({selectedItem.percentageChange})
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedItem(null)}
                className="px-4 py-2 bg-emerald-850 hover:bg-emerald-800 text-xs font-bold text-white rounded-lg border border-emerald-700 cursor-pointer"
              >
                Dismiss View
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Simple marquee keyframe CSS injector */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
}
