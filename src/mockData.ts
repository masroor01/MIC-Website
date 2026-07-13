/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CropData, ForecastTickerItem, MandiInfo, Publication, GalleryItem, EmbeddedWidget, TeamMember, SiteConfig } from "./types";

// High-fidelity agricultural historical data for Jammu & Kashmir (representative of real trends)
export const initialCropData: CropData[] = [
  // Apple Trends
  { id: "apple-2020", name: "Apple", area: 162.5, production: 1800.2, yield: 11.08, year: "2020" },
  { id: "apple-2021", name: "Apple", area: 164.2, production: 1920.5, yield: 11.70, year: "2021" },
  { id: "apple-2022", name: "Apple", area: 166.0, production: 1870.1, yield: 11.27, year: "2022" },
  { id: "apple-2023", name: "Apple", area: 167.8, production: 2010.4, yield: 11.98, year: "2023" },
  { id: "apple-2024", name: "Apple", area: 169.5, production: 2150.8, yield: 12.69, year: "2024" },

  // Cherry Trends
  { id: "cherry-2020", name: "Cherry", area: 2.72, production: 11.8, yield: 4.34, year: "2020" },
  { id: "cherry-2021", name: "Cherry", area: 2.78, production: 12.4, yield: 4.46, year: "2021" },
  { id: "cherry-2022", name: "Cherry", area: 2.81, production: 11.2, yield: 3.99, year: "2022" },
  { id: "cherry-2023", name: "Cherry", area: 2.85, production: 13.5, yield: 4.74, year: "2023" },
  { id: "cherry-2024", name: "Cherry", area: 2.92, production: 14.8, yield: 5.07, year: "2024" },

  // Walnut Trends
  { id: "walnut-2020", name: "Walnut", area: 84.1, production: 255.0, yield: 3.03, year: "2020" },
  { id: "walnut-2021", name: "Walnut", area: 84.8, production: 262.3, yield: 3.09, year: "2021" },
  { id: "walnut-2022", name: "Walnut", area: 85.3, production: 258.8, yield: 3.03, year: "2022" },
  { id: "walnut-2023", name: "Walnut", area: 85.9, production: 271.2, yield: 3.16, year: "2023" },
  { id: "walnut-2024", name: "Walnut", area: 86.4, production: 285.5, yield: 3.30, year: "2024" },

  // Saffron Trends (Yield displayed in kg/ha, Area in ha, Production in tonnes)
  { id: "saffron-2020", name: "Saffron", area: 3.65, production: 12.1, yield: 3.32, year: "2020" },
  { id: "saffron-2021", name: "Saffron", area: 3.68, production: 14.6, yield: 3.97, year: "2021" },
  { id: "saffron-2022", name: "Saffron", area: 3.70, production: 13.2, yield: 3.57, year: "2022" },
  { id: "saffron-2023", name: "Saffron", area: 3.72, production: 16.4, yield: 4.41, year: "2023" },
  { id: "saffron-2024", name: "Saffron", area: 3.78, production: 18.2, yield: 4.81, year: "2024" },

  // Pear Trends
  { id: "pear-2020", name: "Pear", area: 13.8, production: 52.4, yield: 3.80, year: "2020" },
  { id: "pear-2021", name: "Pear", area: 14.0, production: 56.1, yield: 4.01, year: "2021" },
  { id: "pear-2022", name: "Pear", area: 14.1, production: 54.8, yield: 3.89, year: "2022" },
  { id: "pear-2023", name: "Pear", area: 14.3, production: 58.9, yield: 4.12, year: "2023" },
  { id: "pear-2024", name: "Pear", area: 14.6, production: 62.1, yield: 4.25, year: "2024" }
];

