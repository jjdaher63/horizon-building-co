export interface ServiceLink {
  name: string;
  href: string;
  blurb: string;
}

// What we build — the primary way visitors find us
export const sectorServices: ServiceLink[] = [
  {
    name: "Residential Construction",
    href: "/services/residential-construction",
    blurb: "Homes, renovations, ADUs, multifamily",
  },
  {
    name: "Commercial Construction",
    href: "/services/commercial-construction",
    blurb: "Tenant improvements, restaurants, retail, industrial",
  },
];

// How we can work for owners, developers, and investors
export const advisoryServices: ServiceLink[] = [
  {
    name: "Development Advisory",
    href: "/services/development-advisory",
    blurb: "Feasibility, budgets, entitlements",
  },
  {
    name: "Owner Representation",
    href: "/services/owner-representation",
    blurb: "Your advocate on someone else's build",
  },
  {
    name: "Construction Management",
    href: "/services/construction-management",
    blurb: "Preconstruction, bidding, cost control",
  },
];

export const luxuryResidentialHref = "/services/residential-construction/luxury-residential";

// Maps an area page's service label to the most relevant service page
export function areaServiceHref(label: string): string {
  const l = label.toLowerCase();
  if (l.includes("construction management")) return "/services/construction-management";
  if (l.includes("owner representation")) return "/services/owner-representation";
  if (l.includes("development advisory") || l.includes("ground-up development")) {
    return "/services/development-advisory";
  }
  if (
    ["commercial", "tenant", "restaurant", "retail", "office", "industrial", "warehouse", "hotel", "mixed-use", "ada "].some(
      (k) => l.includes(k)
    )
  ) {
    return "/services/commercial-construction";
  }
  if (l.includes("luxury") || l.includes("custom home") || l.includes("estate")) {
    return luxuryResidentialHref;
  }
  return "/services/residential-construction";
}
