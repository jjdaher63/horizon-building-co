import { createMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Services",
  description:
    "Residential and commercial construction, plus development advisory, owner representation, and construction management across Los Angeles and Southern California. Over $600M in combined project experience.",
  path: "/services",
});

const sectors = [
  {
    title: "Residential Construction",
    href: "/services/residential-construction",
    image: "/images/outpost-1.webp",
    imageAlt: "Outpost Estates luxury renovation in the Hollywood Hills",
    description:
      "For homeowners, families, and developers building a place to live — from a single custom home to a townhome community.",
    services: [
      "Custom & Luxury Homes",
      "Renovations & Additions",
      "Fire Restoration & Rebuilds",
      "ADUs & Guest Houses",
      "Multifamily & Townhomes",
      "Condominiums",
    ],
  },
  {
    title: "Commercial Construction",
    href: "/services/commercial-construction",
    image: "/images/projects/laya/1.webp",
    imageAlt: "Laya Restaurant patio with stone arches in Los Angeles",
    description:
      "For business owners, tenants, and landlords who need a space built out on schedule and ready to open.",
    services: [
      "Tenant Improvements",
      "Restaurant & Hospitality",
      "Retail & Showroom",
      "Office",
      "Industrial & Flex",
      "Mixed-Use & Ground-Up",
    ],
  },
];

const categories = [
  {
    number: "01",
    title: "Development Advisory",
    href: "/services/development-advisory",
    description:
      "Strategic guidance from site selection through project delivery — helping owners and investors make informed decisions at every stage of the development process.",
    services: [
      "Acquisition Due Diligence",
      "Feasibility Analysis",
      "Development Budgeting",
      "Project Planning",
      "Entitlement Strategy",
      "Municipal Coordination",
      "Permit Management",
      "Design Team Coordination",
      "Consultant Procurement",
    ],
  },
  {
    number: "02",
    title: "Owner Representation",
    href: "/services/owner-representation",
    description:
      "Acting as your eyes and ears on every project — protecting your interests, managing complexity, and ensuring your investment performs as planned.",
    services: [
      "Project Oversight",
      "Budget Monitoring",
      "Schedule Management",
      "Construction Draw Review",
      "Change Order Review",
      "Contractor Coordination",
      "Risk Management",
      "Lender Reporting",
      "Project Closeout",
    ],
  },
  {
    number: "03",
    title: "Construction Management",
    href: "/services/construction-management",
    description:
      "Institutional-quality construction oversight that keeps projects on time, on budget, and built to the highest standards of quality.",
    services: [
      "Preconstruction Planning",
      "Competitive Bidding",
      "Value Engineering",
      "Cost Control",
      "Procurement Management",
      "Construction Administration",
      "Quality Assurance",
      "Schedule Oversight",
    ],
  },
];

const startingPoints = [
  { who: "I'm a homeowner", what: "Build or renovate my home", href: "/services/residential-construction" },
  { who: "I run a business", what: "Build out my space", href: "/services/commercial-construction" },
  { who: "I'm a developer or investor", what: "Get advice on a deal", href: "/services/development-advisory" },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              What We Do
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              We Build Homes and Commercial Spaces
              <br />
              <span className="text-gold">across Southern California</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Horizon Building Company is a licensed general contractor (CSLB
              #1118216) for residential and commercial construction. With over
              $600 million in combined project experience, our principals bring
              institutional-level expertise from firms like Clark Construction to
              every engagement.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Not hiring a builder? We also advise developers and investors,
              represent owners, and manage construction delivered by others.
            </p>
          </div>
        </div>
      </section>

      {/* Construction sectors */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              Construction
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">What We Build</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {sectors.map((sector) => (
              <Link
                key={sector.href}
                href={sector.href}
                className="group rounded-lg border border-gray-700 bg-white overflow-hidden hover:border-gold/50 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[16/9] relative overflow-hidden bg-gray-700">
                  <Image
                    src={sector.image}
                    alt={sector.imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="p-8 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-gold transition-colors">
                    {sector.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">{sector.description}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mb-8">
                    {sector.services.map((service) => (
                      <li key={service} className="flex items-center gap-3 text-sm text-gray-300">
                        <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
                        {service}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm text-gold font-medium">
                    Explore {sector.title.split(" ")[0].toLowerCase()} &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Development & advisory */}
      <section id="advisory" className="py-24 bg-gray-900 border-y border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-gold uppercase tracking-wider text-sm font-medium mb-3">
              For Developers, Investors &amp; Owners
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Development &amp; Advisory Services</h2>
            <p className="text-gray-400 leading-relaxed">
              Need someone on your side rather than a builder? We advise on deals,
              represent owners, and manage construction for projects in either sector.
            </p>
          </div>
          <div className="space-y-6">
            {categories.map((cat) => (
              <div
                key={cat.number}
                className="group rounded-lg border border-gray-700 bg-white overflow-hidden hover:border-gold/40 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                  <div className="p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-gray-700 flex flex-col justify-between">
                    <div>
                      <p className="text-gold/50 text-4xl font-bold mb-4 leading-none">
                        {cat.number}
                      </p>
                      <Link href={cat.href}>
                        <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors hover:text-gold">
                          {cat.title}
                        </h3>
                      </Link>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <div className="mt-6">
                      <Link
                        href={cat.href}
                        className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light font-medium transition-colors"
                      >
                        Learn More
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-2 p-8 lg:p-10">
                    <p className="text-xs text-gold uppercase tracking-widest mb-6">
                      Services Include
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                      {cat.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-center gap-3 text-sm text-gray-300"
                        >
                          <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where to start */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold mb-8">Not Sure Where to Start?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {startingPoints.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="group flex items-center justify-between gap-4 p-6 rounded-lg border border-gray-700 hover:border-gold/50 hover:shadow-md transition-all"
              >
                <span>
                  <span className="block text-sm text-gray-400">{s.who}</span>
                  <span className="block text-lg font-semibold mt-1 group-hover:text-gold transition-colors">{s.what}</span>
                </span>
                <span aria-hidden="true" className="text-gold text-xl">&rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Every project begins with a conversation. Tell us about your vision
            and we&apos;ll show you how Horizon Building Company can bring it to
            life.
          </p>
          <Link
            href="/contact"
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
            "@type": "GeneralContractor",
            name: "Horizon Building Company",
            url: "https://horizonbldgco.com/services",
            description:
              "Licensed residential and commercial general contractor in Los Angeles, also offering development advisory, owner representation, and construction management.",
            telephone: "+1-619-315-1504",
            email: "john@horizonbldgco.com",
            areaServed: { "@type": "City", name: "Los Angeles" },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Construction & Development Services",
              itemListElement: [...sectors, ...categories].map((s, i) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: s.title,
                  description: s.description,
                  url: `https://horizonbldgco.com${s.href}`,
                },
                position: i + 1,
              })),
            },
          }),
        }}
      />
    </>
  );
}
