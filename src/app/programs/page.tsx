import Link from "next/link";
import ScriptureDivider from "@/components/ScriptureDivider";
import { programs } from "@/lib/data";

export const metadata = { title: "Relief Programs — Salt and Light Relief Ministry" };

export default function ProgramsPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1600')] bg-cover bg-center opacity-15" />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Work</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Relief <em className="text-gold italic">Programs</em></h1>
          <p className="text-lg opacity-90">Serving communities across the Caribbean with transparency, compassion, and faith-driven action.</p>
        </div>
      </section>

      <ScriptureDivider
        text="Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me."
        reference="Matthew 25:40"
      />

      <section className="py-[90px] bg-white">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {programs.map((program) => (
              <Link key={program.country} href={`/programs/${program.country}`} className="group">
                <div className="bg-warm-bg rounded-xl overflow-hidden hover:-translate-y-1 transition-transform shadow-[0_5px_25px_rgba(0,0,0,0.08)]">
                  <div className="h-[300px] overflow-hidden">
                    <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-8">
                    <h3 className="font-[family-name:var(--font-heading)] text-2xl text-dark mb-3">{program.title}</h3>
                    <p className="text-sm text-text-light leading-relaxed mb-4">{program.description}</p>
                    <div className="font-[family-name:var(--font-heading)] italic text-gold-dark text-sm mb-4">
                      &ldquo;{program.scripture}&rdquo; — {program.scriptureRef}
                    </div>
                    <div className="flex gap-6 text-center">
                      <div>
                        <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-dark">{program.stats.familiesServed.toLocaleString()}</div>
                        <div className="text-xs text-text-light uppercase tracking-wider">Families Served</div>
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-dark">{program.stats.churchPartners}</div>
                        <div className="text-xs text-text-light uppercase tracking-wider">Church Partners</div>
                      </div>
                      <div>
                        <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-dark">{program.stats.communitiesReached}</div>
                        <div className="text-xs text-text-light uppercase tracking-wider">Communities</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
