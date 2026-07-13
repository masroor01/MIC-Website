/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, Database, BarChart4, Cpu, CheckCircle2, FileSpreadsheet, Building2, Quote } from "lucide-react";
import { SiteConfig } from "../types";

interface ProjectOverviewProps {
  siteConfig: SiteConfig;
}

export default function ProjectOverview({ siteConfig }: ProjectOverviewProps) {
  return (
    <div className="space-y-16">
      
      {/* SECTION 1: HERO / BANNER SUMMARY */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#064e3b] via-emerald-900 to-slate-900 rounded-lg border border-emerald-800 shadow-sm py-12 px-6 sm:px-12 text-white">
        {/* Abstract design elements representing data nodes */}
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-md text-[11px] font-mono tracking-wider uppercase">
            <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            {siteConfig?.heroTag || "HADPP-04 Project • J&K Government Holistic Agriculture"}
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif italic tracking-tight">
            {siteConfig?.heroTitle || "Transforming Value Chains through Economic Intelligence"}
          </h2>
          <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-3xl">
            {siteConfig?.heroDescription || "The Market Intelligence Cell (MIC) at SKUAST-Kashmir acts as a computational hub established..."}
          </p>
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6">
            <div className="p-3 bg-emerald-950/80 border border-emerald-800/80 rounded text-center">
              <span className="block text-2xl font-bold text-amber-400 font-mono">5+</span>
              <span className="text-[9px] text-emerald-300 uppercase tracking-wider font-mono">Core Crops Tracked</span>
            </div>
            <div className="p-3 bg-emerald-950/80 border border-emerald-800/80 rounded text-center">
              <span className="block text-2xl font-bold text-amber-400 font-mono">10+</span>
              <span className="text-[9px] text-emerald-300 uppercase tracking-wider font-mono">APMC Mandis Linked</span>
            </div>
            <div className="p-3 bg-emerald-950/80 border border-emerald-800/80 rounded text-center">
              <span className="block text-2xl font-bold text-amber-400 font-mono">94%</span>
              <span className="text-[9px] text-emerald-300 uppercase tracking-wider font-mono">ARIMA Price Accuracy</span>
            </div>
            <div className="p-3 bg-emerald-950/80 border border-emerald-800/80 rounded text-center">
              <span className="block text-2xl font-bold text-amber-400 font-mono">24h</span>
              <span className="text-[9px] text-emerald-300 uppercase tracking-wider font-mono">Telemetry Freshness</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: VICE-CHANCELLOR'S MESSAGE */}
      <section id="vc-message" className="bg-white rounded-lg border border-slate-200 p-6 sm:p-10 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* VC Profile Frame */}
          <div className="md:col-span-1 space-y-4 text-center">
            <div className="relative inline-block">
              <div className="absolute -inset-1 bg-gradient-to-tr from-emerald-600 to-amber-400 rounded-lg blur-xs opacity-60" />
              <img 
                src={siteConfig?.vcImageUrl || "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=350&auto=format&fit=crop"} 
                alt="Vice Chancellor, SKUAST-K" 
                className="relative rounded-lg w-48 h-48 sm:w-56 sm:h-56 object-cover mx-auto shadow-sm border border-slate-200"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 leading-snug">{siteConfig?.vcName || "Prof. (Dr.) Nazir Ahmad Ganai"}</h4>
              <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest mt-1">{siteConfig?.vcTitle || "Vice-Chancellor"}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">{siteConfig?.vcSub || "SKUAST-Kashmir, Shalimar Campus"}</p>
            </div>
            <div className="flex justify-center gap-1.5 text-[10px] text-slate-400 font-mono bg-slate-50 py-1.5 rounded border border-slate-200">
              <Building2 className="h-3.5 w-3.5 text-emerald-700" />
              <span>Patron, HADPP Project</span>
            </div>
          </div>

          {/* VC Message Body */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <Quote className="h-8 w-8 text-emerald-800 shrink-0 opacity-30" />
              <h3 className="text-xl sm:text-2xl font-serif italic text-slate-900 tracking-tight">
                {siteConfig?.vcMessageTitle || "Patron's Vision for Digitizing Agriculture"}
              </h3>
            </div>
            <div className="text-slate-600 text-sm sm:text-base leading-relaxed space-y-3.5">
              <p>
                "{siteConfig?.vcMessage1 || "At SKUAST-Kashmir, we are spearheading an agricultural renaissance..."}"
              </p>
              {siteConfig?.vcMessage2 && (
                <p>
                  "{siteConfig.vcMessage2}"
                </p>
              )}
              {siteConfig?.vcMessage3 && (
                <p>
                  "{siteConfig.vcMessage3}"
                </p>
              )}
            </div>
            <div className="pt-4 border-t border-slate-250 flex items-center justify-between text-[11px] font-mono text-slate-450">
              <span>Dated: July 2026</span>
              <span className="font-bold text-[#064e3b] uppercase">Shalimar, Srinagar</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: PROJECT INFORMATION & MANDATE */}
      <section id="project-mandate" className="bg-slate-50 rounded-lg border border-slate-200 p-6 sm:p-10 scroll-mt-24">
        <div className="max-w-3xl space-y-6">
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest border-b border-emerald-600/30 pb-1">
              HADPP-04 Mandate
            </span>
            <h3 className="text-xl sm:text-2xl font-serif italic text-slate-900 tracking-tight">
              Project Information & core Mandate
            </h3>
            <p className="text-slate-400 text-[10px] font-mono uppercase tracking-widest">
              DECISION SUPPORT ARCHITECTURE FOR SPATIAL VALUE CHAINS
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            
            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-3">
              <div className="h-10 w-10 bg-emerald-50 text-emerald-800 rounded flex items-center justify-center shrink-0 border border-emerald-100">
                <Database className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">1. Real-Time Telemetry & Price Scrapers</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Automated crawling of daily market arrivals, wholesale ranges, and quality calibrations from over 15 major Mandis across Northern and Western India, offering immediate feedback on price spreads.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-3">
              <div className="h-10 w-10 bg-amber-50 text-amber-800 rounded flex items-center justify-center shrink-0 border border-amber-100">
                <BarChart4 className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">2. Econometric ARIMA Forecasting</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Providing actionable 4-week forecasts on fruit crops like Apple and Cherry, modeled with seasonal adjustment layers (SARIMA) to optimize cold storage release cycles and shipping schedules.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-3">
              <div className="h-10 w-10 bg-indigo-50 text-indigo-800 rounded flex items-center justify-center shrink-0 border border-indigo-100">
                <Cpu className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">3. Logistics & Early Alerts</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                A real-time notification engine monitoring meteorological hazards, NH44 landslide blockades, and localized cold store humidity spikes to preempt quality degradation.
              </p>
            </div>

            <div className="p-5 bg-white border border-slate-200 rounded-lg shadow-2xs space-y-3">
              <div className="h-10 w-10 bg-rose-50 text-rose-800 rounded flex items-center justify-center shrink-0 border border-rose-100">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-800 text-sm sm:text-base">4. Academic Policy Series</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Authoring policy briefs, reports, and advisories to provide governmental institutions with structural econometric proof to subsidize regional cold chain assets.
              </p>
            </div>

          </div>

          {/* Quick core objectives list */}
          <div className="pt-6 space-y-4">
            <h4 className="font-bold text-slate-900 text-base">Key Strategic Goals for 2026-2027</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-650 leading-normal">
                  <strong className="text-slate-800">Eliminate Information Asymmetry:</strong> Delivering localized daily market telemetry straight to farmers via responsive mobile integrations.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-650 leading-normal">
                  <strong className="text-slate-800">Maximize Cold Storage Returns:</strong> Guiding growers on the exact statistical month to offload cold-stored Delicious apples to avoid national crop arrival waves.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-650 leading-normal">
                  <strong className="text-slate-800">Harness Spatial Arbitrage:</strong> Tracking the price arbitrage spread between regional mandis (Sopore, Parimpora) and distant terminal hubs (Mumbai, Delhi, Bangalore) live.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
