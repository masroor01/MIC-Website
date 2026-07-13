/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GalleryItem } from "../types";
import { Image as ImageIcon, Video as VideoIcon, Eye, Calendar, Tag, Info, X, Maximize2 } from "lucide-react";

interface GalleryPageProps {
  gallery: GalleryItem[];
}

export default function GalleryPage({ gallery }: GalleryPageProps) {
  const [activeTab, setActiveTab] = useState<"photo" | "video">("photo");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  const categories = ["All", "Events", "Field Visits", "Lab Work", "Workshops", "Farmer Outreach"];

  // Filtering logic
  const filteredItems = gallery.filter((item) => {
    const matchesTab = item.type === activeTab;
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesTab && matchesCategory;
  });

  return (
    <div className="space-y-8 font-sans">
      
      {/* Intro block */}
      <div className="bg-white p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
            Project Compendium
          </span>
          <span className="text-[10px] text-slate-400 font-mono">HADPP-04 COMPILATION</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-serif italic text-slate-900 tracking-tight">
          Market Intelligence Media Gallery
        </h3>
        <p className="text-sm text-slate-550 leading-relaxed max-w-3xl">
          Visual chronicles of our workshops, interactive labs, farmer meetings, and technical reviews across the Jammu and Kashmir fruit-growing zones.
        </p>
      </div>

      {/* Tab Selectors & Category Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-4">
        
        {/* Photos vs Videos tabs */}
        <div className="flex border border-slate-200 rounded p-1 bg-slate-105 max-w-xs shrink-0">
          <button
            onClick={() => setActiveTab("photo")}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded transition-all cursor-pointer ${
              activeTab === "photo" ? "bg-white text-emerald-950 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <ImageIcon className="h-4 w-4 text-emerald-800" />
            Photos
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold rounded transition-all cursor-pointer ${
              activeTab === "video" ? "bg-white text-emerald-950 shadow-xs" : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <VideoIcon className="h-4 w-4 text-emerald-800" />
            Videos
          </button>
        </div>

        {/* Categorization filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#064e3b] text-amber-300 border-[#064e3b] font-bold"
                  : "bg-white text-slate-600 border-slate-250 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Grid Display */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="group bg-white rounded border border-slate-200 overflow-hidden shadow-2xs hover:shadow-xs transition-all flex flex-col cursor-pointer"
              onClick={() => item.type === "photo" && setSelectedPhoto(item)}
            >
              
              {/* Media Container */}
              <div className="relative aspect-video bg-slate-900 overflow-hidden shrink-0">
                
                {item.type === "photo" ? (
                  <>
                    <img 
                      src={item.mediaUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover state overlay */}
                    <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="p-2.5 bg-white/90 text-emerald-950 rounded-full shadow-lg">
                        <Maximize2 className="h-5 w-5" />
                      </div>
                    </div>
                  </>
                ) : (
                  /* Video representation */
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-white relative">
                    <div className="absolute inset-0 bg-slate-900/90 pointer-events-none" />
                    <img 
                      src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=400&auto=format&fit=crop" 
                      alt="video thumbnail" 
                      className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none"
                    />
                    <div className="relative p-3 bg-red-600 text-white rounded-full shadow-lg mb-2">
                      <VideoIcon className="h-5 w-5 fill-current" />
                    </div>
                    <span className="relative text-[10px] font-mono tracking-widest text-red-400 font-bold uppercase">
                      COMPILATION BROADCAST
                    </span>
                    <p className="relative text-xs text-slate-300 font-medium px-4 mt-1">
                      Interactive Video Demonstration Panel
                    </p>
                  </div>
                )}

                {/* Left corner Category Label */}
                <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[9px] font-bold font-mono tracking-wider bg-emerald-950/85 text-amber-400 rounded-sm">
                  {item.category}
                </span>

              </div>

              {/* Text Meta info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-900 text-sm leading-tight line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
                
                <div className="pt-2 border-t border-slate-50 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>HADPP-04 BROADCAST</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> July 2026
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <Info className="h-8 w-8 text-slate-400 mx-auto mb-2" />
          <h4 className="font-bold text-slate-700 text-sm">No items matching criteria</h4>
          <p className="text-xs text-slate-400 mt-0.5">Change selected categories to discover media archives</p>
        </div>
      )}

      {/* Photo Lightbox Dialog Overlay */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs font-sans"
          onClick={() => setSelectedPhoto(null)}
        >
          <div 
            className="bg-slate-950 border border-slate-800 rounded-2xl max-w-3xl w-full overflow-hidden text-white relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* High-res image */}
            <div className="aspect-video w-full bg-slate-900">
              <img 
                src={selectedPhoto.mediaUrl} 
                alt={selectedPhoto.title} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Info and captions */}
            <div className="p-6 space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 text-[9px] font-bold font-mono tracking-wider bg-emerald-900 text-amber-300 rounded uppercase">
                  {selectedPhoto.category}
                </span>
                <span className="text-[10px] text-slate-400 font-mono uppercase">HADPP-04 SURVEY PHOTO</span>
              </div>
              <h4 className="text-lg font-bold text-slate-100">{selectedPhoto.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{selectedPhoto.description}</p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
