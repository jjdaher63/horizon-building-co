"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { sectorServices, advisoryServices } from "@/lib/services";

const serviceGroups = [
  { label: "What We Build", links: sectorServices },
  { label: "Development & Advisory", links: advisoryServices },
];

const serviceLinks = [...sectorServices, ...advisoryServices];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", children: serviceLinks },
  { name: "Projects", href: "/projects" },
  { name: "Service Areas", href: "/areas" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-700 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo-cropped.svg"
              alt="Horizon Building Company - Los Angeles General Contractor"
              width={400}
              height={188}
              className="h-14 w-auto"
              loading="eager"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name} className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setServicesOpen(true)}
                    onMouseEnter={() => setServicesOpen(true)}
                    onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                    className="flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-gold transition-colors"
                    aria-expanded={servicesOpen}
                  >
                    {link.name}
                    <svg
                      className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {servicesOpen && (
                    <div
                      onMouseLeave={() => setServicesOpen(false)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[34rem] bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50"
                    >
                      <div className="grid grid-cols-2 gap-4">
                        {serviceGroups.map((group, i) => (
                          <div key={group.label} className={i > 0 ? "border-l border-gray-100 pl-4" : ""}>
                            <p className="px-3 pb-2 text-xs uppercase tracking-wider text-gray-400 font-semibold">
                              {group.label}
                            </p>
                            {group.links.map((child) => (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setServicesOpen(false)}
                                className="block px-3 py-2 rounded hover:bg-gray-50 group/item"
                              >
                                <span className="block text-sm font-medium text-foreground group-hover/item:text-gold transition-colors">
                                  {child.name}
                                </span>
                                <span className="block text-xs text-gray-400 mt-0.5">{child.blurb}</span>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                      <Link
                        href={link.href}
                        onClick={() => setServicesOpen(false)}
                        className="block mt-3 pt-3 px-3 border-t border-gray-100 text-xs uppercase tracking-wider text-gold font-semibold hover:text-gold-light transition-colors"
                      >
                        All Services &rarr;
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-gray-400 hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center px-5 py-2.5 bg-gold text-white text-sm font-semibold rounded hover:bg-gold-light transition-colors"
            >
              Contact Us
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-700">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.name}>
                  <button
                    onClick={() => setMobileServicesOpen((o) => !o)}
                    className="flex items-center justify-between w-full py-2 text-foreground hover:text-gold"
                  >
                    <span>{link.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-4 space-y-1 border-l-2 border-gold/30 ml-2 mb-2">
                      <Link
                        href={link.href}
                        onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                        className="block py-1.5 text-sm text-gray-400 hover:text-gold"
                      >
                        All Services
                      </Link>
                      {serviceGroups.map((group) => (
                        <div key={group.label} className="pt-2">
                          <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold py-1">
                            {group.label}
                          </p>
                          {group.links.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => { setMobileOpen(false); setMobileServicesOpen(false); }}
                              className="block py-1.5 text-sm text-gray-400 hover:text-gold"
                            >
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-foreground hover:text-gold"
                >
                  {link.name}
                </Link>
              )
            )}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-4 text-center px-5 py-2.5 bg-gold text-gray-900 font-semibold rounded"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
