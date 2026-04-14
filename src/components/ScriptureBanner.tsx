"use client";
import { useState, useEffect } from "react";
import { scriptureBannerVerses } from "@/lib/data";

export default function ScriptureBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % scriptureBannerVerses.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-gold-dark via-gold to-gold-dark text-white py-2 px-6 text-center font-[family-name:var(--font-heading)] italic text-[12px] md:text-[13px] relative overflow-hidden">
      <i className="fas fa-book-open mr-2 text-[10px] opacity-70 not-italic"></i>
      {scriptureBannerVerses.map((verse, i) => (
        <span
          key={i}
          className={`${i === current ? "inline animate-fade-verse" : "hidden"}`}
        >
          &ldquo;{verse.text}&rdquo;{" "}
          <cite className="not-italic font-bold ml-1.5 text-[11px] md:text-[12px] opacity-90">
            &mdash; {verse.ref}
          </cite>
        </span>
      ))}
    </div>
  );
}
