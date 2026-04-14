import ScriptureDivider from "@/components/ScriptureDivider";
import Link from "next/link";
import { teamMembers } from "@/lib/data";

export const metadata = { title: "About — Salt and Light Relief Ministry" };

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600')] bg-cover bg-center opacity-15" />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Story</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">About <em className="text-gold italic">Salt &amp; Light</em></h1>
          <p className="text-lg opacity-90 leading-relaxed">
            &ldquo;You are the salt of the earth... You are the light of the world. A town built on a hill cannot be hidden.&rdquo;
          </p>
          <cite className="text-gold font-bold text-sm mt-2 block">&mdash; Matthew 5:13–16</cite>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-[90px] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Mission</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight mb-6">
              Walking Alongside Families in Their <em className="text-red italic">Time of Greatest Need</em>
            </h2>
            <p className="text-[15px] text-text mb-4 leading-relaxed">
              The Salt and Light Relief Ministry exists to walk alongside families in their times of greatest need. Whether facing the aftermath of disaster, struggling to keep the lights on, or choosing between groceries and rent, we respond with Christ-centered compassion that honors the dignity of every person we serve.
            </p>
            <p className="text-[15px] text-text mb-4 leading-relaxed">
              We don&rsquo;t just offer temporary fixes; we provide pathways to stability. Our approach is rooted in the belief that faith without action is incomplete — that the call of Matthew 5:13–16 demands we be both preserving salt and guiding light in a world that desperately needs both.
            </p>

            <div className="font-[family-name:var(--font-heading)] italic text-gold-dark text-[15px] py-4 px-5 bg-scripture-bg border-l-[3px] border-gold rounded-r-md mb-6 leading-relaxed">
              &ldquo;What good is it, my brothers and sisters, if someone claims to have faith but has no deeds? Can such faith save them? Faith by itself, if it is not accompanied by action, is dead.&rdquo;
              <cite className="not-italic font-bold text-[13px] block mt-2">&mdash; James 2:14, 17</cite>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <img src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800" alt="Mission work" className="w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[900px] mx-auto px-5 text-center">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Vision</span>
          <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight mb-6">
            A Caribbean Where No Family Faces <em className="text-red italic">Crisis Alone</em>
          </h2>
          <p className="text-[15px] text-text leading-relaxed mb-6">
            We envision communities across the Caribbean where families facing disaster, poverty, and crisis are met not with bureaucracy or indifference, but with the compassionate, immediate response of brothers and sisters in Christ. A region where churches, donors, and volunteers work together as the hands and feet of Jesus — preserving dignity, restoring hope, and shining light into the darkest moments of people&rsquo;s lives.
          </p>
        </div>
      </section>

      <ScriptureDivider
        text="For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do."
        reference="Ephesians 2:10"
        bgImage="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1600"
      />

      {/* Core Values */}
      <section className="py-[90px] bg-white">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">What Guides Us</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight">Our <em className="text-red italic">Core Values</em></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "fa-cross", title: "Christ-Centered Compassion", text: "Everything we do flows from the love of Christ. We serve not out of obligation, but out of the overflow of grace we've received." },
              { icon: "fa-book-bible", title: "Biblical Stewardship", text: "We are stewards of the resources entrusted to us. Every dollar is managed with the reverence and responsibility Scripture demands." },
              { icon: "fa-shield-alt", title: "Integrity & Transparency", text: "Our FIFO system ensures fair, first-come-first-served distribution. Every donation is tracked and verified — because trust is earned through accountability." },
              { icon: "fa-hand-holding-heart", title: "Full Restoration", text: "We don't just address symptoms — we pursue complete restoration. Housing, food, education, and spiritual encouragement, together." },
              { icon: "fa-people-arrows", title: "Dignity & Respect", text: "Every person we serve bears the image of God. We deliver relief with the same respect and honor we would want for our own families." },
              { icon: "fa-pray", title: "Accountability in Faith", text: "We answer to God first, then to our donors and the families we serve. Accountability isn't a policy — it's a conviction." },
            ].map((value) => (
              <div key={value.title} className="bg-warm-bg rounded-xl p-8 text-center hover:-translate-y-1 transition-transform">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-5">
                  <i className={`fas ${value.icon}`}></i>
                </div>
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-3">{value.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[90px] bg-light-bg">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our People</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight">Ministry <em className="text-red italic">Leadership</em></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-[180px] h-[180px] rounded-full mx-auto mb-4 border-4 border-gold bg-white flex items-center justify-center text-gold text-5xl">
                  <i className="fas fa-user"></i>
                </div>
                <h4 className="font-[family-name:var(--font-heading)] text-lg text-dark mb-1">{member.name}</h4>
                <div className="text-[13px] text-red font-semibold">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-[90px] bg-white">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="text-center mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Our Journey</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight">The Ministry&rsquo;s <em className="text-red italic">Story</em></h2>
          </div>
          <div className="relative border-l-[3px] border-gold ml-6">
            {[
              { year: "2018", title: "Ministry Founded", text: "Salt and Light Relief Ministry was established in Kingston, Jamaica, rooted in the call of Matthew 5:13–16." },
              { year: "2019", title: "First Relief Operations", text: "Launched our first disaster relief operations, serving families impacted by flooding in rural Jamaica." },
              { year: "2020", title: "Expanded to Bahamas", text: "Extended operations to the Bahamas, supporting communities still recovering from Hurricane Dorian's devastation." },
              { year: "2022", title: "FIFO System Launched", text: "Introduced our transparent First-In-First-Out donation system, ensuring every dollar is tracked and fairly distributed." },
              { year: "2024", title: "Hurricane Beryl Response", text: "Major disaster relief effort serving over 2,000 families across Jamaica and the Bahamas after Hurricane Beryl." },
              { year: "2026", title: "Growing in Faith", text: "Serving across 4 Caribbean nations with 85+ church partners, continuing to expand our reach through Christ-centered compassion." },
            ].map((event) => (
              <div key={event.year} className="relative pl-10 pb-10 last:pb-0">
                <div className="absolute -left-[14px] w-[25px] h-[25px] bg-gold rounded-full border-4 border-white" />
                <span className="inline-block bg-red text-white px-3 py-1 rounded-full text-xs font-bold mb-2">{event.year}</span>
                <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-2">{event.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{event.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-red to-red-dark text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1600')] bg-cover bg-center opacity-10" />
        <div className="max-w-[700px] mx-auto px-5 relative z-[1]">
          <h2 className="font-[family-name:var(--font-heading)] text-[38px] mb-4">Join Us in This <em className="italic text-gold">Mission</em></h2>
          <p className="text-lg mb-8 opacity-90">Your generosity, your prayers, and your time can transform families across the Caribbean.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/causes" className="inline-flex items-center gap-2 px-10 py-4 bg-gold text-white rounded-full font-bold text-base uppercase hover:bg-gold-dark transition-all">
              <i className="fas fa-heart"></i> Donate Now
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-transparent text-white border-2 border-white rounded-full font-bold text-base uppercase hover:bg-white hover:text-dark transition-all">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
