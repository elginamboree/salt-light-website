import { programs } from "@/lib/data";
import ScriptureDivider from "@/components/ScriptureDivider";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return programs.map((p) => ({ country: p.country }));
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ country: string }> }) {
  const { country } = await params;
  const program = programs.find((p) => p.country === country);
  if (!program) notFound();

  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${program.image})` }} />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Relief Program</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">{program.title}</h1>
          <p className="text-lg opacity-90">{program.description}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-br from-dark to-[#2a2a4a] py-[60px]">
        <div className="max-w-[800px] mx-auto px-5 grid grid-cols-3 gap-8 text-center text-white">
          <div>
            <div className="font-[family-name:var(--font-heading)] text-5xl font-bold">{program.stats.familiesServed.toLocaleString()}</div>
            <div className="text-sm uppercase tracking-[2px] text-[#bbb] mt-2">Families Served</div>
          </div>
          <div>
            <div className="font-[family-name:var(--font-heading)] text-5xl font-bold">{program.stats.churchPartners}</div>
            <div className="text-sm uppercase tracking-[2px] text-[#bbb] mt-2">Church Partners</div>
          </div>
          <div>
            <div className="font-[family-name:var(--font-heading)] text-5xl font-bold">{program.stats.communitiesReached}</div>
            <div className="text-sm uppercase tracking-[2px] text-[#bbb] mt-2">Communities Reached</div>
          </div>
        </div>
      </section>

      <ScriptureDivider text={program.scripture} reference={program.scriptureRef} />

      {/* How It Works */}
      <section className="py-[90px] bg-white">
        <div className="max-w-[900px] mx-auto px-5">
          <div className="text-center mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Process</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight">How Your <em className="text-red italic">Gift Reaches Families</em></h2>
            <p className="text-[15px] text-text-light mt-4">A transparent, faith-driven journey from your heart to a family in need.</p>
          </div>

          <div className="relative border-l-[3px] border-gold ml-6">
            {program.howItWorks.map((step, i) => (
              <div key={i} className="relative pl-10 pb-10 last:pb-0">
                <div className="absolute -left-[18px] w-[33px] h-[33px] bg-gold rounded-full border-4 border-white flex items-center justify-center text-white text-sm font-bold">
                  {i + 1}
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-2">{step.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red to-red-dark text-center text-white">
        <div className="max-w-[700px] mx-auto px-5">
          <h2 className="font-[family-name:var(--font-heading)] text-[38px] mb-4">Support the {program.title}</h2>
          <p className="text-lg mb-8 opacity-90">Your donation enters our transparent system and is matched with the next family waiting for help.</p>
          <Link href="/causes" className="inline-flex items-center gap-2 px-10 py-4 bg-gold text-white rounded-full font-bold text-base uppercase hover:bg-gold-dark transition-all">
            <i className="fas fa-heart"></i> Donate Now
          </Link>
        </div>
      </section>
    </>
  );
}