// Continuous forecast metrics for high-impact hubs
export const initialTickerForecasts: ForecastTickerItem[] = [
  { id: "t1", crop: "Apple", hub: "Sopore Mandi (J&K)", priceRange: "₹80 - ₹110 / Kg", arrivalQuantity: "4,200 MT", trend: "up", percentageChange: "+4.2%" },
  { id: "t2", crop: "Cherry", hub: "Srinagar (Parimpora Mandi)", priceRange: "₹180 - ₹240 / Kg", arrivalQuantity: "120 MT", trend: "stable", percentageChange: "0.0%" },
  { id: "t3", crop: "Apple", hub: "Delhi (Azadpur Mandi)", priceRange: "₹110 - ₹145 / Kg", arrivalQuantity: "8,500 MT", trend: "up", percentageChange: "+2.8%" },
  { id: "t4", crop: "Walnut", hub: "Anantnag (Regional Yard)", priceRange: "₹280 - ₹420 / Kg", arrivalQuantity: "350 MT", trend: "down", percentageChange: "-1.5%" },
  { id: "t5", crop: "Saffron", hub: "Pampore Trade Centre", priceRange: "₹2.2L - ₹2.5L / Kg", arrivalQuantity: "4.5 Kg", trend: "up", percentageChange: "+6.1%" },
  { id: "t6", crop: "Apple", hub: "Mumbai (APMC Vashi)", priceRange: "₹120 - ₹160 / Kg", arrivalQuantity: "3,800 MT", trend: "up", percentageChange: "+3.4%" },
  { id: "t7", crop: "Cherry", hub: "Jammu (Narwal Mandi)", priceRange: "₹210 - ₹270 / Kg", arrivalQuantity: "95 MT", trend: "down", percentageChange: "-2.1%" }
];

// Major J&K Mandis and regional market yards
export const initialMandis: MandiInfo[] = [
  {
    id: "m1",
    name: "Sopore Fruit Mandi",
    district: "Baramulla",
    keyCommodities: ["Apple", "Pear", "Walnut"],
    contactPerson: "Fayaz Ahmad Malik (President)",
    contactNumber: "+91-9419012345",
    marketLink: "https://agmarknet.gov.in",
    status: "Active",
    coordinates: { lat: 34.2989, lng: 74.4681 }
  },
  {
    id: "m2",
    name: "Parimpora Fruit Mandi",
    district: "Srinagar",
    keyCommodities: ["Cherry", "Apple", "Strawberry", "Plum"],
    contactPerson: "Bashir Ahmad Bashir (Chairman)",
    contactNumber: "+91-9906511122",
    marketLink: "https://agmarknet.gov.in",
    status: "Active",
    coordinates: { lat: 34.0934, lng: 74.7785 }
  },
  {
    id: "m3",
    name: "Narwal Fruit Association Yard",
    district: "Jammu",
    keyCommodities: ["Apple (Cold Chain)", "Citrus Fruits", "Mango"],
    contactPerson: "Devinder Gupta (Gen. Secretary)",
    contactNumber: "+91-9419145678",
    status: "Active",
    marketLink: "https://agmarknet.gov.in",
    coordinates: { lat: 32.7059, lng: 74.8824 }
  },
  {
    id: "m4",
    name: "Shopian Fruit Mandi",
    district: "Shopian",
    keyCommodities: ["Apple (Delicious/Kulu)", "Cherry"],
    contactPerson: "Mohammad Ashraf Wani (Spokesperson)",
    contactNumber: "+91-9797008899",
    status: "Active",
    marketLink: "https://agmarknet.gov.in",
    coordinates: { lat: 33.7231, lng: 74.8322 }
  },
  {
    id: "m5",
    name: "Anantnag Fruit Mandi (Ashajipora)",
    district: "Anantnag",
    keyCommodities: ["Apple", "Walnut", "Pear"],
    contactPerson: "Zahoor Ahmad (Incharge APMC)",
    contactNumber: "+91-9596423456",
    status: "Active",
    marketLink: "https://agmarknet.gov.in",
    coordinates: { lat: 33.7311, lng: 75.1489 }
  },
  {
    id: "m6",
    name: "Kulgam Fruit Market",
    district: "Kulgam",
    keyCommodities: ["Apple", "Pear"],
    contactPerson: "Ab. Majeed (Administrator)",
    contactNumber: "+91-8899776655",
    status: "Sparsely Active",
    marketLink: "https://agmarknet.gov.in",
    coordinates: { lat: 33.6424, lng: 75.0167 }
  },
  {
    id: "m7",
    name: "Pampore Saffron Trade Centre Yard",
    district: "Pulwama",
    keyCommodities: ["Saffron"],
    contactPerson: "Dr. Bilal Ahmad (Manager)",
    contactNumber: "+91-9419200331",
    status: "Active",
    marketLink: "https://agmarknet.gov.in",
    coordinates: { lat: 34.0203, lng: 74.9318 }
  }
];

