import { causes } from "@/lib/data";
import ScriptureDivider from "@/components/ScriptureDivider";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return causes.map((cause) => ({ slug: cause.slug }));
}

export default async function CauseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cause = causes.find((c) => c.slug === slug);
  if (!cause) notFound();

  const progress = Math.round((cause.raised / cause.goal) * 100);

  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${cause.image})` }} />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-red text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">{cause.category}</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">{cause.title}</h1>
        </div>
      </section>

      <section className="py-[90px] bg-white">
        <div className="max-w-[900px] mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-12">
            <div>
              <img src={cause.image} alt={cause.title} className="w-full h-[400px] object-cover rounded-xl mb-8" />
              <h2 className="font-[family-name:var(--font-heading)] text-[30px] text-dark mb-4">About This Cause</h2>
              <p className="text-[15px] text-text leading-relaxed mb-6">{cause.description}</p>

              <div className="font-[family-name:var(--font-heading)] italic text-gold-dark text-[16px] py-5 px-6 bg-scripture-bg border-l-[3px] border-gold rounded-r-md mb-6 leading-relaxed">
                &ldquo;{cause.scripture}&rdquo;
                <cite className="not-italic font-bold text-sm block mt-2">&mdash; {cause.scriptureRef}</cite>
              </div>

              {cause.secondScripture && (
                <div className="font-[family-name:var(--font-heading)] italic text-gold-dark text-[16px] py-5 px-6 bg-scripture-bg border-l-[3px] border-gold rounded-r-md mb-6 leading-relaxed">
                  &ldquo;{cause.secondScripture}&rdquo;
                  <cite className="not-italic font-bold text-sm block mt-2">&mdash; {cause.secondScriptureRef}</cite>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-warm-bg rounded-xl p-8 sticky top-28">
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-6">Support This Cause</h3>
                <div className="mb-6">
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-red">${cause.raised.toLocaleString()} raised</span>
                    <span className="text-text-light">${cause.goal.toLocaleString()} goal</span>
                  </div>
                  <div className="h-3 bg-[#ddd] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-gold to-red rounded-full" style={{ width: `${progress}%` }}></div>
                  </div>
                  <p className="text-xs text-text-light mt-2">{cause.donors} donors have contributed</p>
                </div>

                {[25, 50, 100, 250].map((amount) => (
                  <button key={amount} className="w-full py-3 mb-3 border-2 border-gold text-dark rounded-full font-bold text-sm hover:bg-gold hover:text-white transition-all">
                    Donate ${amount}
                  </button>
                ))}
                <button className="w-full py-3 bg-red text-white rounded-full font-bold text-sm uppercase hover:bg-red-dark transition-all mt-2">
                  Custom Amount
                </button>

                <p className="text-xs text-text-light mt-6 text-center italic">
                  &ldquo;God loves a cheerful giver.&rdquo; — 2 Corinthians 9:7
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScriptureDivider
        text="Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap."
        reference="Luke 6:38"
      />

      {/* Other Causes */}
      <section className="py-[60px] bg-warm-bg">
        <div className="max-w-[1200px] mx-auto px-5 text-center">
          <h3 className="font-[family-name:var(--font-heading)] text-2xl text-dark mb-8">Explore Other Causes</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {causes.filter((c) => c.slug !== slug).map((c) => (
              <Link key={c.slug} href={`/causes/${c.slug}`} className="px-6 py-3 bg-white rounded-full text-sm font-semibold text-dark border border-gold hover:bg-gold hover:text-white transition-all">
                {c.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
