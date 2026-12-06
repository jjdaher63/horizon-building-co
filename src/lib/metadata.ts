import type { Metadata } from "next";

const BASE_URL = "https://horizonbldgco.com";

export function createMetadata({
  title,
  description,
  path = "",
  image,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const fullTitle =
    title === "Home"
      ? "Los Angeles General Contractor | Horizon Building Co."
      : `${title} | Horizon Building Co.`;
  const url = `${BASE_URL}${path}`;
  const ogImage = image || `${BASE_URL}/opengraph-image`;

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "Horizon Building Company",
      images: [{ url: ogImage, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export const jsonLd = {
  organization: {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Horizon Building Company",
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    description:
      "Licensed commercial and residential general contractor and real estate development firm in Los Angeles — custom homes, renovations, multifamily, tenant improvements, and restaurant build-outs, plus development advisory and owner representation.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Los Angeles",
      addressRegion: "CA",
      addressCountry: "US",
    },
    telephone: "+1-619-315-1504",
    foundingDate: "2024-02",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "07:00",
      closes: "19:00",
    },
    knowsAbout: [
      "Commercial construction",
      "Tenant improvements",
      "Restaurant build-outs",
      "Office and retail build-outs",
      "Luxury residential construction",
      "ADU construction",
      "Fire rebuilds",
      "Construction management",
      "Owner's representation",
      "Development advisory",
    ],
    email: "john@horizonbldgco.com",
    areaServed: [
      { "@type": "Place", name: "Los Angeles" },
      { "@type": "Place", name: "Downtown Los Angeles" },
      { "@type": "Place", name: "Hollywood" },
      { "@type": "Place", name: "Hollywood Hills" },
      { "@type": "Place", name: "West Hollywood" },
      { "@type": "Place", name: "Beverly Hills" },
      { "@type": "Place", name: "Santa Monica" },
      { "@type": "Place", name: "Culver City" },
      { "@type": "Place", name: "Bel Air" },
      { "@type": "Place", name: "Pacific Palisades" },
      { "@type": "Place", name: "Studio City" },
      { "@type": "Place", name: "Sherman Oaks" },
      { "@type": "Place", name: "Encino" },
      { "@type": "Place", name: "Woodland Hills" },
      { "@type": "Place", name: "Burbank" },
      { "@type": "Place", name: "Glendale" },
      { "@type": "Place", name: "Pasadena" },
      { "@type": "Place", name: "San Fernando Valley" },
      { "@type": "Place", name: "Inland Empire" },
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Contractor License",
      identifier: {
        "@type": "PropertyValue",
        name: "CSLB License Number",
        value: "1118216",
      },
      recognizedBy: {
        "@type": "Organization",
        name: "California Contractors State License Board",
      },
    },
    sameAs: [
      "https://www.instagram.com/horizonbuildingco",
      // Add LinkedIn company page URL once created
      // Add Google Business Profile URL once verified
      // Add Houzz profile URL once created
    ],
    founder: [
      { "@type": "Person", name: "John J. Daher", jobTitle: "Principal" },
      { "@type": "Person", name: "William W. Daher", jobTitle: "Principal" },
    ],
  },
};

const BREADCRUMB_BASE = BASE_URL;

/** BreadcrumbList JSON-LD. `items` excludes Home, which is always first. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BREADCRUMB_BASE}${item.path === "/" ? "" : item.path}`,
    })),
  };
}