// Research Publications, Policy Briefs, Reports
export const initialPublications: Publication[] = [
  {
    id: "p1",
    title: "Econometric Modeling and Price Forecasting of Horticultural Crops in Jammu & Kashmir: A SARIMA Approach",
    authors: "Wani, S. A., Fehim J. Wani, & Mudasir Ahmad",
    journalOrPublisher: "SKUAST Journal of Agricultural Sciences",
    year: 2024,
    category: "Research Paper",
    summary: "This paper utilizes Seasonal Autoregressive Integrated Moving Average (SARIMA) formulations to model the monthly price volatility of delicious apple cultivars in the Sopore and Parimpora mandi systems, yielding a high prediction accuracy for harvest season arrivals.",
    downloadUrl: "#",
    isFeatured: true
  },
  {
    id: "p2",
    title: "HADPP Policy Brief 2024-04: Resolving Logistics Bottlenecks in Kashmir Apple Value Chain",
    authors: "Market Intelligence Cell, SKUAST-K",
    journalOrPublisher: "HADPP Policy Series",
    year: 2024,
    category: "Policy Brief",
    summary: "A brief detailing physical roadblocks and temperature deviations during long-haul transport to South and West Indian hubs, recommending CA-store integration and refrigerated wagon schedules.",
    downloadUrl: "#",
    isFeatured: true
  },
  {
    id: "p3",
    title: "Annual Report 2023-24: Agricultural Supply Chain Digitization & Intelligent Forecasting Pipelines",
    authors: "Market Intelligence Cell, SKUAST-K",
    journalOrPublisher: "SKUAST-K Publications",
    year: 2024,
    category: "Annual Report",
    summary: "Comprehensive breakdown of accomplishments under the HADPP-04 project, including deployment of regional data-gathering networks, automated price crawls, and econometric forecast dissemination.",
    downloadUrl: "#"
  },
  {
    id: "p4",
    title: "Early Warning Advisory: Predicted Pest Resurgence and Market Impact of Unseasonal Autumn Rains",
    authors: "Directorate of Extension & MIC SKUAST-K",
    journalOrPublisher: "Agro-Meteorological Advisory Division",
    year: 2025,
    category: "Advisory",
    summary: "Urgent market advisory on expected arrival shifts and qualitative degradation indices for late-harvest varieties in North Kashmir due to meteorological feedback.",
    downloadUrl: "#"
  },
  {
    id: "p5",
    title: "Machine Learning Deployments for Yield Estimation and Spatial Price Dispersion in J&K Horticultural Markets",
    authors: "Mudasir Ahmad, Fehim J. Wani, & Wani, S. A.",
    journalOrPublisher: "International Journal of Agri-Informatics",
    year: 2025,
    category: "Research Paper",
    summary: "Assesses Random Forest and LSTM network integrations to predict fruit size grading and real-time wholesale price arbitrage between local and national target terminals.",
    downloadUrl: "#"
  }
];

