/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Menu, X, ChevronDown, BookOpen, ShieldAlert, TrendingUp, BarChart3, HelpCircle, UserCheck, ShieldCheck } from "lucide-react";

interface HeaderProps {
  currentView: string;
  currentSubView: string;
  setView: (view: string, subView?: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (mode: boolean) => void;
}

export default function Header({ currentView, currentSubView, setView, isAdminMode, setIsAdminMode }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleNavClick = (view: string, subView?: string) => {
    setView(view, subView);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleHomeDropdownOption = (anchorId: string) => {
    setView("home");
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setTimeout(() => {
      const element = document.getElementById(anchorId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#064e3b] text-white border-b border-emerald-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick("home")}>
            <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center border-2 border-amber-400 overflow-hidden shadow-inner shrink-0">
              {/* Symbolic high-quality agricultural seal representation */}
              <span className="text-emerald-900 font-extrabold text-sm tracking-tight">MIC</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.5 text-[9px] uppercase font-bold tracking-wider bg-amber-400 text-emerald-950 rounded leading-none">
                  HADPP-04
                </span>
                <span className="text-xs text-emerald-300 font-mono tracking-wide">SKUAST-Kashmir</span>
              </div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                Market Intelligence Cell
              </h1>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            
            {/* Home with Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown("home")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                onClick={() => handleNavClick("home")}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${currentView === "home" ? "text-amber-400 border-b-2 border-amber-400" : "text-emerald-100"}`}
              >
                Home <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
              </button>
              {activeDropdown === "home" && (
                <div className="absolute left-0 mt-0 w-64 bg-emerald-900 border border-emerald-800 rounded-lg shadow-xl py-2 z-50">
                  <button
                    onClick={() => handleHomeDropdownOption("vc-message")}
                    className="w-full text-left px-4 py-2.5 text-xs text-emerald-50 hover:bg-emerald-850 hover:text-amber-400 transition-colors"
                  >
                    Vice-Chancellor's Message
                  </button>
                  <button
                    onClick={() => handleHomeDropdownOption("project-mandate")}
                    className="w-full text-left px-4 py-2.5 text-xs text-emerald-50 hover:bg-emerald-850 hover:text-amber-400 transition-colors"
                  >
                    Project Information & Mandate
                  </button>
                </div>
              )}
            </div>

            {/* Insights with Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown("insights")}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button 
                onClick={() => handleNavClick("insights", "forecast")}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${currentView === "insights" ? "text-amber-400 border-b-2 border-amber-400" : "text-emerald-100"}`}
              >
                Insights <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-hover:rotate-180" />
              </button>
              {activeDropdown === "insights" && (
                <div className="absolute left-0 mt-0 w-72 bg-emerald-900 border border-emerald-800 rounded-lg shadow-xl py-2 z-50">
                  <button
                    onClick={() => handleNavClick("insights", "dashboard")}
                    className={`flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-emerald-850 transition-colors ${currentSubView === "dashboard" && currentView === "insights" ? "text-amber-400 bg-emerald-950" : "text-emerald-50"}`}
                  >
                    <BarChart3 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <div>
                      <p className="font-semibold">Dashboard</p>
                      <p className="text-[10px] text-emerald-300">Live arrivals & terminal telemetry</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick("insights", "forecast")}
                    className={`flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-emerald-850 transition-colors ${currentSubView === "forecast" && currentView === "insights" ? "text-amber-400 bg-emerald-950" : "text-emerald-50"}`}
                  >
                    <TrendingUp className="h-4 w-4 text-amber-400 shrink-0" />
                    <div>
                      <p className="font-semibold">Smart Forecast Tool</p>
                      <p className="text-[10px] text-emerald-300">Econometric price predictions</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick("insights", "market-insights")}
                    className={`flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-emerald-850 transition-colors ${currentSubView === "market-insights" && currentView === "insights" ? "text-amber-400 bg-emerald-950" : "text-emerald-50"}`}
                  >
                    <BookOpen className="h-4 w-4 text-indigo-400 shrink-0" />
                    <div>
                      <p className="font-semibold">Market Insights</p>
                      <p className="text-[10px] text-emerald-300">Arbitrage spreads & survey analysis</p>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick("insights", "early-warning")}
                    className={`flex items-center gap-3 w-full text-left px-4 py-3 text-xs hover:bg-emerald-850 transition-colors ${currentSubView === "early-warning" && currentView === "insights" ? "text-amber-400 bg-emerald-950" : "text-emerald-50"}`}
                  >
                    <ShieldAlert className="h-4 w-4 text-red-400 shrink-0" />
                    <div>
                      <p className="font-semibold">Early Warning Systems</p>
                      <p className="text-[10px] text-emerald-300">NH44 blocks & pest resurgence alarms</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Mandis / APMCs */}
            <button
              onClick={() => handleNavClick("mandis")}
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${currentView === "mandis" ? "text-amber-400 border-b-2 border-amber-400" : "text-emerald-100"}`}
            >
              Mandis / APMCs
            </button>

            {/* Publications */}
            <button
              onClick={() => handleNavClick("publications")}
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${currentView === "publications" ? "text-amber-400 border-b-2 border-amber-400" : "text-emerald-100"}`}
            >
              Publications
            </button>

            {/* Gallery */}
            <button
              onClick={() => handleNavClick("gallery")}
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-amber-400 cursor-pointer ${currentView === "gallery" ? "text-amber-400 border-b-2 border-amber-400" : "text-emerald-100"}`}
            >
              Gallery
            </button>

            {/* Admin Console Toggle */}
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`ml-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider border transition-all cursor-pointer ${isAdminMode ? "bg-amber-400 text-emerald-950 border-amber-400 font-bold" : "bg-emerald-900 border-emerald-750 text-emerald-300 hover:bg-emerald-850"}`}
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              {isAdminMode ? "ADMIN: SIMULATOR" : "ADMIN CONSOLE"}
            </button>

          </div>

          {/* Mobile hamburger menu button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`flex items-center justify-center p-2 rounded-full text-xs font-mono transition-all border ${isAdminMode ? "bg-amber-400 text-emerald-950 border-amber-400 font-bold" : "bg-emerald-900 border-emerald-700 text-emerald-300"}`}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-100 hover:bg-emerald-900 focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-emerald-900 border-t border-emerald-800 px-4 py-4 space-y-3 font-sans shadow-inner">
          
          {/* Home Section */}
          <div className="border-b border-emerald-850 pb-2">
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1.5">Home</p>
            <div className="flex flex-col gap-2 pl-2">
              <button
                onClick={() => handleNavClick("home")}
                className="text-left text-sm font-medium text-white hover:text-amber-400 py-1"
              >
                Main Landing Page
              </button>
              <button
                onClick={() => handleHomeDropdownOption("vc-message")}
                className="text-left text-xs text-emerald-200 hover:text-amber-400 py-0.5"
              >
                - Vice-Chancellor's Message
              </button>
              <button
                onClick={() => handleHomeDropdownOption("project-mandate")}
                className="text-left text-xs text-emerald-200 hover:text-amber-400 py-0.5"
              >
                - Project Mandate & Vision
              </button>
            </div>
          </div>

          {/* Insights Section */}
          <div className="border-b border-emerald-850 pb-2">
            <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1.5">Insights (Custom Embeds)</p>
            <div className="grid grid-cols-2 gap-2 pl-2">
              <button
                onClick={() => handleNavClick("insights", "dashboard")}
                className={`text-left text-xs font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "insights" && currentSubView === "dashboard" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
              >
                Dashboard
              </button>
              <button
                onClick={() => handleNavClick("insights", "forecast")}
                className={`text-left text-xs font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "insights" && currentSubView === "forecast" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
              >
                Smart Forecast
              </button>
              <button
                onClick={() => handleNavClick("insights", "market-insights")}
                className={`text-left text-xs font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "insights" && currentSubView === "market-insights" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
              >
                Market Insights
              </button>
              <button
                onClick={() => handleNavClick("insights", "early-warning")}
                className={`text-left text-xs font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "insights" && currentSubView === "early-warning" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
              >
                Early Warning
              </button>
            </div>
          </div>

          {/* Core Pages */}
          <div className="flex flex-col gap-2.5 pb-2">
            <button
              onClick={() => handleNavClick("mandis")}
              className={`text-left text-sm font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "mandis" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
            >
              Mandis / APMCs Directory
            </button>
            <button
              onClick={() => handleNavClick("publications")}
              className={`text-left text-sm font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "publications" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
            >
              Publications & Briefs
            </button>
            <button
              onClick={() => handleNavClick("gallery")}
              className={`text-left text-sm font-medium py-1.5 px-2 rounded hover:bg-emerald-800 ${currentView === "gallery" ? "bg-emerald-950 text-amber-400 font-bold" : "text-emerald-100"}`}
            >
              Media Gallery
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}
