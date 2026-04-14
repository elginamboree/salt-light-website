"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: "fa-home", target: 12847, label: "Families Helped", suffix: "+" },
  { icon: "fa-church", target: 85, label: "Church Partners", suffix: "" },
  { icon: "fa-hand-holding-heart", target: 100, label: "% Transparent", suffix: "%" },
  { icon: "fa-globe-americas", target: 4, label: "Caribbean Nations", suffix: "" },
];

export default function AnimatedStats() {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, idx) => {
            const increment = stat.target / 80;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.target) {
                setCounts((prev) => {
                  const next = [...prev];
                  next[idx] = stat.target;
                  return next;
                });
                clearInterval(timer);
              } else {
                setCounts((prev) => {
                  const next = [...prev];
                  next[idx] = Math.floor(current);
                  return next;
                });
              }
            }, 20);
          });
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section className="bg-gradient-to-br from-dark to-[#2a2a4a] py-[60px] relative overflow-hidden" ref={ref}>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1600')] bg-cover bg-center opacity-10" />
      <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-8 relative z-[1]">
        {stats.map((stat, i) => (
          <div key={i} className="text-center text-white p-5">
            <i className={`fas ${stat.icon} text-4xl text-gold mb-3`}></i>
            <span className="font-[family-name:var(--font-heading)] text-5xl font-bold text-white block">
              {counts[i].toLocaleString()}{stat.suffix}
            </span>
            <span className="text-sm uppercase tracking-[2px] text-[#bbb] mt-1.5 block">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
