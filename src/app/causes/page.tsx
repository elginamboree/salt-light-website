import CauseCard from "@/components/CauseCard";
import ScriptureDivider from "@/components/ScriptureDivider";
import { causes } from "@/lib/data";

export const metadata = { title: "Causes — Salt and Light Relief Ministry" };

export default function CausesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600')] bg-cover bg-center opacity-15" />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Make a Difference</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Our <em className="text-gold italic">Active Causes</em></h1>
          <p className="text-lg opacity-90">Every contribution, no matter the size, helps meet essential needs and restore hope to families across the Caribbean.</p>
        </div>
      </section>

      <ScriptureDivider
        text="Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
        reference="2 Corinthians 9:7"
      />

      {/* All Causes */}
      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {causes.map((cause) => (
              <CauseCard key={cause.slug} {...cause} />
            ))}
          </div>
        </div>
      </section>

      {/* Giving CTA */}
      <section className="py-20 bg-gradient-to-br from-red to-red-dark text-center text-white relative overflow-hidden">
        <div className="max-w-[700px] mx-auto px-5 relative z-[1]">
          <h2 className="font-[family-name:var(--font-heading)] text-[38px] mb-4">Every Gift <em className="italic text-gold">Matters</em></h2>
          <p className="text-lg mb-6 opacity-90">
            &ldquo;Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.&rdquo; &mdash; Luke 6:38
          </p>
        </div>
      </section>
    </>
  );
}
