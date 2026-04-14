import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-[#ccc]">
      {/* ===== GOLD ACCENT TOP LINE ===== */}
      <div className="h-1 bg-gradient-to-r from-gold via-red to-gold"></div>

      {/* ===== MAIN FOOTER CONTENT ===== */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-12 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 lg:gap-12">

          {/* ---- ABOUT COLUMN ---- */}
          <div>
            {/* Logo in footer */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center text-white text-base shadow-md">
                <i className="fas fa-cross"></i>
              </div>
              <div>
                <div className="font-[family-name:var(--font-heading)] text-lg text-white leading-none">Salt &amp; Light</div>
                <div className="text-[10px] text-gold tracking-[2px] uppercase font-semibold">Relief Ministry</div>
              </div>
            </div>
            <p className="text-[13px] leading-[1.8] text-[#aaa] mb-6">
              Walking alongside families in their times of greatest need with Christ-centered compassion, unwavering integrity, and faith that moves into action.
            </p>
            <div className="bg-[rgba(197,165,90,0.06)] border border-[rgba(197,165,90,0.15)] rounded-lg p-5">
              <p className="font-[family-name:var(--font-heading)] italic text-gold text-[13px] leading-[1.7]">
                &ldquo;The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.&rdquo;
              </p>
              <cite className="block not-italic font-bold text-[11px] text-gold-dark mt-3 tracking-wide">
                &mdash; Numbers 6:24–26
              </cite>
            </div>
          </div>

          {/* ---- QUICK LINKS ---- */}
          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-[17px] text-white mb-6 pb-3 border-b-2 border-gold inline-block">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/causes", label: "Our Causes" },
                { href: "/programs", label: "Relief Programs" },
                { href: "/events", label: "Events" },
                { href: "/blog", label: "Blog" },
                { href: "/shop", label: "Shop" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-[#999] hover:text-gold hover:pl-1 transition-all flex items-center gap-2 group">
                    <i className="fas fa-chevron-right text-[8px] text-gold opacity-0 group-hover:opacity-100 transition-opacity"></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- PROGRAMS ---- */}
          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-[17px] text-white mb-6 pb-3 border-b-2 border-gold inline-block">
              Programs
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/causes/disaster-relief", label: "Disaster Relief" },
                { href: "/causes/housing-stability", label: "Housing Stability" },
                { href: "/causes/food-security", label: "Food Security" },
                { href: "/causes/school-supplies", label: "School Supplies" },
                { href: "/causes/clothing-relief", label: "Clothing Relief" },
                { href: "/programs/jamaica", label: "Jamaica Program" },
                { href: "/programs/bahamas", label: "Bahamas Program" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] text-[#999] hover:text-gold hover:pl-1 transition-all flex items-center gap-2 group">
                    <i className="fas fa-chevron-right text-[8px] text-gold opacity-0 group-hover:opacity-100 transition-opacity"></i>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---- CONTACT ---- */}
          <div>
            <h4 className="font-[family-name:var(--font-heading)] text-[17px] text-white mb-6 pb-3 border-b-2 border-gold inline-block">
              Contact Us
            </h4>
            <div className="space-y-4">
              {[
                { icon: "fa-map-marker-alt", text: "Kingston, Jamaica\nCaribbean Region" },
                { icon: "fa-phone-alt", text: "+1 (555) 234-5678" },
                { icon: "fa-envelope", text: "info@saltandlightrelief.org" },
                { icon: "fa-clock", text: "Mon – Fri: 9AM – 5PM" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-[rgba(197,165,90,0.1)] rounded-full flex items-center justify-center text-gold text-[12px] shrink-0 mt-0.5">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <span className="text-[13px] text-[#aaa] leading-relaxed whitespace-pre-line">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className="flex gap-2.5 mt-6">
              {[
                { icon: "facebook-f", color: "hover:bg-[#1877F2]" },
                { icon: "twitter", color: "hover:bg-[#1DA1F2]" },
                { icon: "instagram", color: "hover:bg-[#E4405F]" },
                { icon: "youtube", color: "hover:bg-[#FF0000]" },
                { icon: "tiktok", color: "hover:bg-[#000000]" },
              ].map(({ icon, color }) => (
                <a
                  key={icon}
                  href="#"
                  className={`w-9 h-9 rounded-full bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#888] text-[13px] ${color} hover:text-white hover:border-transparent transition-all`}
                >
                  <i className={`fab fa-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== BOTTOM BAR ===== */}
      <div className="border-t border-[rgba(255,255,255,0.06)] bg-[rgba(0,0,0,0.15)]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-[12px] text-[#666]">
          <span>
            &copy; 2026 Salt and Light Relief Ministry. All rights reserved. &nbsp;|&nbsp; Registered 501(c)(3) Non-Profit
          </span>
          <span className="font-[family-name:var(--font-heading)] italic text-gold text-[12px] text-center md:text-right">
            &ldquo;When you have the power to help, you have the privilege to serve.&rdquo;
          </span>
        </div>
      </div>
    </footer>
  );
}
