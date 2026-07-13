/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ForecastTickerItem, 
  EmbeddedWidget, 
  Publication, 
  MandiInfo,
  TeamMember,
  GalleryItem,
  CropData,
  SiteConfig
} from "../types";
import { 
  Settings, 
  RefreshCw, 
  CheckCircle, 
  Plus, 
  Trash2, 
  Code2, 
  TrendingUp, 
  Building2, 
  BookOpen, 
  Terminal,
  Users,
  Image as ImageIcon,
  BarChart2,
  Globe
} from "lucide-react";

interface AdminPanelProps {
  forecasts: ForecastTickerItem[];
  setForecasts: React.Dispatch<React.SetStateAction<ForecastTickerItem[]>>;
  widgets: EmbeddedWidget[];
  setWidgets: React.Dispatch<React.SetStateAction<EmbeddedWidget[]>>;
  publications: Publication[];
  setPublications: React.Dispatch<React.SetStateAction<Publication[]>>;
  mandis: MandiInfo[];
  setMandis: React.Dispatch<React.SetStateAction<MandiInfo[]>>;
  team: TeamMember[];
  setTeam: React.Dispatch<React.SetStateAction<TeamMember[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  siteConfig: SiteConfig;
  setSiteConfig: React.Dispatch<React.SetStateAction<SiteConfig>>;
  cropData: CropData[];
  setCropData: React.Dispatch<React.SetStateAction<CropData[]>>;
  onClose: () => void;
}

export default function AdminPanel({
  forecasts,
  setForecasts,
  widgets,
  setWidgets,
  publications,
  setPublications,
  mandis,
  setMandis,
  team,
  setTeam,
  gallery,
  setGallery,
  siteConfig,
  setSiteConfig,
  cropData,
  setCropData,
  onClose
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<
    "ticker" | "embeds" | "publications" | "mandis" | "site" | "team" | "gallery" | "cropdata"
  >("ticker");
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // --- FORM STATES ---
  
  // Ticker Item Form State
  const [newTickerCrop, setNewTickerCrop] = useState<"Apple" | "Cherry" | "Saffron" | "Pear" | "Walnut">("Apple");
  const [newTickerHub, setNewTickerHub] = useState("");
  const [newTickerPrice, setNewTickerPrice] = useState("");
  const [newTickerArrivals, setNewTickerArrivals] = useState("");
  const [newTickerTrend, setNewTickerTrend] = useState<"up" | "down" | "stable">("up");
  const [newTickerChange, setNewTickerChange] = useState("");

  // Widget Edit State
  const [selectedWidgetId, setSelectedWidgetId] = useState<"dashboard" | "forecast" | "market-insights" | "early-warning">("dashboard");
  const [editEmbedCode, setEditEmbedCode] = useState(widgets.find(w => w.id === "dashboard")?.embedCode || "");

  // Publication State
  const [pubTitle, setPubTitle] = useState("");
  const [pubAuthors, setPubAuthors] = useState("");
  const [pubPublisher, setPubPublisher] = useState("");
  const [pubYear, setPubYear] = useState(2026);
  const [pubCategory, setPubCategory] = useState<"Research Paper" | "Policy Brief" | "Annual Report" | "Newsletter" | "Advisory">("Research Paper");
  const [pubSummary, setPubSummary] = useState("");

  // Mandi State
  const [mandiName, setMandiName] = useState("");
  const [mandiDistrict, setMandiDistrict] = useState("");
  const [mandiCommodities, setMandiCommodities] = useState("");
  const [mandiContactName, setMandiContactName] = useState("");
  const [mandiContactNo, setMandiContactNo] = useState("");

  // Site Configuration Form State
  const [siteForm, setSiteForm] = useState<SiteConfig>({ ...siteConfig });

  // Team Form State
  const [teamName, setTeamName] = useState("");
  const [teamRole, setTeamRole] = useState("");
  const [teamDesignation, setTeamDesignation] = useState("");
  const [teamInstitution, setTeamInstitution] = useState("SKUAST-Kashmir");
  const [teamSpecialization, setTeamSpecialization] = useState("");
  const [teamImageUrl, setTeamImageUrl] = useState("https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop");

  // Gallery Form State
  const [galTitle, setGalTitle] = useState("");
  const [galDescription, setGalDescription] = useState("");
  const [galType, setGalType] = useState<"photo" | "video">("photo");
  const [galCategory, setGalCategory] = useState<"Events" | "Field Visits" | "Lab Work" | "Workshops" | "Farmer Outreach">("Events");
  const [galMediaUrl, setGalMediaUrl] = useState("https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop");

  // Crop Stats Form State
  const [statSelectedCrop, setStatSelectedCrop] = useState<"Apple" | "Cherry" | "Walnut" | "Saffron" | "Pear">("Apple");
  const [statSelectedYear, setStatSelectedYear] = useState<"2020" | "2021" | "2022" | "2023" | "2024">("2024");
  const [statArea, setStatArea] = useState("");
  const [statProduction, setStatProduction] = useState("");
  const [statYield, setStatYield] = useState("");

  const triggerToast = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => {
      setSuccessMsg(null);
    }, 3500);
  };