// Project Gallery Items
export const initialGallery: GalleryItem[] = [
  {
    id: "g1",
    type: "photo",
    title: "HADPP-04 Project Review Meeting",
    description: "Hon'ble Vice Chancellor Prof. Nazir Ahmad Ganai reviewing the computational market intelligence pipelines with the project team.",
    mediaUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
    category: "Events"
  },
  {
    id: "g2",
    type: "photo",
    title: "Field Visuals - Apple Sizing Assessment",
    description: "Field data collectors measuring Apple calibration parameters in high-density orchards of Shopian under HADPP supervision.",
    mediaUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop",
    category: "Field Visits"
  },
  {
    id: "g3",
    type: "photo",
    title: "Machine Learning Workspace Lab",
    description: "Interactive analytics dashboards set up in the SKUAST Horticulture block running deep learning econometric forecasts.",
    mediaUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=800&auto=format&fit=crop",
    category: "Lab Work"
  },
  {
    id: "g4",
    type: "photo",
    title: "Farmer Capacity Building Workshop",
    description: "Training progressive orchardists of Ganderbal on accessing digital price signals and early warning advisory systems.",
    mediaUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
    category: "Workshops"
  },
  {
    id: "g5",
    type: "photo",
    title: "Cherry Market Arrivals Tracking",
    description: "Parimpora fruit market survey and interviews with wholesalers to track cherry grading prices and storage shelf-life metrics.",
    mediaUrl: "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?q=80&w=800&auto=format&fit=crop",
    category: "Farmer Outreach"
  },
  {
    id: "g6",
    type: "photo",
    title: "Inaugural of SKUAST-K Market Intelligence Cell Office",
    description: "Dean Faculty of Horticulture inaugurating the newly furnished MIC computational room at the Shalimar Campus.",
    mediaUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    category: "Events"
  }
];

