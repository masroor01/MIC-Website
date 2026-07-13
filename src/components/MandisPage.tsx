/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MandiInfo } from "../types";
import { Search, MapPin, Phone, Globe, ExternalLink, Filter, Star, Info } from "lucide-react";

interface MandisPageProps {
  mandis: MandiInfo[];
}

export default function MandisPage({ mandis }: MandisPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("All");

  // Get list of unique districts for filter dropdown
  const districts = ["All", ...Array.from(new Set(mandis.map((m) => m.district)))];

  // Filtering logic
  const filteredMandis = mandis.filter((mandi) => {
    const matchesSearch = 
      mandi.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mandi.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mandi.keyCommodities.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesDistrict = selectedDistrict === "All" || mandi.district === selectedDistrict;

    return matchesSearch && matchesDistrict;
  });

  return (
    <div className="space-y-8 font-sans">
      
      {/* Intro block */}
      <div className="bg-white p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
            APMC NETWORK
          </span>
          <span className="text-[10px] text-slate-400 font-mono">HADPP-04 DIRECTORY</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-serif italic text-slate-900 tracking-tight">
          Major Regional Wholesale Mandis & APMC Yards
        </h3>
        <p className="text-sm text-slate-550 leading-relaxed max-w-3xl">
          Wholesale markets in Jammu & Kashmir play an essential role in aggregating agricultural surplus. The Market Intelligence Cell tracks real-time arrivals and price dispersals across these active nodes, providing transparent data for cooperative trade modeling.
        </p>
      </div>

      {/* Directory Filter controls */}
      <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 rounded flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Mandi by name, district, or commodity..."
            className="w-full bg-white border border-slate-250 pl-10 pr-4 py-2.5 rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#064e3b] font-medium text-slate-700 font-mono"
          />
        </div>

        {/* District Filter menu */}
        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 flex items-center gap-1.5 font-semibold shrink-0">
            <Filter className="h-4 w-4 text-emerald-800" />
            Filter District:
          </span>
          <select
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="bg-white border border-slate-250 text-xs text-slate-800 rounded px-3 py-2.5 focus:ring-1 focus:ring-[#064e3b] font-medium cursor-pointer"
          >
            {districts.map((dist) => (
              <option key={dist} value={dist}>{dist}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Grid of Mandi Cards */}
      {filteredMandis.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMandis.map((mandi) => {
            const isActive = mandi.status === "Active";

            return (
              <div 
                key={mandi.id} 
                className="bg-white rounded border border-slate-200 p-5 flex flex-col justify-between hover:shadow-xs transition-shadow relative overflow-hidden group"
              >
                {/* Visual Status Tag */}
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-emerald-750 to-emerald-900" />

                <div className="space-y-4">
                  {/* Mandi Name */}
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                        {mandi.name}
                      </h4>
                      <span className={`px-2 py-0.5 text-[9px] font-bold font-mono uppercase rounded shrink-0 ${
                        isActive ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"
                      }`}>
                        {mandi.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1.5">
                      <MapPin className="h-3.5 w-3.5 text-red-500 shrink-0" />
                      <span>{mandi.district} District, J&K</span>
                    </div>
                  </div>

                  {/* Commodities Array */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      Core Commodities
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {mandi.keyCommodities.map((item, idx) => (
                        <span 
                          key={idx} 
                          className="px-2 py-0.5 text-[10px] bg-slate-50 text-slate-600 border border-slate-200 rounded font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Contacts */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded space-y-1">
                    <p className="text-[10px] font-mono uppercase font-bold text-slate-400">Mandi Administration</p>
                    <p className="text-xs font-semibold text-slate-800 leading-tight">{mandi.contactPerson}</p>
                    <p className="text-xs text-slate-500 font-mono flex items-center gap-1 mt-0.5">
                      <Phone className="h-3 w-3 text-emerald-700 shrink-0" />
                      {mandi.contactNumber}
                    </p>
                  </div>
                </div>

                {/* Mandi portal links */}
                <div className="pt-4 mt-5 border-t border-slate-150 flex items-center justify-between">
                  <span className="text-[9px] font-mono text-slate-400">AGMARKNET AGENT CODE</span>
                  {mandi.marketLink ? (
                    <a
                      href={mandi.marketLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs font-bold text-emerald-800 hover:text-amber-655 transition-colors cursor-pointer"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Agmarknet Portal
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="text-xs text-slate-300 font-medium">Link Pending</span>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-50 rounded border border-dashed border-slate-250">
          <Info className="h-8 w-8 text-slate-400 mx-auto mb-2" />
          <h4 className="font-bold text-slate-700 text-sm font-serif italic">No wholesale Mandis match criteria</h4>
          <p className="text-xs text-slate-400 mt-0.5 font-mono">Try searching for other districts or commodities</p>
        </div>
      )}

    </div>
  );
}
