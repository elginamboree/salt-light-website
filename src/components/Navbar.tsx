"use client";
import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/causes", label: "Causes" },
  { href: "/programs", label: "Programs" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header>
      {/* ===== TOP CONTACT BAR ===== */}
      <div className="bg-dark text-[#ccc] py-2.5 text-[13px] border-b border-[rgba(255,255,255,0.08)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex justify-between items-center flex-wrap gap-2">
          <div className="flex gap-5 md:gap-8 flex-wrap text-[12px] md:text-[13px]">
            <a href="tel:+15552345678" className="hover:text-gold transition-colors">
              <i className="fas fa-phone-alt text-gold mr-2"></i>+1 (555) 234-5678
            </a>
            <a href="mailto:info@saltandlightrelief.org" className="hover:text-gold transition-colors">
              <i className="fas fa-envelope text-gold mr-2"></i>info@saltandlightrelief.org
            </a>
            <span className="hidden lg:inline">
              <i className="fas fa-map-marker-alt text-gold mr-2"></i>Kingston, Jamaica
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-3">
              {["facebook-f", "twitter", "instagram", "youtube"].map((icon) => (
                <a key={icon} href="#" className="text-[#888] hover:text-gold transition-colors text-[13px]">
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAVIGATION ===== */}
      <nav className="bg-white sticky top-0 z-[900] shadow-[0_2px_20px_rgba(0,0,0,0.1)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex justify-between items-center h-[72px] md:h-[82px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-11 h-11 md:w-12 md:h-12 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center text-white text-lg md:text-xl shadow-md">
              <i className="fas fa-cross"></i>
            </div>
            <div>
              <h1 className="font-[family-name:var(--font-heading)] text-[19px] md:text-[22px] text-dark leading-none tracking-tight">
                Salt &amp; Light
              </h1>
              <span className="text-[10px] md:text-[11px] text-gold-dark tracking-[2.5px] uppercase font-semibold">
                Relief Ministry
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 xl:px-4 py-2 text-[13px] font-semibold text-[#444] rounded-md hover:text-red hover:bg-[rgba(179,58,58,0.05)] transition-all uppercase tracking-[0.5px]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side CTAs */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            <Link
              href="/donor-login"
              className="hidden md:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 text-[13px] font-bold text-dark border-2 border-gold rounded-full uppercase tracking-[0.5px] hover:bg-gold hover:text-white transition-all"
            >
              <i className="fas fa-user text-[11px]"></i> Login
            </Link>
            <Link
              href="/causes"
              className="inline-flex items-center gap-2 px-4 md:px-6 py-2.5 bg-red text-white rounded-full font-bold text-[12px] md:text-[13px] uppercase tracking-[0.5px] hover:bg-red-dark hover:-translate-y-px hover:shadow-lg transition-all"
            >
              <i className="fas fa-heart text-[11px]"></i> Donate
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-dark text-xl ml-1"
              aria-label="Toggle menu"
            >
              <i className={`fas ${mobileOpen ? "fa-times" : "fa-bars"}`}></i>
            </button>
          </div>
        </div>

        {/* ===== MOBILE MENU ===== */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="max-w-[1200px] mx-auto px-6 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3.5 text-[14px] font-semibold text-dark uppercase tracking-[0.5px] border-b border-gray-50 hover:text-red hover:pl-2 transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex gap-3 mt-5 pb-2">
                <Link href="/donor-login" className="flex-1 text-center py-3 text-[13px] font-bold border-2 border-gold rounded-full text-dark hover:bg-gold hover:text-white transition-all">
                  <i className="fas fa-user mr-2 text-[11px]"></i>Donor Login
                </Link>
                <Link href="/causes" className="flex-1 text-center py-3 text-[13px] font-bold bg-red text-white rounded-full hover:bg-red-dark transition-all">
                  <i className="fas fa-heart mr-2 text-[11px]"></i>Donate Now
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Gold accent line under nav */}
        <div className="h-[3px] bg-gradient-to-r from-gold via-red to-gold"></div>
      </nav>
    </header>
  );
}