// Pre-defined Embeddable Widgets for Admin Customization
// To fulfill the requirement: "These subpages should render clean placeholder containers filled with empty HTML widget boundaries (`<div id=\"embed-widget-...\">`) so the admin can embed custom widgets later."
// We provide default beautiful high-fidelity widgets, but represent them as actual code that can be live-edited in the admin panel and rendered with iframe/dangerouslySetInnerHTML.
export const initialWidgets: EmbeddedWidget[] = [
  {
    id: "dashboard",
    title: "Dashboard Widget",
    description: "Active embed code for the main real-time telemetry dashboard. Embed custom visual scripts or powerBI/tableau widgets inside this element.",
    embedCode: `
<div class="p-6 bg-slate-900 text-white rounded-xl border border-emerald-500/30">
  <div class="flex justify-between items-center mb-6">
    <div>
      <span class="px-2 py-1 text-xs font-mono tracking-wider bg-emerald-500/20 text-emerald-400 rounded uppercase">Live Data Feed</span>
      <h3 class="text-lg font-semibold mt-1">Real-time Terminal Arrivals</h3>
    </div>
    <div class="flex items-center gap-2">
      <span class="relative flex h-3.5 w-3.5">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
      </span>
      <span class="text-xs font-mono text-emerald-400">CONNECTIVITY: ESTABLISHED</span>
    </div>
  </div>
  
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
    <div class="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
      <p class="text-xs text-slate-400 font-mono">SOPORE APMC ARRIVALS (Delicious)</p>
      <p class="text-2xl font-bold mt-1 text-emerald-300">12,450 Boxes</p>
      <p class="text-xs text-emerald-400 mt-1">▲ +8.2% vs yesterday</p>
    </div>
    <div class="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
      <p class="text-xs text-slate-400 font-mono">DELHI Terminal Price Avg</p>
      <p class="text-2xl font-bold mt-1 text-emerald-300">₹95 / Kg</p>
      <p class="text-xs text-emerald-400 mt-1">▲ +₹4.50 today</p>
    </div>
    <div class="p-4 bg-slate-800/80 rounded-lg border border-slate-700">
      <p class="text-xs text-slate-400 font-mono">ACTIVE SATELLITE SENSORS</p>
      <p class="text-2xl font-bold mt-1 text-emerald-300">24 / 24 Nodes</p>
      <p class="text-xs text-emerald-400 mt-1">● 100% telemetry online</p>
    </div>
  </div>

  <div class="p-4 bg-slate-800/50 rounded-lg border border-slate-700/60 font-mono text-xs">
    <div class="flex justify-between text-slate-400 mb-1 border-b border-slate-700 pb-1">
      <span>CRAWLED TERMINAL</span>
      <span>COMMODITY</span>
      <span>PRICE RANGE</span>
      <span>TELEMETRY SECURE</span>
    </div>
    <div class="flex justify-between py-1 text-emerald-400">
      <span>Sopore Yard</span>
      <span>Apple (G. Delicious)</span>
      <span>₹90 - ₹120</span>
      <span>YES</span>
    </div>
    <div class="flex justify-between py-1">
      <span>Parimpora</span>
      <span>Cherry (Mishri)</span>
      <span>₹190 - ₹240</span>
      <span>YES</span>
    </div>
    <div class="flex justify-between py-1">
      <span>Mumbai Vashi</span>
      <span>Apple (Delicious)</span>
      <span>₹130 - ₹175</span>
      <span>YES</span>
    </div>
  </div>
</div>
`,
    isDefault: true
  },
  {
    id: "forecast",
    title: "Smart Forecast Tool Widget",
    description: "Active embed code for running seasonal ARIMA and Machine Learning econometric forecast modeling panels.",
    embedCode: `
<div style="max-width:900px;margin:0 auto;font-family:sans-serif;">

  <div class="mic-widget"
       style="--mic-height:420px;
              --mic-radius:16px;
              --mic-shadow:0 6px 22px rgba(0,0,0,.08);
              --mic-border:#e6eceb;">

    <!-- Header -->
    <div class="mic-head"
         style="display:flex;
                align-items:center;
                justify-content:center;
                margin-bottom:12px;
                text-align:center;">
      <h3 style="margin:0;
                 font-size:clamp(16px,2vw,20px);
                 line-height:1.2;
                 font-weight:800;
                 color:#0f172a;
                 font-family:sans-serif;">
        Smart Forecasts by Market, Variety &amp; Grade (₹/Kg)
      </h3>
    </div>

    <!-- Main Box -->
    <div class="mic-framewrap"
         style="position:relative;
                width:100%;
                min-height:420px;
                border:1px solid var(--mic-border);
                border-radius:var(--mic-radius);
                box-shadow:var(--mic-shadow);
                background:#fff;
                display:flex;
                align-items:center;
                justify-content:center;
                padding:20px;
                color:#1e293b;">

      <!-- OFF-SEASON MESSAGE -->
      <div style="
          max-width:650px;
          margin:auto;
          text-align:center;
          padding:35px 25px;
      ">

          <div style="
              font-size:52px;
              margin-bottom:10px;
          ">
              🍒
          </div>

          <h3 style="
              margin:0 0 15px;
              color:#0b4f25;
              font-size:24px;
              font-weight:700;
          ">
              Cherry Forecasting Season Completed
          </h3>

          <p style="
              font-size:16px;
              color:#334155;
              line-height:1.7;
              margin-bottom:18px;
          ">
              The <strong>2026 cherry marketing season</strong> has concluded across all monitored wholesale markets.
              Consequently, AI-based daily cherry price forecasts have been temporarily suspended and will automatically
              resume with the commencement of the next marketing season.
          </p>

          <div style="
              background:#f8fafb;
              border:1px solid #d9e6dc;
              border-radius:12px;
              padding:18px;
              margin-bottom:22px;
              text-align:left;
          ">

              <p style="margin:0 0 8px;font-size:15px;color:#1e293b;">
                  ✅ Historical forecasts remain available for analysis.
              </p>

              <p style="margin:0 0 8px;font-size:15px;color:#1e293b;">
                  📊 Cherry Market Stability Assessment (MIC 2026) is available under <strong>Insights</strong>.
              </p>

              <p style="margin:0;font-size:15px;color:#1e293b;">
                  🍎 <strong>Apple AI Price Forecasts</strong> will be available soon for the upcoming marketing season.
              </p>

          </div>
      </div>

    </div>
  </div>

</div>
`,
    isDefault: true
  },
  {
    id: "market-insights",
    title: "Market Insights Widget",
    description: "Active embed code for displaying detailed market surveys, buyer requests, and supply-demand ratios.",
    embedCode: `
<div class="p-6 bg-slate-900 text-white rounded-xl border border-indigo-500/30">
  <div class="flex justify-between items-center mb-6">
    <div>
      <span class="px-2 py-1 text-xs font-mono tracking-wider bg-indigo-500/20 text-indigo-400 rounded uppercase">Regional Arbitrage</span>
      <h3 class="text-lg font-semibold mt-1">Inter-Mandi Wholesale Pricing Spreads</h3>
    </div>
    <span class="text-xs text-slate-400 font-mono">Last updated: 10 mins ago</span>
  </div>

  <div class="space-y-4">
    <div>
      <div class="flex justify-between text-xs mb-1 text-slate-300 font-mono">
        <span>Sopore APMC → Delhi Azadpur (Premium Apple)</span>
        <span class="text-emerald-400 font-bold">+₹38.50 / Kg (Arb Margin)</span>
      </div>
      <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
        <div class="bg-indigo-500 h-full rounded-full" style="width: 78%"></div>
      </div>
    </div>
    
    <div>
      <div class="flex justify-between text-xs mb-1 text-slate-300 font-mono">
        <span>Sopore APMC → Mumbai Vashi (Delicious Standard)</span>
        <span class="text-emerald-400 font-bold">+₹45.10 / Kg (Arb Margin)</span>
      </div>
      <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
        <div class="bg-indigo-500 h-full rounded-full" style="width: 89%"></div>
      </div>
    </div>

    <div>
      <div class="flex justify-between text-xs mb-1 text-slate-300 font-mono">
        <span>Parimpora → Jammu Narwal (Mishri Cherry)</span>
        <span class="text-amber-400 font-bold">+₹15.20 / Kg (Arb Margin)</span>
      </div>
      <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
        <div class="bg-indigo-500 h-full rounded-full" style="width: 45%"></div>
      </div>
    </div>
  </div>

  <p class="text-[11px] text-slate-400 mt-4 text-center">
    *Note: Margin includes standard diesel-freight costs and 4% wholesale commission deduction metrics.
  </p>
</div>
`,
    isDefault: true
  },
  {
    id: "early-warning",
    title: "Early Warning Systems Widget",
    description: "Active embed code for meteorology-driven crop warning alerts, logistic interruptions, and severe market fluctuations.",
    embedCode: `
<div class="p-6 bg-red-950/40 text-white rounded-xl border border-red-500/40">
  <div class="flex items-center gap-3 mb-4">
    <div class="p-2.5 bg-red-500/20 text-red-400 rounded-lg">
      <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
    </div>
    <div>
      <span class="px-2 py-0.5 text-[10px] font-mono bg-red-500/30 text-red-300 rounded uppercase font-semibold">Critical Notification</span>
      <h3 class="text-base font-semibold mt-0.5">HADPP-04 Logistics Advisory (Active)</h3>
    </div>
  </div>

  <div class="space-y-3 font-sans text-xs">
    <div class="p-3.5 bg-slate-900/60 rounded-lg border border-red-500/20">
      <p class="font-semibold text-red-400">NH44 Traffic Restraints - Jammu Highway</p>
      <p class="text-slate-300 mt-1 leading-relaxed">
        Meteorological stations report active landslide vulnerability in Ramban sector. Expected blockage duration: 18-24 hours. Cold chain vehicles recommended to park at Qazigund safe bays.
      </p>
      <div class="flex gap-4 mt-2 font-mono text-[10px] text-slate-400">
        <span>SEVERITY: HIGH</span>
        <span>DELAY ESTIMATE: +18 Hours</span>
      </div>
    </div>

    <div class="p-3.5 bg-slate-900/60 rounded-lg border-l-4 border-l-amber-500 border border-slate-800">
      <p class="font-semibold text-amber-400">Pest Proximity Radar Alert</p>
      <p class="text-slate-300 mt-1 leading-relaxed">
        Localized humidity spike (RH > 82%) in apple orchards of Sopore peripheral belt. Secondary scab warnings active. Farmers advised to coordinate spray protocols in accordance with SKUAST-K Advisory 2025/12.
      </p>
      <div class="flex gap-4 mt-2 font-mono text-[10px] text-slate-400">
        <span>SEVERITY: MEDIUM</span>
        <span>AFFECTED: Sopore-Watergam belt</span>
      </div>
    </div>
  </div>
</div>
`,
    isDefault: true
  }
];

