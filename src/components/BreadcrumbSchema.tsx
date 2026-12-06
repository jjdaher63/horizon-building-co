"use client";

import { usePathname } from "next/navigation";
import { breadcrumbJsonLd } from "@/lib/metadata";
import { sectorServices, advisoryServices, luxuryResidentialHref } from "@/lib/services";
import { projects } from "@/lib/projects";

// Section index pages (second breadcrumb level).
const sections: Record<string, string> = {
  services: "Services",
  areas: "Service Areas",
  projects: "Projects",
  blog: "Blog",
};

// Readable names for individual pages. Anything missing falls back to the slug in title case.
const labels: Record<string, string> = {
  ...Object.fromEntries(
    [...sectorServices, ...advisoryServices].map((s) => [s.href, s.name]),
  ),
  [luxuryResidentialHref]: "Luxury Residential",
  ...Object.fromEntries(projects.map((p) => [`/projects/${p.slug}`, p.title])),
  "/areas/los-angeles": "Los Angeles",
  "/areas/santa-monica": "Santa Monica",
  "/areas/west-hollywood": "West Hollywood",
  "/areas/beverly-hills": "Beverly Hills",
  "/areas/san-fernando-valley": "San Fernando Valley",
  "/areas/inland-empire": "Inland Empire",
  "/blog/adu-construction-guide-los-angeles-2026": "ADU Construction Guide",
  "/blog/construction-permit-process-los-angeles": "LA Construction Permit Process",
  "/blog/luxury-residential-home-contractor-los-angeles": "Choosing a Luxury Home Builder",
  "/blog/tenant-improvements-los-angeles": "Tenant Improvements in Los Angeles",
  "/blog/value-add-multifamily-strategy-southern-california": "Value-Add Multifamily Strategy",
  "/blog/why-construction-projects-go-over-budget": "Why Construction Goes Over Budget",
  "/blog/wildfire-resilience-southern-california": "Wildfire Resilience",
};

function titleCase(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

/** Emits BreadcrumbList JSON-LD for pages below a section (services, areas, projects, blog). */
export default function BreadcrumbSchema() {
  const pathname = usePathname() || "/";
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length < 2 || !sections[parts[0]]) return null;

  const items = parts.map((part, i) => {
    const path = "/" + parts.slice(0, i + 1).join("/");
    const name = i === 0 ? sections[part] : labels[path] ?? titleCase(part);
    return { name, path };
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(items)) }}
    />
  );
}
