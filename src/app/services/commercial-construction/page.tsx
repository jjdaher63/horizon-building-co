import { createMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";

export const metadata = createMetadata({
  title: "Commercial Construction Contractor Los Angeles",
  description:
    "Licensed commercial general contractor in Los Angeles for tenant improvements, restaurant build-outs, retail, office, industrial, and mixed-use construction. Principals from Clark Construction with $600M+ in combined project experience.",
  path: "/services/commercial-construction",
});

const included = [
  {
    title: "Tenant Improvements",
    description:
      "Interior build-outs for new and renewing leases, including landlord work-letter coordination and phased work in occupied buildings.",
    link: { label: "Read our TI guide", href: "/blog/tenant-improvements-los-angeles" },
  },
  {
    title: "Restaurant & Hospitality",
    description:
      "Dining rooms, bars, patios, and commercial kitchens, with health department and mechanical requirements planned in preconstruction.",
    link: { label: "See Laya Restaurant", href: "/projects/laya-restaurant" },
  },
  {
    title: "Retail & Showroom",
    description:
      "Storefronts and showrooms built to brand standards and delivered on schedule for your opening date.",
  },
  {
    title: "Office",
    description:
      "Creative and professional office build-outs, from spec suites to full-floor tenant spaces.",
  },
  {
    title: "Industrial & Flex",
    description:
      "Warehouse, distribution, manufacturing, and flex-industrial construction built to the operational requirements of the facility.",
  },
  {
    title: "Mixed-Use & Ground-Up Commercial",
    description:
      "New commercial and mixed-use buildings from foundation to certificate of occupancy, for developers and owners.",
  },
];

const reasons = [
  "Principals trained on large commercial projects at Clark Construction, with $600M+ in combined project experience",
  "Schedules planned backward from your opening day — every week of delay is rent paid and revenue lost",
  "Landlord, property management, and inspector coordination handled for you",
  "Permitting, ADA, and health department requirements resolved in preconstruction, not discovered in the field",
  "Licensed California General Contractor (B-License #1118216), bonded and insured",
];

const commercialProjects = projects.filter((p) => p.sector === "commercial");

export default function CommercialConstructionPage() {
  return (
    <>
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-6">
              <Link href="/services" className="hover:text-gold">Services</Link>
              <span className="mx-2">/</span>
              <span>Commercial Construction</span>
            </nav>
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              Commercial
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Commercial Construction
              <br />
              <span className="text-gold">in Los Angeles</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-8">
              Tenant improvements, restaurant build-outs, and ground-up commercial
              projects — run by principals who built their careers on
              institutional commercial work at Clark Construction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact?type=commercial"
                className="inline-flex items-center justify-center px-8 py-4 bg-gold text-white font-semibold rounded hover:bg-gold-light transition-colors"
              >
                Discuss Your Space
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
              src="/images/projects/laya/1.webp"
              alt="Laya Restaurant patio with stone arches, a commercial build-out by Horizon Building Company in Los Angeles"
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
            <h2 className="text-3xl sm:text-4xl font-bold">Commercial Project Types</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {included.map((item) => (
              <div key={item.title} className="p-6 rounded-lg border border-gray-700 bg-gray-800/50 flex flex-col">
                <h3 className="text-lg font-semibold text-gold mb-3">{item.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                {item.link && (
                  <Link href={item.link.href} className="mt-auto pt-4 text-sm text-gold hover:text-gold-light font-medium">
                    {item.link.label} &rarr;
                  </Link>
                )}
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
              <h2 className="text-3xl sm:text-4xl font-bold">Commercial Projects</h2>
            </div>
            <Link href="/projects?sector=commercial" className="text-gold hover:text-gold-light font-medium">
              View all commercial projects &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commercialProjects.map((project) => (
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
            <h2 className="text-3xl sm:text-4xl font-bold">Built Around Your Opening Day</h2>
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
              <span className="font-semibold text-foreground">Own the building?</span>{" "}
              Our owner representation team protects your budget and schedule when someone else is building.
            </p>
            <Link href="/services/owner-representation" className="text-gold hover:text-gold-light font-medium whitespace-nowrap">
              Owner Representation &rarr;
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Signed a Lease or Planning a Build-Out?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Send us your floor plan or space details and our principals will come
            back with a budget range and a schedule to opening.
          </p>
          <Link
            href="/contact?type=commercial"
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
            name: "Commercial Construction",
            provider: {
              "@type": "GeneralContractor",
              name: "Horizon Building Company",
              telephone: "+1-619-315-1504",
              email: "john@horizonbldgco.com",
            },
            description:
              "Commercial general contracting in Los Angeles including tenant improvements, restaurant and hospitality build-outs, retail, office, industrial, and mixed-use construction.",
            areaServed: { "@type": "City", name: "Los Angeles" },
            serviceType: "Commercial Construction",
            url: "https://horizonbldgco.com/services/commercial-construction",
          }),
        }}
      />
    </>
  );
}