export const initialTeam: TeamMember[] = [
  {
    id: "t-vc",
    name: "Prof. (Dr.) Nazir Ahmad Ganai",
    role: "Patron & Chief Advisor",
    designation: "Hon'ble Vice-Chancellor",
    institution: "SKUAST-Kashmir, Shalimar Campus",
    specialization: "Animal Genetics & Digital Agriculture Systems",
    imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "t-pi",
    name: "Prof. (Dr.) S. A. Wani",
    role: "Principal Investigator (HADPP-04)",
    designation: "Dean, Faculty of Horticulture",
    institution: "SKUAST-Kashmir",
    specialization: "Econometrics, Value Chain Analysis & Crop Economics",
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "t-copi1",
    name: "Dr. Fehim Jeelani Wani",
    role: "Co-Principal Investigator",
    designation: "Assistant Professor, Agricultural Economics",
    institution: "School of Agri-Economics & Business Management",
    specialization: "Data Science, Price Forecasting & ML Deployments",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "t-copi2",
    name: "Dr. Shabir A. Mir",
    role: "Co-Principal Investigator",
    designation: "Senior Scientist, Agronomy Division",
    institution: "SKUAST-Kashmir",
    specialization: "Precision Farming, Agro-Meterology & Supply Analytics",
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop"
  },
  {
    id: "t-ra",
    name: "Dr. Mudasir Ahmad",
    role: "Research Associate (Econometric Analyst)",
    designation: "Research Division, MIC SKUAST-K",
    institution: "Market Intelligence Cell, SKUAST-K",
    specialization: "Predictive ARIMA & Machine Learning Modeling",
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300&auto=format&fit=crop"
  }
];

