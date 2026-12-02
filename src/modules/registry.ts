/**
 * Module registry. To add a module: create src/modules/<id>/, add an entry here,
 * and (when active) add its pages under src/app/app/<id>/.
 */
export type ModuleStatus = "active" | "coming_soon";

export interface ModuleDef {
  id: string;
  name: string;
  description: string;
  status: ModuleStatus;
  href?: string;
  icon: string; // emoji keeps it dependency-free
  addOnMonthly?: number; // priced as add-on later
}

export const MODULES: ModuleDef[] = [
  {
    id: "ads-labels",
    name: "Ads & Labels Checker",
    description: "Check ads, social posts and packaging against Arizona advertising and labeling rules before they go out.",
    status: "active",
    href: "/app/ads-labels",
    icon: "🔍",
  },
  { id: "agent-licenses", name: "Agent License Tracker", description: "Track facility agent cards and get warned before they expire.", status: "coming_soon", icon: "🪪" },
  { id: "sop-builder", name: "SOP Builder", description: "Build and version standard operating procedures from templates.", status: "coming_soon", icon: "📘" },
  { id: "delivery", name: "Delivery Compliance", description: "Manifests, vehicle and route checks for dispensary delivery.", status: "coming_soon", icon: "🚚" },
  { id: "security", name: "Security / Access Control", description: "Connect access-control logs and flag gaps automatically.", status: "coming_soon", icon: "🔐" },
  { id: "quickbooks", name: "QuickBooks Sync", description: "Reconcile compliance costs and fees with QuickBooks.", status: "coming_soon", icon: "📊" },
  { id: "calendar", name: "Compliance Calendar", description: "Renewals, inspections and filing deadlines in one calendar.", status: "coming_soon", icon: "📅" },
];

export const getModule = (id: string) => MODULES.find((m) => m.id === id);
