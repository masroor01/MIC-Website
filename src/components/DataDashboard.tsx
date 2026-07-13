/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  LineChart, 
  Line 
} from "recharts";
import { CropData } from "../types";
import { TrendingUp, FileSpreadsheet, Calendar, Scale, Layers } from "lucide-react";

interface DataDashboardProps {
  cropData: CropData[];
}

export default function DataDashboard({ cropData }: DataDashboardProps) {
  const [selectedCrop, setSelectedCrop] = useState<string>("Apple");
  const [selectedMetric, setSelectedMetric] = useState<"area" | "production" | "yield">("production");

  // Filter historical data for selected crop
  const filteredData = cropData.filter((item) => item.name === selectedCrop);

  // Get metric units
  const getMetricDetails = (metric: string) => {
    switch (metric) {
      case "area":
        return { label: "Area Under Cultivation", unit: "Thousand Hectares", color: "#10b981" }; // emerald
      case "yield":
        return { label: "Average Yield Metrics", unit: "Metric Tonnes per Hectare", color: "#f59e0b" }; // amber
      case "production":
      default:
        return { label: "Total Yield Production", unit: "Thousand Metric Tonnes", color: "#0d9488" }; // teal
    }
  };

  const metricDetails = getMetricDetails(selectedMetric);

  // Summarize calculations
  const latestData = filteredData[filteredData.length - 1] as CropData | undefined;
  const earliestData = filteredData[0] as CropData | undefined;
  
  const pctChange = (earliestData && earliestData[selectedMetric])
    ? ((((latestData?.[selectedMetric] ?? 0) - earliestData[selectedMetric]) / earliestData[selectedMetric]) * 100).toFixed(1)
    : "0.0";

  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6 sm:p-8 space-y-8 font-sans">
      
      {/* Dashboard Top Header & Selectors */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-50 text-emerald-800 rounded shrink-0 border border-emerald-100">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-slate-900 leading-tight">
                Jammu & Kashmir Agricultural Analytics Dashboard
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                HADPP-04 MULTI-YEAR TELEMETRY EXPLORER (2020-2024)
              </p>
            </div>
          </div>
        </div>

        {/* Filter selectors */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Crop Selector */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Crop Variety</label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="bg-slate-50 border border-slate-250 text-xs text-slate-800 rounded px-3 py-2 focus:ring-1 focus:ring-[#064e3b] font-medium"
            >
              <option value="Apple">Apple (Delicious/Delicious-HD)</option>
              <option value="Cherry">Cherry (Mishri/Double-Cultivar)</option>
              <option value="Walnut">Walnut (Kashmiri Kernel)</option>
              <option value="Saffron">Saffron (Pampore Gold)</option>
              <option value="Pear">Pear (Nakh/Standard)</option>
            </select>
          </div>

          {/* Metric Selector */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-mono font-bold text-slate-400 uppercase">Metric Field</label>
            <select
              value={selectedMetric}
              onChange={(e) => setSelectedMetric(e.target.value as any)}
              className="bg-slate-50 border border-slate-250 text-xs text-slate-800 rounded px-3 py-2 focus:ring-1 focus:ring-[#064e3b] font-medium"
            >
              <option value="production">Production (Thousand Metric Tonnes)</option>
              <option value="area">Cultivated Area (Thousand Hectares)</option>
              <option value="yield">Average Yield (Tonnes/Hectare)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Analytics KPI Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        
        <div className="p-4 bg-emerald-55/40 rounded border border-emerald-200">
          <p className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-wider">
            Latest Registered ({latestData?.year || "2024"})
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold text-slate-950 font-mono">
              {latestData?.[selectedMetric]?.toLocaleString() || "0"}
            </span>
            <span className="text-[11px] text-slate-500 font-mono">{metricDetails.unit}</span>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded border border-slate-200">
          <p className="text-xs text-slate-500 font-mono font-bold uppercase tracking-wider">Historical Baselines (2020)</p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-extrabold text-slate-650 font-mono">
              {earliestData?.[selectedMetric]?.toLocaleString() || "0"}
            </span>
            <span className="text-[11px] text-slate-400 font-mono">{metricDetails.unit}</span>
          </div>
        </div>

        <div className="p-4 bg-amber-50/50 rounded border border-amber-200">
          <p className="text-xs text-amber-800 font-mono font-bold uppercase tracking-wider">5-Year Growth Rate</p>
          <div className="flex items-center gap-1.5 mt-1">
            <TrendingUp className="h-5 w-5 text-emerald-750 shrink-0" />
            <span className={`text-2xl font-extrabold font-mono ${parseFloat(pctChange) >= 0 ? "text-emerald-700" : "text-red-700"}`}>
              {parseFloat(pctChange) >= 0 ? "+" : ""}{pctChange}%
            </span>
            <span className="text-[10px] text-slate-500 font-sans">Growth Shift</span>
          </div>
        </div>

      </div>

      {/* Interactive Charts Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Trend Line Chart (70% width) */}
        <div className="lg:col-span-2 p-4 bg-slate-50 rounded border border-slate-200 min-h-[350px]">
          <h4 className="text-xs font-mono font-bold text-slate-500 uppercase mb-4 flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-emerald-800 shrink-0" />
            {selectedCrop} - Multi-Year Growth Trend Profile
          </h4>
          
          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={filteredData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={metricDetails.color} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={metricDetails.color} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="year" stroke="#64748b" fontSize={11} fontStyle="italic" />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#0f172a", color: "#fff", borderRadius: "4px", border: "none" }}
                  labelClassName="text-amber-400 font-mono text-xs font-bold"
                />
                <Area 
                  type="monotone" 
                  dataKey={selectedMetric} 
                  stroke={metricDetails.color} 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorMetric)" 
                  name={metricDetails.label}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Comparisons (30% width) */}
        <div className="lg:col-span-1 p-4 bg-slate-50 rounded border border-slate-200 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-500 uppercase mb-3 flex items-center gap-1.5">
              <Scale className="h-4 w-4 text-amber-600 shrink-0" />
              Comparative Diagnostics (2024)
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-4 font-sans">
              Wholesale agricultural profiles differ dynamically across valleys. Below is a relative comparison of total production tonnage registers.
            </p>
          </div>

          <div className="w-full h-[180px]">
            {/* Generate comparative dataset for year 2024 */}
            <ResponsiveContainer width="100%" height="100%">
              <BarChart 
                data={[
                  { name: "Apple", val: 2150.8 },
                  { name: "Cherry", val: 14.8 },
                  { name: "Walnut", val: 285.5 },
                  { name: "Pear", val: 62.1 },
                  { name: "Saffron", val: 18.2 }
                ]}
                margin={{ top: 5, right: 5, left: -20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" fontSize={10} stroke="#64748b" />
                <YAxis fontSize={10} stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: "#1e293b", color: "#fff", borderRadius: "4px" }} />
                <Bar dataKey="val" fill="#0d9488" radius={[2, 2, 0, 0]} name="2024 Production (MT)" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[10px] text-slate-400 font-mono text-center pt-2 border-t border-slate-200">
            *Expressed in thousand metric tonnes.
          </div>
        </div>

      </div>

      {/* Raw Tabular View (To fulfill standard dashboard capabilities) */}
      <div className="space-y-3.5">
        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <FileSpreadsheet className="h-4.5 w-4.5 text-emerald-800 shrink-0" />
          Tabular Crop Log Data Registry
        </h4>
        <div className="overflow-x-auto rounded border border-slate-200">
          <table className="min-w-full divide-y divide-slate-250 text-xs text-left text-slate-650">
            <thead className="bg-slate-50 text-[10px] uppercase font-mono font-bold text-slate-500">
              <tr>
                <th className="px-4 py-3">Crop Variety</th>
                <th className="px-4 py-3">Reporting Year</th>
                <th className="px-4 py-3 text-right">Area (Thousand Ha)</th>
                <th className="px-4 py-3 text-right">Production (Thousand MT)</th>
                <th className="px-4 py-3 text-right">Yield Density (MT/Ha)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-2.5 font-bold text-slate-900 font-sans">{item.name}</td>
                  <td className="px-4 py-2.5 text-slate-500">{item.year}</td>
                  <td className="px-4 py-2.5 text-right font-medium">{item.area}</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-emerald-800">{item.production}</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-amber-700">{item.yield}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