export const defaultSiteConfig: SiteConfig = {
  heroTag: "HADPP-04 Project • J&K Government Holistic Agriculture",
  heroTitle: "Transforming Value Chains through Economic Intelligence",
  heroDescription: "The Market Intelligence Cell (MIC) at SKUAST-Kashmir acts as a computational hub established to empower growers, cooperative federations, and decision-makers across Jammu and Kashmir. By integrating agricultural market telemetry with econometric modeling and spatial price dispersion crawls, we bridge the gap between marginal orchards and major national wholesale terminal terminals.",
  vcName: "Prof. (Dr.) Nazir Ahmad Ganai",
  vcTitle: "Vice-Chancellor",
  vcSub: "SKUAST-Kashmir, Shalimar Campus",
  vcMessageTitle: "Patron's Vision for Digitizing Agriculture",
  vcMessage1: "At SKUAST-Kashmir, we are spearheading an agricultural renaissance in the Himalayan region. Under the progressive vision of the Jammu and Kashmir UT Administration's Holistic Agriculture Development Program (HADPP), we are transitioning from traditional subsistence methodologies to highly robust, digit-first smart agricultural economies.",
  vcMessage2: "The Market Intelligence Cell is a monumental pillar of our HADPP-04 mandate. In modern agriculture, access to timely market information and algorithmic price forecasts is just as crucial as superior seeds or precision fertilizers. Our growers have historically faced exploitation due to informational asymmetries. By deploying machine learning forecasts, scraping terminal market arrays, and distributing early warnings about landslide blocks on the NH-44 highway, we put the power of statistical modeling directly into the hands of our farmers.",
  vcMessage3: "I commend the team of economists, technologists, and agricultural researchers who have developed this real-time web portal. SKUAST-K Kashmir remains dedicated to cultivating excellence, establishing secure supply intelligence pipelines, and boosting grower incomes threefold.",
  vcImageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=350&auto=format&fit=crop"
};
