import { createMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { luxuryResidentialHref } from "@/lib/services";
import ProjectCard from "@/components/ProjectCard";

export const metadata = createMetadata({
  title: "Residential Construction Contractor Los Angeles",
  description:
    "Licensed residential general contractor in Los Angeles building custom and luxury homes, renovations, fire rebuilds, ADUs, townhomes, and condominiums. Principal-led, with $600M+ in combined project experience.",
  path: "/services/residential-construction",
});

const included = [
  {
    title: "Custom & Luxury Homes",
    description:
      "Ground-up single-family homes and estates, from architectural coordination and permitting through every finish detail.",
    link: { label: "Luxury residential construction", href: luxuryResidentialHref },
  },
  {
    title: "Renovations & Additions",
    description:
      "Whole-home remodels, structural reconfigurations, and additions that transform an existing home without starting over.",
    link: { label: "See Outpost Estates", href: "/projects/outpost-estates" },
  },
  {
    title: "Fire Restoration & Rebuilds",
    description:
      "Restoring and rebuilding fire-damaged homes, including insurance coordination and wildfire-resilient construction.",
    link: { label: "See Bienveneda Estate", href: "/projects/bienveneda-estate" },
  },
  {
    title: "ADUs & Guest Houses",
    description:
      "Detached, attached, and garage-conversion ADUs, built to match the quality of the primary residence and permitted in one engagement.",
    link: { label: "Read our ADU guide", href: "/blog/adu-construction-guide-los-angeles-2026" },
  },
  {
    title: "Multifamily & Townhomes",
    description:
      "Small-lot subdivisions, townhome communities, and apartment buildings for developers and investors.",
    link: { label: "See Doran Townhomes", href: "/projects/doran-townhomes" },
  },
  {
    title: "Condominiums",
    description:
      "Ground-up for-sale condominium buildings delivered to the standard today's buyers expect.",
    link: { label: "See Westmount", href: "/projects/westmount" },
  },
];

const reasons = [
  "Principal involvement on every project — you work directly with John or William Daher, not a project manager you have never met",
  "Transparent, open-book budgeting with detailed line-item estimates and no surprises on cost or schedule",
  "Institutional construction processes applied to your home: scheduling rigor, documentation, and subcontractor accountability",
  "LADBS and local permitting managed for you, from plan check through final inspection",
  "Licensed California General Contractor (B-License #1118216), bonded and insured",
];

const residentialProjects = projects.filter((p) => p.sector === "residential").slice(0, 3);

export default function ResidentialConstructionPage() {
  return (
    <>
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6">
              <Link href="/services" className="hover:text-gold">Services</Link>
              <span className="mx-2">/</span>
              <span>Residential Construction</span>
            </nav>
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              Residential
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Residential Construction
              <br />
              <span className="text-gold">in Los Angeles</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Custom homes, renovations, rebuilds, and multifamily communities —
              built with the cost control and scheduling discipline our
              principals brought from large-scale institutional construction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact?type=residential"
                className="inline-flex items-center justify-center px-8 py-4 bg-gold text-white font-semibold rounded hover:bg-gold-light transition-colors"
              >
                Discuss Your Project
              </Link>
              <Link
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 border border-gold text-gold font-medium rounded hover:bg-gold hover:text-white transition-colors"
              >
                See Our Work
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/outpost-1.webp"
              alt="Outpost Estates luxury renovation in the Hollywood Hills by Horizon Building Company"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              What We Build
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Residential Project Types</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {included.map((item) => (
              <div key={item.title} className="p-6 rounded-lg border border-gray-700 bg-gray-800/50 flex flex-col">
                <h3 className="text-lg font-semibold text-gold mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">{item.description}</p>
                <Link href={item.link.href} className="mt-auto text-sm text-gold hover:text-gold-light font-medium">
                  {item.link.label} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-gray-900 border-y border-gray-700 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
            <div>
              <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">Our Work</p>
              <h2 className="text-3xl sm:text-4xl font-bold">Residential Projects</h2>
            </div>
            <Link href="/projects?sector=residential" className="text-gold hover:text-gold-light font-medium">
              View all residential projects &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {residentialProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              Why Horizon
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">Institutional Experience, Applied to Your Home</h2>
          </div>
          <ul className="space-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <span className="text-gold mt-1 flex-shrink-0">&#10003;</span>
                <span className="text-gray-400 leading-relaxed">{reason}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 p-6 rounded-lg border border-gray-700 bg-gray-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-gray-400">
              <span className="font-semibold text-foreground">Building to sell or rent?</span>{" "}
              Our development advisory team can run feasibility and budgets before you break ground.
            </p>
            <Link href="/services/development-advisory" className="text-gold hover:text-gold-light font-medium whitespace-nowrap">
              Development Advisory &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Planning a Home Project?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Tell us about your property and what you want to build. Our principals
            will walk you through budget, timeline, and permitting.
          </p>
          <Link
            href="/contact?type=residential"
            className="inline-flex items-center px-8 py-4 bg-gold text-white font-semibold rounded hover:bg-gold-light transition-colors"
          >
            Start Your Project
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Residential Construction",
            provider: {
              "@type": "GeneralContractor",
              name: "Horizon Building Company",
              telephone: "+1-619-315-1504",
              email: "john@horizonbldgco.com",
            },
            description:
              "Residential general contracting in Los Angeles including custom and luxury homes, renovations and additions, fire restoration, ADUs, multifamily townhomes, and condominiums.",
            areaServed: { "@type": "City", name: "Los Angeles" },
            serviceType: "Residential Construction",
            url: "https://horizonbldgco.com/services/residential-construction",
          }),
        }}
      />
    </>
  );
}
