"use client";

import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#our-story", label: "Our Story" },
    { href: "#reviews", label: "Reviews" },
    { href: "#hours-location", label: "Hours & Location" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="text-3xl">🧺</span>
            <div>
              <span className="text-lg font-bold text-primary-dark">
                Michael A
              </span>
              <span className="text-sm block -mt-1 text-text-muted font-medium">
                Laundromat
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary-dark transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5122066330"
              className="bg-accent hover:bg-accent-dark text-foreground font-semibold px-5 py-2 rounded-full text-sm transition-colors shadow-sm"
            >
              (512) 206-6330
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground/70"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-soft-gray">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 px-2 text-foreground/70 hover:text-primary-dark font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:5122066330"
              className="block mt-2 text-center bg-accent hover:bg-accent-dark text-foreground font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Call (512) 206-6330
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