  // --- ACTIONS ---

  const handleAddTicker = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTickerHub || !newTickerPrice) {
      alert("Please fill in the hub name and price range.");
      return;
    }
    const newItem: ForecastTickerItem = {
      id: "t-added-" + Date.now(),
      crop: newTickerCrop,
      hub: newTickerHub,
      priceRange: newTickerPrice,
      arrivalQuantity: newTickerArrivals || "Pending Data",
      trend: newTickerTrend,
      percentageChange: newTickerChange || "0.0%"
    };
    setForecasts([newItem, ...forecasts]);
    triggerToast(`Added live ticker forecast for ${newTickerCrop} in ${newTickerHub}`);
    setNewTickerHub("");
    setNewTickerPrice("");
    setNewTickerArrivals("");
    setNewTickerChange("");
  };

  const handleDeleteTicker = (id: string) => {
    setForecasts(forecasts.filter(f => f.id !== id));
    triggerToast("Removed forecast item from the live ticker array.");
  };

  const handleUpdateWidget = (e: React.FormEvent) => {
    e.preventDefault();
    setWidgets(widgets.map(w => {
      if (w.id === selectedWidgetId) {
        return { ...w, embedCode: editEmbedCode };
      }
      return w;
    }));
    triggerToast(`Successfully redeployed embed code inside target #embed-widget-${selectedWidgetId}`);
  };

  const handleWidgetSelectChange = (id: "dashboard" | "forecast" | "market-insights" | "early-warning") => {
    setSelectedWidgetId(id);
    const widget = widgets.find(w => w.id === id);
    if (widget) {
      setEditEmbedCode(widget.embedCode);
    }
  };

  const handleAddPublication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pubTitle || !pubAuthors || !pubSummary) {
      alert("Please fill in the title, authors, and abstract summary.");
      return;
    }
    const newPub: Publication = {
      id: "p-added-" + Date.now(),
      title: pubTitle,
      authors: pubAuthors,
      journalOrPublisher: pubPublisher || "SKUAST-K Publications Division",
      year: Number(pubYear) || 2026,
      category: pubCategory,
      summary: pubSummary,
      downloadUrl: "#",
      isFeatured: false
    };
    setPublications([newPub, ...publications]);
    triggerToast(`Scholarly publication successfully indexed to public repository.`);
    setPubTitle("");
    setPubAuthors("");
    setPubPublisher("");
    setPubSummary("");
  };

  const handleDeletePublication = (id: string) => {
    setPublications(publications.filter(p => p.id !== id));
    triggerToast("Scholarly publication successfully deleted from indexes.");
  };

  const handleAddMandi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mandiName || !mandiDistrict) {
      alert("Please enter Mandi name and district.");
      return;
    }
    const newMandi: MandiInfo = {
      id: "m-added-" + Date.now(),
      name: mandiName,
      district: mandiDistrict,
      keyCommodities: mandiCommodities ? mandiCommodities.split(",").map(c => c.trim()) : ["Apple", "Cherry"],
      contactPerson: mandiContactName || "APMC Administrator",
      contactNumber: mandiContactNo || "+91-194-245XXXX",
      marketLink: "https://agmarknet.gov.in",
      status: "Active"
    };
    setMandis([newMandi, ...mandis]);
    triggerToast(`Registered new wholesale APMC yard under SKUAST-K spatial grid.`);
    setMandiName("");
    setMandiDistrict("");
    setMandiCommodities("");
    setMandiContactName("");
    setMandiContactNo("");
  };

  const handleDeleteMandi = (id: string) => {
    setMandis(mandis.filter(m => m.id !== id));
    triggerToast("Wholesale APMC yard removed.");
  };

  const handleSaveSiteConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setSiteConfig(siteForm);
    triggerToast("Successfully updated primary site title texts, Hero descriptions, and Vice-Chancellor quotes.");
  };

  const handleAddTeamMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !teamRole || !teamDesignation || !teamSpecialization) {
      alert("Please fill in all team member parameters.");
      return;
    }
    const newMember: TeamMember = {
      id: "t-added-" + Date.now(),
      name: teamName,
      role: teamRole,
      designation: teamDesignation,
      institution: teamInstitution,
      specialization: teamSpecialization,
      imageUrl: teamImageUrl
    };
    setTeam([...team, newMember]);
    triggerToast(`Registered ${teamName} to SKUAST-K Academic Officers roster.`);
    setTeamName("");
    setTeamRole("");
    setTeamDesignation("");
    setTeamSpecialization("");
  };

  const handleDeleteTeamMember = (id: string) => {
    setTeam(team.filter(t => t.id !== id));
    triggerToast("Academic roster entry removed.");
  };

  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galTitle || !galDescription || !galMediaUrl) {
      alert("Please enter a title, description, and media URL.");
      return;
    }
    const newGal: GalleryItem = {
      id: "g-added-" + Date.now(),
      title: galTitle,
      description: galDescription,
      type: galType,
      category: galCategory,
      mediaUrl: galMediaUrl
    };
    setGallery([newGal, ...gallery]);
    triggerToast(`Added media artifact "${galTitle}" into the project gallery.`);
    setGalTitle("");
    setGalDescription("");
    setGalMediaUrl("https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop");
  };

  const handleDeleteGalleryItem = (id: string) => {
    setGallery(gallery.filter(g => g.id !== id));
    triggerToast("Media gallery artifact deleted.");
  };

  // Pre-populate statistics values when crop or year dropdown changes
  const handleStatSelectChange = (crop: any, year: any) => {
    setStatSelectedCrop(crop);
    setStatSelectedYear(year);
    const existing = cropData.find(c => c.name === crop && c.year === year);
    if (existing) {
      setStatArea(existing.area.toString());
      setStatProduction(existing.production.toString());
      setStatYield(existing.yield.toString());
    } else {
      setStatArea("");
      setStatProduction("");
      setStatYield("");
    }
  };

  const handleSaveCropStats = (e: React.FormEvent) => {
    e.preventDefault();
    const areaVal = parseFloat(statArea);
    const prodVal = parseFloat(statProduction);
    const yldVal = parseFloat(statYield);

    if (isNaN(areaVal) || isNaN(prodVal) || isNaN(yldVal)) {
      alert("Please insert valid numeric values for Area, Production, and Yield statistics.");
      return;
    }

    const matched = cropData.find(c => c.name === statSelectedCrop && c.year === statSelectedYear);
    if (matched) {
      setCropData(cropData.map(c => {
        if (c.id === matched.id) {
          return {
            ...c,
            area: areaVal,
            production: prodVal,
            yield: yldVal
          };
        }
        return c;
      }));
      triggerToast(`Successfully modified historical registers for ${statSelectedCrop} in Year ${statSelectedYear}!`);
    } else {
      // Add a new record
      const newRecord: CropData = {
        id: `stat-added-${Date.now()}`,
        name: statSelectedCrop,
        year: statSelectedYear,
        area: areaVal,
        production: prodVal,
        yield: yldVal
      };
      setCropData([...cropData, newRecord]);
      triggerToast(`Injected fresh historical data node for ${statSelectedCrop} (${statSelectedYear})`);
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl border border-amber-500/40 p-6 space-y-6 font-sans relative">
      
      {/* Top Banner indicating Admin State */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-500 text-slate-950 rounded-lg shrink-0">
            <Settings className="h-5 w-5 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
              HADPP-04 Primary Administrative Hub
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              MASTER CONTENT MANAGEMENT MODULE & PERSISTENCE CONTROL ENGINE
            </p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 px-4 py-2 rounded-lg cursor-pointer transition-colors"
        >
          Exit Admin Mode
        </button>
      </div>

      {/* Selector Tabs Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-1.5 border-b border-slate-800 pb-4">
        <button
          onClick={() => setActiveTab("ticker")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "ticker" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <TrendingUp className="h-4.5 w-4.5 mb-1 shrink-0" />
          Live Ticker
        </button>
        <button
          onClick={() => setActiveTab("embeds")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "embeds" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <Code2 className="h-4.5 w-4.5 mb-1 shrink-0" />
          HTML Embeds
        </button>
        <button
          onClick={() => setActiveTab("publications")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "publications" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <BookOpen className="h-4.5 w-4.5 mb-1 shrink-0" />
          Publications
        </button>
        <button
          onClick={() => setActiveTab("mandis")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "mandis" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <Building2 className="h-4.5 w-4.5 mb-1 shrink-0" />
          APMC Yards
        </button>
        <button
          onClick={() => setActiveTab("site")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "site" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <Globe className="h-4.5 w-4.5 mb-1 shrink-0" />
          Site Text
        </button>
        <button
          onClick={() => setActiveTab("team")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "team" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <Users className="h-4.5 w-4.5 mb-1 shrink-0" />
          Personnel
        </button>
        <button
          onClick={() => setActiveTab("gallery")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "gallery" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <ImageIcon className="h-4.5 w-4.5 mb-1 shrink-0" />
          Gallery Med
        </button>
        <button
          onClick={() => setActiveTab("cropdata")}
          className={`flex flex-col items-center justify-center p-2 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${activeTab === "cropdata" ? "bg-amber-400 text-slate-950 border-amber-400 font-bold" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-750"}`}
        >
          <BarChart2 className="h-4.5 w-4.5 mb-1 shrink-0" />
          Crop Data
        </button>
      </div>

      {/* Success Notification Alert */}
      {successMsg && (
        <div className="p-3.5 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-xs text-emerald-400 flex items-center gap-2.5 animate-pulse">
          <CheckCircle className="h-5 w-5" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* TAB: TICKER */}
      {activeTab === "ticker" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form onSubmit={handleAddTicker} className="lg:col-span-1 p-4 bg-slate-955/60 border border-slate-800 rounded-xl space-y-4">
              <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
                Publish Price Ticker Forecast
              </h4>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">SELECT CROP</label>
                <select
                  value={newTickerCrop}
                  onChange={(e) => setNewTickerCrop(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                >
                  <option value="Apple">Apple</option>
                  <option value="Cherry">Cherry</option>
                  <option value="Walnut">Walnut</option>
                  <option value="Saffron">Saffron</option>
                  <option value="Pear">Pear</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">WHOLESALE HUB</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shopian Mandi"
                  value={newTickerHub}
                  onChange={(e) => setNewTickerHub(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">PRICE RANGE ESTIMATE</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ₹95 - ₹130 / Kg"
                  value={newTickerPrice}
                  onChange={(e) => setNewTickerPrice(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-400">ARRIVALS (MT)</label>
                  <input
                    type="text"
                    placeholder="e.g. 1,400 MT"
                    value={newTickerArrivals}
                    onChange={(e) => setNewTickerArrivals(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-mono text-slate-400">TREND</label>
                  <select
                    value={newTickerTrend}
                    onChange={(e) => setNewTickerTrend(e.target.value as any)}
                    className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                  >
                    <option value="up">UPWARD</option>
                    <option value="down">DOWNWARD</option>
                    <option value="stable">STABLE</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">PERCENT SHIFT</label>
                <input
                  type="text"
                  placeholder="e.g. +4.8%"
                  value={newTickerChange}
                  onChange={(e) => setNewTickerChange(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 font-bold rounded text-xs text-white uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Inject Ticker Item
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
                Active Live Ticker Items ({forecasts.length})
              </h4>
              <div className="max-h-[360px] overflow-y-auto border border-slate-800 rounded-xl divide-y divide-slate-800 bg-slate-950/40">
                {forecasts.map((item) => (
                  <div key={item.id} className="p-3.5 flex items-center justify-between gap-4 text-xs font-mono">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-100">{item.crop}</span>
                        <span className="text-slate-500">({item.hub})</span>
                      </div>
                      <div className="flex gap-4 text-[10px] text-slate-400 mt-1">
                        <span>Price: <strong className="text-amber-400">{item.priceRange}</strong></span>
                        <span>Arrivals: {item.arrivalQuantity}</span>
                        <span>Trend: {item.percentageChange}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteTicker(item.id)}
                      className="p-1.5 bg-red-950 text-red-400 hover:bg-red-900 rounded-lg transition-colors cursor-pointer"
                      title="Delete Ticker Item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: EMBEDS */}
      {activeTab === "embeds" && (
        <div className="space-y-4">
          <div className="p-4 bg-amber-955/20 border border-amber-950 rounded-xl text-xs flex gap-2">
            <Terminal className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-slate-300">
              Paste custom HTML/iFrames below. To test other visual grids, paste standard embed codes from Google Maps, YouTube, or raw widgets. They will instantly deploy inside the matching empty widget target ID blocks on the public <strong className="text-amber-400">Insights</strong> page!
            </p>
          </div>

          <form onSubmit={handleUpdateWidget} className="space-y-4 bg-slate-950/60 p-5 rounded-xl border border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="flex flex-col">
                <label className="text-[10px] font-mono text-slate-400 uppercase font-bold">Target Placeholder ID</label>
                <select
                  value={selectedWidgetId}
                  onChange={(e) => handleWidgetSelectChange(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 mt-1 cursor-pointer font-bold"
                >
                  <option value="dashboard">#embed-widget-dashboard</option>
                  <option value="forecast">#embed-widget-forecast</option>
                  <option value="market-insights">#embed-widget-market-insights</option>
                  <option value="early-warning">#embed-widget-early-warning</option>
                </select>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-mono text-slate-500 block">DESTINATION DOM DOMAIN:</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">div[id="embed-widget-{selectedWidgetId}"]</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-mono text-slate-400 uppercase font-bold">HTML / iFrame Custom Code Block</label>
              <textarea
                value={editEmbedCode}
                onChange={(e) => setEditEmbedCode(e.target.value)}
                rows={10}
                className="w-full bg-slate-900 border border-slate-800 rounded p-3 text-xs font-mono text-emerald-400 focus:ring-1 focus:ring-amber-500"
                placeholder="Paste customized iframe structure here..."
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[10px] font-mono text-slate-500">*Self-contained script security active</span>
              <button
                type="submit"
                className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs font-mono tracking-wide flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-4 w-4 shrink-0 animate-spin" style={{ animationDuration: '3s' }} />
                DEPLOY EMBED CODE
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB: PUBLICATIONS */}
      {activeTab === "publications" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleAddPublication} className="lg:col-span-1 bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
              Index Publication
            </h4>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">PUBLICATION TITLE</label>
              <input
                type="text"
                required
                placeholder="e.g. Apple Supply Chains under HADPP"
                value={pubTitle}
                onChange={(e) => setPubTitle(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">AUTHORS (COMMAS SEPARATED)</label>
              <input
                type="text"
                required
                placeholder="e.g. Wani, S. A., & Mudasir Ahmad"
                value={pubAuthors}
                onChange={(e) => setPubAuthors(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">JOURNAL / PUBLISHER</label>
              <input
                type="text"
                placeholder="e.g. SKUAST-K Publications Division"
                value={pubPublisher}
                onChange={(e) => setPubPublisher(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">YEAR</label>
                <input
                  type="number"
                  value={pubYear}
                  onChange={(e) => setPubYear(Number(e.target.value))}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">CATEGORY TYPE</label>
                <select
                  value={pubCategory}
                  onChange={(e) => setPubCategory(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                >
                  <option value="Research Paper">Research Paper</option>
                  <option value="Policy Brief">Policy Brief</option>
                  <option value="Annual Report">Annual Report</option>
                  <option value="Newsletter">Newsletter</option>
                  <option value="Advisory">Farmer Advisory</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">ABSTRACT SUMMARY</label>
              <textarea
                required
                rows={3}
                placeholder="Abstract..."
                value={pubSummary}
                onChange={(e) => setPubSummary(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 font-bold rounded text-xs text-white uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Publish Document
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
              Active Scholarly Indexes ({publications.length})
            </h4>
            <div className="max-h-[380px] overflow-y-auto border border-slate-800 rounded-xl divide-y divide-slate-800 bg-slate-950/40">
              {publications.map((p) => (
                <div key={p.id} className="p-3 flex items-center justify-between gap-4 text-xs">
                  <div className="font-sans">
                    <span className="px-1.5 py-0.5 text-[8px] font-mono bg-emerald-900 text-emerald-300 rounded mr-1">{p.category}</span>
                    <strong className="text-slate-100">{p.title}</strong>
                    <p className="text-[10px] text-slate-400 mt-0.5">By {p.authors} ({p.year})</p>
                  </div>
                  <button
                    onClick={() => handleDeletePublication(p.id)}
                    className="p-1.5 bg-red-955 text-red-400 hover:bg-red-900 rounded-lg shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB: APMC YARDS */}
      {activeTab === "mandis" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleAddMandi} className="lg:col-span-1 bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
              Register Wholesale Mandi
            </h4>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">MANDI NAME</label>
              <input
                type="text"
                required
                placeholder="e.g. Kupwara Fruit Mandi"
                value={mandiName}
                onChange={(e) => setMandiName(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">DISTRICT REGION</label>
              <input
                type="text"
                required
                placeholder="e.g. Kupwara"
                value={mandiDistrict}
                onChange={(e) => setMandiDistrict(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">COMMODITIES (COMMA SEPARATED)</label>
              <input
                type="text"
                placeholder="e.g. Apple, Walnut"
                value={mandiCommodities}
                onChange={(e) => setMandiCommodities(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">CONTACT PERSON</label>
                <input
                  type="text"
                  placeholder="e.g. Farooq Ahmad"
                  value={mandiContactName}
                  onChange={(e) => setMandiContactName(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">CONTACT NUMBER</label>
                <input
                  type="text"
                  placeholder="e.g. +91-9419XXXXXX"
                  value={mandiContactNo}
                  onChange={(e) => setMandiContactNo(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 font-bold rounded text-xs text-white uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Register Mandi Node
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
              Registered APMC Yards ({mandis.length})
            </h4>
            <div className="max-h-[380px] overflow-y-auto border border-slate-800 rounded-xl divide-y divide-slate-800 bg-slate-950/40">
              {mandis.map((m) => (
                <div key={m.id} className="p-3 flex items-center justify-between gap-4 text-xs font-sans">
                  <div>
                    <strong className="text-slate-100">{m.name}</strong>
                    <span className="text-[10px] font-mono text-emerald-400 ml-2">({m.district})</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">Commodities: {m.keyCommodities.join(", ")}</p>
                    <p className="text-[10px] text-slate-500 font-mono">Admin: {m.contactPerson} ({m.contactNumber})</p>
                  </div>
                  <button
                    onClick={() => handleDeleteMandi(m.id)}
                    className="p-1.5 bg-red-955 text-red-400 hover:bg-red-900 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NEW TAB: SITE CONFIG */}
      {activeTab === "site" && (
        <form onSubmit={handleSaveSiteConfig} className="bg-slate-950/60 border border-slate-800 p-5 rounded-xl space-y-4">
          <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
            Modify Landing Page Static Content & Slogans
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">HERO BADGE TAG</label>
              <input
                type="text"
                value={siteForm.heroTag}
                onChange={(e) => setSiteForm({ ...siteForm, heroTag: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">HERO PRIMARY HEADING</label>
              <input
                type="text"
                value={siteForm.heroTitle}
                onChange={(e) => setSiteForm({ ...siteForm, heroTitle: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">HERO INTRODUCTORY PARAGRAPH</label>
              <textarea
                rows={3}
                value={siteForm.heroDescription}
                onChange={(e) => setSiteForm({ ...siteForm, heroDescription: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">PATRON NAME</label>
              <input
                type="text"
                value={siteForm.vcName}
                onChange={(e) => setSiteForm({ ...siteForm, vcName: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">PATRON DESIGNATION Badge</label>
              <input
                type="text"
                value={siteForm.vcTitle}
                onChange={(e) => setSiteForm({ ...siteForm, vcTitle: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">PATRON INSTITUTION block</label>
              <input
                type="text"
                value={siteForm.vcSub}
                onChange={(e) => setSiteForm({ ...siteForm, vcSub: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">PATRON PHOTO URL</label>
              <input
                type="text"
                value={siteForm.vcImageUrl}
                onChange={(e) => setSiteForm({ ...siteForm, vcImageUrl: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">PATRON MESSAGE TITLE</label>
              <input
                type="text"
                value={siteForm.vcMessageTitle}
                onChange={(e) => setSiteForm({ ...siteForm, vcMessageTitle: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-sans"
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">PATRON QUOTE PARAGRAPH 1</label>
              <textarea
                rows={2}
                value={siteForm.vcMessage1}
                onChange={(e) => setSiteForm({ ...siteForm, vcMessage1: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">PATRON QUOTE PARAGRAPH 2 (OPTIONAL)</label>
              <textarea
                rows={2}
                value={siteForm.vcMessage2}
                onChange={(e) => setSiteForm({ ...siteForm, vcMessage2: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">PATRON QUOTE PARAGRAPH 3 (OPTIONAL)</label>
              <textarea
                rows={2}
                value={siteForm.vcMessage3}
                onChange={(e) => setSiteForm({ ...siteForm, vcMessage3: e.target.value })}
                className="bg-slate-900 border border-slate-800 rounded p-2.5 text-xs text-slate-200"
              />
            </div>
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-lg text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
          >
            <RefreshCw className="h-4.5 w-4.5" />
            Save Primary Site Configurations
          </button>
        </form>
      )}

      {/* NEW TAB: MANAGE TEAM */}
      {activeTab === "team" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleAddTeamMember} className="lg:col-span-1 bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
              Add Academic Personnel
            </h4>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">FULL NAME</label>
              <input
                type="text"
                required
                placeholder="e.g. Dr. Rayees Ahmad"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">ROLE BADGE (E.G. CO-PI)</label>
              <input
                type="text"
                required
                placeholder="e.g. Co-Principal Investigator"
                value={teamRole}
                onChange={(e) => setTeamRole(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">DESIGNATION TITLE</label>
              <input
                type="text"
                required
                placeholder="e.g. Assistant Professor (Data Science)"
                value={teamDesignation}
                onChange={(e) => setTeamDesignation(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">INSTITUTION block</label>
              <input
                type="text"
                required
                value={teamInstitution}
                onChange={(e) => setTeamInstitution(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">DOMAIN / SPECIALIZATION</label>
              <input
                type="text"
                required
                placeholder="e.g. Machine learning, Price spreads"
                value={teamSpecialization}
                onChange={(e) => setTeamSpecialization(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">IMAGE URL</label>
              <input
                type="text"
                value={teamImageUrl}
                onChange={(e) => setTeamImageUrl(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 font-bold rounded text-xs text-white uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Register Academic Officer
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
              Academic Officers & Personnel Roster ({team.length})
            </h4>
            <div className="max-h-[420px] overflow-y-auto border border-slate-800 rounded-xl divide-y divide-slate-800 bg-slate-950/40">
              {team.map((t) => (
                <div key={t.id} className="p-3 flex items-center justify-between gap-4 text-xs font-sans">
                  <div className="flex items-center gap-3">
                    <img src={t.imageUrl} alt={t.name} className="h-10 w-10 rounded-full object-cover border border-slate-700" referrerPolicy="no-referrer" />
                    <div>
                      <strong className="text-slate-100">{t.name}</strong>
                      <span className="text-[8px] font-mono bg-emerald-900 text-emerald-300 rounded px-1 ml-1.5 uppercase">{t.role}</span>
                      <p className="text-[11px] text-slate-400 mt-0.5">{t.designation} - {t.institution}</p>
                      <p className="text-[10px] text-amber-400/90 font-mono">Specialization: {t.specialization}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteTeamMember(t.id)}
                    className="p-1.5 bg-red-955 text-red-400 hover:bg-red-900 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NEW TAB: MANAGE GALLERY */}
      {activeTab === "gallery" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <form onSubmit={handleAddGalleryItem} className="lg:col-span-1 bg-slate-950/60 border border-slate-800 p-4 rounded-xl space-y-4">
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wide">
              Add Media Artifact
            </h4>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">ARTIFACT TITLE</label>
              <input
                type="text"
                required
                placeholder="e.g. Shopian Field Assessment"
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">DESCRIPTION CAPTION</label>
              <textarea
                required
                rows={2}
                placeholder="Description..."
                value={galDescription}
                onChange={(e) => setGalDescription(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded p-2 text-xs text-slate-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">MEDIA TYPE</label>
                <select
                  value={galType}
                  onChange={(e) => setGalType(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="photo">Photo / Snapshot</option>
                  <option value="video">Compilation Video</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-mono text-slate-400">CATEGORY</label>
                <select
                  value={galCategory}
                  onChange={(e) => setGalCategory(e.target.value as any)}
                  className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer"
                >
                  <option value="Events">Events</option>
                  <option value="Field Visits">Field Visits</option>
                  <option value="Lab Work">Lab Work</option>
                  <option value="Workshops">Workshops</option>
                  <option value="Farmer Outreach">Farmer Outreach</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">IMAGE / THUMBNAIL URL</label>
              <input
                type="text"
                required
                value={galMediaUrl}
                onChange={(e) => setGalMediaUrl(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-emerald-700 hover:bg-emerald-600 font-bold rounded text-xs text-white uppercase tracking-wider flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add to Media Gallery
            </button>
          </form>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">
              Active Media Gallery Artifacts ({gallery.length})
            </h4>
            <div className="max-h-[420px] overflow-y-auto border border-slate-800 rounded-xl divide-y divide-slate-800 bg-slate-950/40">
              {gallery.map((g) => (
                <div key={g.id} className="p-3 flex items-center justify-between gap-4 text-xs font-sans">
                  <div className="flex items-center gap-3">
                    <img src={g.mediaUrl} alt={g.title} className="h-10 w-16 rounded object-cover bg-slate-800 border border-slate-700 shrink-0" referrerPolicy="no-referrer" />
                    <div>
                      <strong className="text-slate-100">{g.title}</strong>
                      <span className="text-[8px] font-mono bg-[#064e3b] text-amber-300 rounded px-1.5 ml-1.5 uppercase">{g.category}</span>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{g.description}</p>
                      <span className="text-[9px] text-slate-500 font-mono">TYPE: {g.type.toUpperCase()}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteGalleryItem(g.id)}
                    className="p-1.5 bg-red-955 text-red-400 hover:bg-red-900 rounded-lg shrink-0 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NEW TAB: CROP DATA STATISTICS */}
      {activeTab === "cropdata" && (
        <form onSubmit={handleSaveCropStats} className="bg-slate-950/60 border border-slate-800 p-5 rounded-xl space-y-4">
          <div className="p-3.5 bg-emerald-950/40 border border-emerald-800/40 rounded-xl text-xs flex gap-2">
            <BarChart2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-slate-300">
              Select any Kashmiri crop and historical year below to change its dynamic <strong className="text-emerald-400">Area, Production, and Yield statistics</strong>. Saving these changes will instantly re-render the statistical charts and database queries on the homepage in real-time!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">SELECT CROP VARIETY</label>
              <select
                value={statSelectedCrop}
                onChange={(e) => handleStatSelectChange(e.target.value as any, statSelectedYear)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer font-bold"
              >
                <option value="Apple">Apple (Delicious, etc.)</option>
                <option value="Cherry">Cherry (Mishri, etc.)</option>
                <option value="Walnut">Walnut (Kashmiri Premium)</option>
                <option value="Saffron">Saffron (Pampore Gold)</option>
                <option value="Pear">Pear (Nakh, etc.)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">SELECT HISTORICAL YEAR</label>
              <select
                value={statSelectedYear}
                onChange={(e) => handleStatSelectChange(statSelectedCrop, e.target.value as any)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 cursor-pointer font-bold font-mono"
              >
                <option value="2020">2020</option>
                <option value="2021">2021</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                <option value="2024">2024</option>
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">
                AREA COVERAGE {statSelectedCrop === "Saffron" ? "(Thousand Hectares)" : "(Thousand Hectares)"}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 169.5"
                value={statArea}
                onChange={(e) => setStatArea(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-mono text-slate-400">
                PRODUCTION {statSelectedCrop === "Saffron" ? "(Metric Tonnes)" : "(Thousand MT)"}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 2150.8"
                value={statProduction}
                onChange={(e) => setStatProduction(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>

            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-[10px] font-mono text-slate-400">
                AVERAGE YIELD {statSelectedCrop === "Saffron" ? "(Kg / Hectare)" : "(MT / Hectare)"}
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 12.69"
                value={statYield}
                onChange={(e) => setStatYield(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 font-mono"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <div className="text-[10px] font-mono text-slate-500">
              *Updates will take effect on dynamic charts instantly
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 font-bold rounded-lg text-xs font-mono uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className="h-4.5 w-4.5" />
              Update Crop Statistics Record
            </button>
          </div>
        </form>
      )}

    </div>
  );
}
