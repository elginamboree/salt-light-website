"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const slides = [
  {
    bg: "bg-gradient-to-br from-[rgba(26,26,46,0.75)] to-[rgba(179,58,58,0.5)]",
    bgImage: "https://images.unsplash.com/photo-1560252829-804f1aedf1be?w=1600",
    tag: "Isaiah 58:7",
    title: <>Sharing Hope.<br /><em className="text-gold italic">Restoring Lives.</em><br />Shining Light.</>,
    text: "Share your food with the hungry and provide the poor wanderer with shelter\u2014when you see the naked, clothe them.",
    cta1: { label: "Start Giving", href: "/causes", icon: "fa-heart" },
    cta2: { label: "Watch Our Story", href: "/about", icon: "fa-play-circle" },
  },
  {
    bg: "bg-gradient-to-br from-[rgba(26,26,46,0.7)] to-[rgba(197,165,90,0.4)]",
    bgImage: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=1600",
    tag: "James 2:17",
    title: <>Faith <em className="text-gold italic">in Action</em></>,
    text: "Walking alongside families in their time of greatest need. Because faith without works is incomplete.",
    cta1: { label: "Get Involved", href: "/contact", icon: "fa-hands-helping" },
    cta2: { label: "Our Programs", href: "/programs", icon: "" },
  },
  {
    bg: "bg-gradient-to-br from-[rgba(26,26,46,0.75)] to-[rgba(26,26,46,0.5)]",
    bgImage: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600",
    tag: "Proverbs 3:27",
    title: <>Every Dollar Tracked.<br />Every Family <em className="text-gold italic">Honored.</em></>,
    text: "100% transparent giving. See exactly where your help goes and the lives it changes.",
    cta1: { label: "See Transparency", href: "/about", icon: "fa-shield-alt" },
    cta2: { label: "Learn More", href: "/about", icon: "" },
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[500px] md:h-[650px] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex items-center transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`}
          style={{
            backgroundImage: `linear-gradient(135deg, ${slide.bg.includes("red") ? "rgba(26,26,46,0.75), rgba(179,58,58,0.5)" : slide.bg.includes("gold") ? "rgba(26,26,46,0.7), rgba(197,165,90,0.4)" : "rgba(26,26,46,0.75), rgba(26,26,46,0.5)"}), url(${slide.bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative z-[2] max-w-[750px] ml-[5%] md:ml-[8%] text-white px-6 md:px-5">
            <span className="inline-block bg-[rgba(197,165,90,0.3)] border border-gold px-4 py-1.5 rounded-full font-[family-name:var(--font-heading)] italic text-xs md:text-sm mb-4 md:mb-5 text-gold">
              <i className="fas fa-book-open"></i> &nbsp;{slide.tag}
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-[28px] md:text-[52px] leading-[1.15] mb-3 md:mb-4 [text-shadow:0_2px_20px_rgba(0,0,0,0.3)]">
              {slide.title}
            </h2>
            <p className="text-sm md:text-lg leading-relaxed mb-6 md:mb-8 opacity-95 max-w-[600px]">{slide.text}</p>
            <div className="flex gap-4 flex-wrap">
              <Link href={slide.cta1.href} className="inline-flex items-center gap-2 px-5 md:px-7 py-2.5 md:py-3 bg-gold text-white rounded-full font-bold text-xs md:text-sm uppercase tracking-[0.5px] hover:bg-gold-dark hover:-translate-y-0.5 hover:shadow-[0_4px_15px_rgba(197,165,90,0.4)] transition-all">
                {slide.cta1.icon && <i className={`fas ${slide.cta1.icon}`}></i>} {slide.cta1.label}
              </Link>
              <Link href={slide.cta2.href} className="inline-flex items-center gap-2 px-5 md:px-7 py-2.5 md:py-3 bg-transparent text-white border-2 border-white rounded-full font-bold text-xs md:text-sm uppercase tracking-[0.5px] hover:bg-white hover:text-dark transition-all">
                {slide.cta2.icon && <i className={`fas ${slide.cta2.icon}`}></i>} {slide.cta2.label}
              </Link>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
        {slides.map((_, i) => (
          <span
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all ${i === current ? "bg-gold scale-[1.2]" : "bg-[rgba(255,255,255,0.4)]"}`}
          />
        ))}
      </div>
    </section>
  );
}
