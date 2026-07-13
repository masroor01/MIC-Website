/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Publication } from "../types";
import { FileText, Download, Search, Tag, Filter, FileSpreadsheet, Calendar, Info, CheckCircle2 } from "lucide-react";

interface PublicationsPageProps {
  publications: Publication[];
}

export default function PublicationsPage({ publications }: PublicationsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [downloadNotification, setDownloadNotification] = useState<string | null>(null);

  const categories = ["All", "Research Paper", "Policy Brief", "Annual Report", "Newsletter", "Advisory"];

  const filteredPublications = publications.filter((pub) => {
    const matchesSearch = 
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.summary.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === "All" || pub.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleDownload = (pub: Publication) => {
    // Simulate high-quality professional PDF generation and browser file download triggers
    setDownloadNotification(pub.title);
    setTimeout(() => {
      setDownloadNotification(null);
    }, 4000);
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Intro block */}
      <div className="bg-white p-6 sm:p-8 rounded-lg border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-block px-2 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
            Academic Research
          </span>
          <span className="text-[10px] text-slate-400 font-mono">HADPP-04 COMPENDIUM</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-serif italic text-slate-900 tracking-tight">
          Research Publications, Policy Briefs & Extension Reports
        </h3>
        <p className="text-sm text-slate-550 leading-relaxed max-w-3xl">
          Review econometric papers, early-warning reports, and market advisories authored by the Market Intelligence Cell under the HADPP-04 Project framework. Our research drives policy decisions on cold storage allocation and cold chain logistics.
        </p>
      </div>

      {/* Filter and Search bars */}
      <div className="bg-slate-50 border border-slate-200 p-4 sm:p-5 rounded flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        
        {/* Search bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Publications by title, keywords, authors..."
            className="w-full bg-white border border-slate-250 pl-10 pr-4 py-2.5 rounded text-xs focus:outline-none focus:ring-1 focus:ring-[#064e3b] font-medium text-slate-700 font-mono"
          />
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded text-xs font-medium border transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#064e3b] text-amber-300 border-[#064e3b] font-bold"
                  : "bg-white text-slate-600 border-slate-250 hover:bg-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* List of Publications */}
      {filteredPublications.length > 0 ? (
        <div className="space-y-6">
          {filteredPublications.map((pub) => {
            const isFeatured = pub.isFeatured;

            return (
              <div 
                key={pub.id}
                className={`bg-white rounded border transition-all p-5 sm:p-6 flex flex-col md:flex-row md:items-start md:justify-between gap-6 hover:shadow-xs hover:border-emerald-300 ${
                  isFeatured ? "border-amber-300 ring-1 ring-amber-100/50" : "border-slate-200"
                }`}
              >
                
                {/* Book icon and Main details */}
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded shrink-0 ${isFeatured ? "bg-amber-50 text-amber-700 border border-amber-100" : "bg-emerald-50 text-emerald-800 border border-emerald-100"}`}>
                    <FileText className="h-6 w-6" />
                  </div>
                  
                  <div className="space-y-2">
                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 text-[9px] font-bold font-mono uppercase rounded ${
                        isFeatured ? "bg-amber-105 text-amber-900 border border-amber-200" : "bg-slate-100 text-slate-700 border border-slate-200"
                      }`}>
                        {pub.category}
                      </span>
                      {isFeatured && (
                        <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-emerald-900 text-emerald-200">
                          ★ Featured Publication
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 flex items-center gap-1 font-mono font-bold uppercase ml-auto sm:ml-0">
                        <Calendar className="h-3 w-3 text-amber-550" /> Published {pub.year}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 leading-snug tracking-tight">
                      {pub.title}
                    </h4>

                    {/* Authors */}
                    <p className="text-xs text-slate-650 font-semibold font-mono">
                      By: {pub.authors}
                    </p>

                    {/* Journal source */}
                    <p className="text-[11px] text-emerald-800 font-bold font-sans italic">
                      Source: {pub.journalOrPublisher}
                    </p>

                    {/* Abstract summary */}
                    <p className="text-xs text-slate-500 leading-relaxed pt-1.5 font-sans">
                      {pub.summary}
                    </p>

                  </div>
                </div>

                {/* Download Button Frame */}
                <div className="md:border-l md:border-slate-100 md:pl-6 shrink-0 flex items-center md:flex-col md:justify-center gap-3">
                  <button
                    onClick={() => handleDownload(pub)}
                    className="w-full px-4 py-2.5 bg-emerald-900 hover:bg-emerald-850 text-white rounded-lg text-xs font-bold font-mono tracking-wide flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    DOWNLOAD PDF
                  </button>
                  <span className="text-[9px] font-mono text-slate-400 hidden md:block">
                    SIZE: 2.4 MB (PDF)
                  </span>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
          <Info className="h-8 w-8 text-slate-400 mx-auto mb-2" />
          <h4 className="font-bold text-slate-700 text-sm">No research papers match your filter</h4>
          <p className="text-xs text-slate-400 mt-0.5">Try selecting another compendium category or keyword</p>
        </div>
      )}

      {/* Pixel-perfect Download Toast Notifications (Micro UX feedback) */}
      {downloadNotification && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-slate-900 text-white border border-slate-800 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <div className="p-2 bg-emerald-600 text-white rounded-lg shrink-0">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-bold text-amber-400">Compendium Download Success</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-xs">{downloadNotification}</p>
          </div>
        </div>
      )}

    </div>
  );
}
