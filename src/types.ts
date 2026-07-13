/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CropData {
  id: string;
  name: string;
  area: number; // in thousand hectares
  production: number; // in thousand metric tonnes
  yield: number; // in metric tonnes/hectare
  year: string;
}

export interface ForecastTickerItem {
  id: string;
  crop: "Apple" | "Cherry" | "Saffron" | "Pear" | "Walnut";
  hub: string;
  priceRange: string;
  arrivalQuantity: string;
  trend: "up" | "down" | "stable";
  percentageChange: string;
}

export interface MandiInfo {
  id: string;
  name: string;
  district: string;
  keyCommodities: string[];
  contactPerson: string;
  contactNumber: string;
  marketLink: string;
  status: "Active" | "Sparsely Active" | "Closed";
  coordinates?: { lat: number; lng: number };
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  journalOrPublisher: string;
  year: number;
  category: "Research Paper" | "Policy Brief" | "Annual Report" | "Newsletter" | "Advisory";
  summary: string;
  downloadUrl: string;
  isFeatured?: boolean;
}

export interface GalleryItem {
  id: string;
  type: "photo" | "video";
  title: string;
  description: string;
  mediaUrl: string;
  thumbnailUrl?: string;
  category: "Events" | "Field Visits" | "Lab Work" | "Workshops" | "Farmer Outreach";
}

export interface EmbeddedWidget {
  id: "dashboard" | "forecast" | "market-insights" | "early-warning";
  title: string;
  description: string;
  embedCode: string; // The HTML or iframe string to be embedded
  isDefault: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  designation: string;
  institution: string;
  specialization: string;
  imageUrl: string;
}

export interface SiteConfig {
  heroTag: string;
  heroTitle: string;
  heroDescription: string;
  vcName: string;
  vcTitle: string;
  vcSub: string;
  vcMessageTitle: string;
  vcMessage1: string;
  vcMessage2: string;
  vcMessage3: string;
  vcImageUrl: string;
}

