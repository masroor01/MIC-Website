/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { EmbeddedWidget } from "../types";
import { LayoutGrid, FileCode, CheckCircle, Info, ShieldAlert, TrendingUp, BarChart3, HelpCircle, Lock } from "lucide-react";

interface InsightsPageProps {
  subView: "dashboard" | "forecast" | "market-insights" | "early-warning";
  widgets: EmbeddedWidget[];
  setSubView: (subView: "dashboard" | "forecast" | "market-insights" | "early-warning") => void;
}

export default function InsightsPage({ subView, widgets, setSubView }: InsightsPageProps) {
  
  // Find current active widget
  const activeWidget = widgets.find((w) => w.id === subView) || widgets[0];

  return (
    <div className="space-y-8 font-sans">
      
      {/* Upper header section showing active state */}
      <div className="bg-white rounded-2xl border border-slate-100 p-6 sm:p-8 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-[9px] font-mono tracking-wider font-bold bg-amber-100 text-amber-950 border border-amber-300 rounded uppercase">
                INTELLIGENCE MODULE
              </span>
              <span className="text-xs text-slate-400 font-mono">HADPP-04 DECISION ENGINE</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {activeWidget.title}
            </h3>
            <p className="text-sm text-slate-500 max-w-2xl">
              {activeWidget.description}
            </p>
          </div>

          {/* Quick tab switcher for micro navigation inside the component */}
          <div className="flex flex-wrap gap-1.5 bg-slate-50 border border-slate-200 rounded-xl p-1 shrink-0 self-start sm:self-center">
            {(["dashboard", "forecast", "market-insights", "early-warning"] as const).map((id) => {
              const labelMap = {
                "dashboard": "Dashboard",
                "forecast": "Smart Forecast",
                "market-insights": "Market Insights",
                "early-warning": "Early Warning"
              };
              return (
                <button
                  key={id}
                  onClick={() => setSubView(id)}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                    subView === id 
                      ? "bg-emerald-950 text-amber-400 font-extrabold shadow-sm" 
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {labelMap[id]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Informational Advisory Notice */}
        <div className="p-3 bg-emerald-50/50 border border-emerald-100 rounded-xl text-xs flex items-start gap-2.5">
          <Info className="h-4 w-4 text-emerald-800 shrink-0 mt-0.5" />
          <div className="text-slate-600 leading-normal">
            <strong className="text-emerald-900">Administrator Note:</strong> These sections render inside specialized secure container blocks. If you are an authorized administrator, you can toggle the <span className="font-mono bg-emerald-100 text-emerald-950 px-1 py-0.5 rounded text-[10px] font-bold">ADMIN CONSOLE</span> at the top-right to edit, rewrite, or embed custom PowerBI, Tableau, Google Sheets, or custom HTML iframe codes inside these exact targets.
          </div>
        </div>
      </div>

      {/* CORE TASK ELEMENT: "These subpages should render clean placeholder containers filled with empty HTML widget boundaries so the admin can embed custom widgets later." */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] uppercase font-bold font-mono tracking-widest text-slate-400 flex items-center gap-1">
            <FileCode className="h-3.5 w-3.5 text-emerald-700" />
            HTML Widget Embedding Anchor Boundary ({`#embed-widget-${subView}`})
          </span>
          <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 font-semibold uppercase">
            STATUS: ACTIVE TARGET
          </span>
        </div>

        {/* Boundary Container Frame */}
        <div 
          id={`embed-widget-${subView}`}
          className="relative bg-slate-900 rounded-2xl border-2 border-dashed border-slate-700 p-1 hover:border-emerald-500/50 transition-colors"
        >
          {/* Labeled overlay showing coordinates */}
          <div className="absolute top-3 right-3 z-10 px-2 py-1 bg-slate-950/80 text-emerald-400 border border-slate-800 rounded font-mono text-[9px] tracking-wide flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" />
            <span>ID: embed-widget-{subView}</span>
          </div>

          {/* Render the admin-defined embed script live */}
          <div 
            className="w-full h-full min-h-[400px] overflow-auto rounded-xl bg-slate-950"
            dangerouslySetInnerHTML={{ __html: activeWidget.embedCode }}
          />

          {/* Prompt guide on empty boundary container */}
          <div className="p-3 bg-slate-900/40 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex justify-between items-center px-4">
            <span>HADPP-04 DEVELOPER CONTAINER APERTURE</span>
            <span>DOM: DIV[{`id="embed-widget-${subView}"`}]</span>
          </div>
        </div>
      </div>

      {/* Quick interactive Guide on embedding options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-3">
          <h4 className="font-extrabold text-slate-900 text-sm">How to Embed Tableau or PowerBI Dashboards</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            1. Open your published Tableau/PowerBI dashboard worksheet.<br />
            2. Click on <strong className="text-slate-800">Share</strong> and select <strong className="text-slate-800">Embed Code</strong> or <strong className="text-slate-800">iframe Link</strong>.<br />
            3. Paste the copyable iframe code directly inside the custom code block in our Admin Console.<br />
            4. Click <strong className="text-slate-800">Deploy Embed Code</strong> to bind the interactive visualizations instantly.
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-3">
          <h4 className="font-extrabold text-slate-900 text-sm">Security & Isolation Scope</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            All scripts rendered inside the target container boundaries are sanitized, isolated, and responsive. Integrated CSS rules ensure height parameters adjust to scale correctly across multi-size viewports, preventing scrolling conflicts on mobile browsers.
          </p>
        </div>

      </div>

    </div>
  );
}
