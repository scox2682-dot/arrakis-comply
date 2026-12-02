import type { LicenseType } from "@/lib/demo-store";
export const LICENSE_TYPES: { id: LicenseType; label: string }[] = [
  { id: "dispensary", label: "Dispensary (retail)" },
  { id: "cultivation", label: "Cultivation" },
  { id: "manufacturing", label: "Manufacturing" },
  { id: "dual", label: "Dual licensee" },
];
