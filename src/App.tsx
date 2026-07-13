/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import LiveTicker from "./components/LiveTicker";
import ProjectOverview from "./components/ProjectOverview";
import DataDashboard from "./components/DataDashboard";
import TeamShowcase from "./components/TeamShowcase";
import MandisPage from "./components/MandisPage";
import PublicationsPage from "./components/PublicationsPage";
import GalleryPage from "./components/GalleryPage";
import InsightsPage from "./components/InsightsPage";
import AdminPanel from "./components/AdminPanel";

import {
  initialCropData,
  initialTickerForecasts,
  initialMandis,
  initialPublications,
  initialGallery,
  initialWidgets,
  initialTeam,
  defaultSiteConfig
} from "./mockData";

import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle2, 
  SlidersHorizontal, 
  ShieldCheck, 
  AlertTriangle,
  Layers,
  ChevronRight
} from "lucide-react";

export default function App() {
  // Navigation & Sub-navigation states
  const [view, setView] = useState<string>("home");
  const [subView, setSubView] = useState<"dashboard" | "forecast" | "market-insights" | "early-warning">("forecast");
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);

  // Administrative State variables with LocalStorage Persistence
  const [cropData, setCropData] = useState(() => {
    const saved = localStorage.getItem("hadpp_cropData");
    return saved ? JSON.parse(saved) : initialCropData;
  });

  const [forecasts, setForecasts] = useState(() => {
    const saved = localStorage.getItem("hadpp_forecasts");
    return saved ? JSON.parse(saved) : initialTickerForecasts;
  });

  const [mandis, setMandis] = useState(() => {
    const saved = localStorage.getItem("hadpp_mandis");
    return saved ? JSON.parse(saved) : initialMandis;
  });

  const [publications, setPublications] = useState(() => {
    const saved = localStorage.getItem("hadpp_publications");
    return saved ? JSON.parse(saved) : initialPublications;
  });

  const [gallery, setGallery] = useState(() => {
    const saved = localStorage.getItem("hadpp_gallery");
    return saved ? JSON.parse(saved) : initialGallery;
  });

  const [widgets, setWidgets] = useState(() => {
    const saved = localStorage.getItem("hadpp_widgets");
    return saved ? JSON.parse(saved) : initialWidgets;
  });

  const [team, setTeam] = useState(() => {
    const saved = localStorage.getItem("hadpp_team");
    return saved ? JSON.parse(saved) : initialTeam;
  });

  const [siteConfig, setSiteConfig] = useState(() => {
    const saved = localStorage.getItem("hadpp_siteConfig");
    return saved ? JSON.parse(saved) : defaultSiteConfig;
  });

  // Sync state variables back to LocalStorage when they change
  useEffect(() => {
    localStorage.setItem("hadpp_cropData", JSON.stringify(cropData));
  }, [cropData]);

  useEffect(() => {
    localStorage.setItem("hadpp_forecasts", JSON.stringify(forecasts));
  }, [forecasts]);

  useEffect(() => {
    localStorage.setItem("hadpp_mandis", JSON.stringify(mandis));
  }, [mandis]);

  useEffect(() => {
    localStorage.setItem("hadpp_publications", JSON.stringify(publications));
  }, [publications]);

  useEffect(() => {
    localStorage.setItem("hadpp_gallery", JSON.stringify(gallery));
  }, [gallery]);

  useEffect(() => {
    localStorage.setItem("hadpp_widgets", JSON.stringify(widgets));
  }, [widgets]);

  useEffect(() => {
    localStorage.setItem("hadpp_team", JSON.stringify(team));
  }, [team]);

  useEffect(() => {
    localStorage.setItem("hadpp_siteConfig", JSON.stringify(siteConfig));
  }, [siteConfig]);

  const setViewAndSubView = (newView: string, newSubView?: string) => {
    setView(newView);
    if (newSubView) {
      setSubView(newSubView as any);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* 1. Portal Navigation Header */}
      <Header 
        currentView={view} 
        currentSubView={subView} 
        setView={setViewAndSubView} 
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
      />

      {/* 2. Horizontal continuous Price Ticker Banner */}
      <LiveTicker forecasts={forecasts} />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        
        {/* 3. Interactive Admin Simulator Alert Panel */}
        {isAdminMode && (
          <div className="animate-fade-in">
            <AdminPanel 
              forecasts={forecasts}
              setForecasts={setForecasts}
              widgets={widgets}
              setWidgets={setWidgets}
              publications={publications}
              setPublications={setPublications}
              mandis={mandis}
              setMandis={setMandis}
              team={team}
              setTeam={setTeam}
              gallery={gallery}
              setGallery={setGallery}
              siteConfig={siteConfig}
              setSiteConfig={setSiteConfig}
              cropData={cropData}
              setCropData={setCropData}
              onClose={() => setIsAdminMode(false)}
            />
          </div>
        )}

        {/* 4. Dynamic Router / View Controller */}
        {view === "home" && (
          <div className="space-y-16">
            
            {/* Upper Project Overview Introduction */}
            <ProjectOverview siteConfig={siteConfig} />

            {/* Smart Price Forecasts Section */}
            <section id="seasonal-forecast" className="scroll-mt-24 space-y-6">
              <div className="space-y-3">
                <span className="inline-block px-2.5 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
                  HADPP-04 Smart Outlook
                </span>
                <h3 className="text-2xl font-serif italic text-slate-900 tracking-tight">
                  Daily Market Price Forecasts & Seasonal Advisories
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
                  Real-time daily prices and seasonal status alerts managed by the Market Intelligence Cell (MIC) forecasting models.
                </p>
              </div>

              {/* Embed Container styled beautifully */}
              <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs overflow-hidden">
                {widgets.find((w) => w.id === "forecast") ? (
                  <div 
                    className="w-full overflow-auto"
                    dangerouslySetInnerHTML={{ 
                      __html: widgets.find((w) => w.id === "forecast")!.embedCode 
                    }} 
                  />
                ) : (
                  <div className="text-center py-12 text-slate-400 font-medium">
                    Smart forecast widget is currently offline.
                  </div>
                )}
              </div>
            </section>

            {/* J&K Crops Telemetry & Interactive Charts */}
            <section id="crops-dashboard" className="scroll-mt-24">
              <div className="space-y-3 mb-6">
                <span className="inline-block px-2.5 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
                  Statistical Repository
                </span>
                <h3 className="text-2xl font-serif italic text-slate-900 tracking-tight">
                  Agricultural Area, Production, and Yield Analytics
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
                  Analyze dynamic area, production, and yield registers compiled for key Kashmiri crops between 2020 and 2024. Use selectors to segment and audit specific crop varieties.
                </p>
              </div>
              
              <DataDashboard cropData={cropData} />
            </section>

            {/* Academic Core Project Members & VC Message */}
            <section id="project-personnel" className="scroll-mt-24 space-y-6">
              <div className="space-y-2">
                <span className="inline-block px-2.5 py-0.5 text-[10px] font-mono font-bold tracking-widest bg-emerald-100 text-emerald-800 border border-emerald-200 rounded uppercase">
                  Project Governance
                </span>
                <h3 className="text-2xl font-serif italic text-slate-900 tracking-tight">
                  Academic Officers & Team Members
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
                  The Market Intelligence Cell is staffed by faculty members, econometrics experts, and computer scientists working at SKUAST-K Shalimar Campus.
                </p>
              </div>

              <TeamShowcase team={team} />
            </section>

          </div>
        )}

        {/* INSIGHTS SUBPAGES VIEW (Tableau/PowerBI Widget embedding target) */}
        {view === "insights" && (
          <div className="animate-fade-in">
            <InsightsPage 
              subView={subView} 
              widgets={widgets}
              setSubView={(sub) => setSubView(sub)}
            />
          </div>
        )}

        {/* APMC REGIONAL MANDIS VIEW */}
        {view === "mandis" && (
          <div className="animate-fade-in">
            <MandisPage mandis={mandis} />
          </div>
        )}

        {/* SCHOLARLY PUBLICATIONS COMPENDIUM VIEW */}
        {view === "publications" && (
          <div className="animate-fade-in">
            <PublicationsPage publications={publications} />
          </div>
        )}

        {/* GRAPHIC MEDIA GALLERY VIEW */}
        {view === "gallery" && (
          <div className="animate-fade-in">
            <GalleryPage gallery={gallery} />
          </div>
        )}

      </main>

      {/* 5. Institutional Footer */}
      <footer className="bg-[#042f1a] text-white border-t border-emerald-900 mt-16">
        
        {/* Upper footer grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            
            {/* Division 1: Bio */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 bg-white rounded flex items-center justify-center font-extrabold text-xs text-emerald-950 border border-amber-400">
                  MIC
                </div>
                <div>
                  <h4 className="font-bold text-sm tracking-tight text-white leading-none">Market Intelligence Cell</h4>
                  <span className="text-[10px] text-emerald-300 font-mono tracking-wide">SKUAST-Kashmir</span>
                </div>
              </div>
              <p className="text-xs text-emerald-200/80 leading-relaxed">
                Empowering J&K fruit growers and agricultural practitioners through robust econometric modeling, NH-44 logs, and wholesale market price trend predictions under J&K Govt HADPP framework.
              </p>
              <div className="flex items-center gap-1.5 text-[10px] text-emerald-300 font-mono bg-emerald-950/40 p-2 rounded border border-emerald-800">
                <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                <span>OFFICIAL INSTITUTIONAL HUB</span>
              </div>
            </div>

            {/* Division 2: Menu Links */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-bold font-mono tracking-widest text-amber-400 border-b border-emerald-800 pb-2">
                Main Portal Navigation
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100">
                <li>
                  <button onClick={() => setViewAndSubView("home")} className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-transparent border-none p-0 text-left">
                    <ChevronRight className="h-3 w-3 animate-pulse" /> Home Landing Page
                  </button>
                </li>
                <li>
                  <button onClick={() => setViewAndSubView("insights", "dashboard")} className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-transparent border-none p-0 text-left">
                    <ChevronRight className="h-3 w-3 animate-pulse" /> Live arrivals telemetry
                  </button>
                </li>
                <li>
                  <button onClick={() => setViewAndSubView("insights", "forecast")} className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-transparent border-none p-0 text-left">
                    <ChevronRight className="h-3 w-3 animate-pulse" /> Smart price forecasting
                  </button>
                </li>
                <li>
                  <button onClick={() => setViewAndSubView("mandis")} className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-transparent border-none p-0 text-left">
                    <ChevronRight className="h-3 w-3 animate-pulse" /> Regional Mandis directory
                  </button>
                </li>
                <li>
                  <button onClick={() => setViewAndSubView("publications")} className="hover:text-amber-400 transition-colors cursor-pointer flex items-center gap-1 bg-transparent border-none p-0 text-left">
                    <ChevronRight className="h-3 w-3 animate-pulse" /> Scholarly publications compendium
                  </button>
                </li>
              </ul>
            </div>

            {/* Division 3: Regional APMC hubs */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-bold font-mono tracking-widest text-amber-400 border-b border-emerald-800 pb-2">
                Regional APMC Nodes
              </h4>
              <ul className="space-y-2 text-xs text-emerald-200/80 font-mono">
                <li className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-red-400" /> Sopore Fruit Mandi</li>
                <li className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-red-400" /> Parimpora Mandi, Srinagar</li>
                <li className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-red-400" /> Shopian Fruit APMC</li>
                <li className="flex items-center gap-1.5"><MapPin className="h-3 w-3 text-red-400" /> Pampore Saffron Trade Yard</li>
              </ul>
            </div>

            {/* Division 4: Contact details */}
            <div className="space-y-4 font-sans">
              <h4 className="text-xs uppercase font-bold font-mono tracking-widest text-amber-400 border-b border-emerald-800 pb-2">
                Contact & Office Details
              </h4>
              <ul className="space-y-2 text-xs text-emerald-100">
                <li className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Faculty of Horticulture block, Shalimar Campus,<br />
                    Srinagar, Jammu and Kashmir - 190025
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="font-mono">+91-194-2462160</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span className="font-mono">mic.hadpp@skuastkashmir.ac.in</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar copyright info */}
        <div className="bg-[#032414] border-t border-emerald-950 text-[11px] text-emerald-300 py-6 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-2">
            <p>
              © {new Date().getFullYear()} Market Intelligence Cell, SKUAST-Kashmir. All Rights Reserved.
            </p>
            <p className="text-emerald-400/90 font-mono">
              Project funded by the Government of Jammu and Kashmir under the Holistic Agriculture Development Program (HADPP-04)
            </p>
          </div>
        </div>

      </footer>

    </div>
  );
}
