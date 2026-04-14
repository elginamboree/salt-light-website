import HeroSlider from "@/components/HeroSlider";
import AnimatedStats from "@/components/AnimatedStats";
import SectionHeader from "@/components/SectionHeader";
import CauseCard from "@/components/CauseCard";
import EventCard from "@/components/EventCard";
import ScriptureDivider from "@/components/ScriptureDivider";
import TestimonialCard from "@/components/TestimonialCard";
import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { causes, events, testimonials, blogPosts, processSteps } from "@/lib/data";

export default function Home() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Animated Stats */}
      <AnimatedStats />

      {/* ============ ABOUT / MISSION ============ */}
      <section className="py-20 md:py-32 bg-white border-t-4 border-gold">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative rounded-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800"
              alt="Ministry Work"
              className="w-full h-[300px] md:h-[420px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(26,26,46,0.9)] to-transparent p-5 md:p-6 pt-10 text-white font-[family-name:var(--font-heading)] italic text-sm md:text-[15px] leading-relaxed">
              &ldquo;What good is it, my brothers and sisters, if someone claims to have faith but has no deeds?&rdquo;
              <cite className="block not-italic font-bold text-gold mt-2 text-[13px]">&mdash; James 2:14</cite>
            </div>
          </div>
          <div>
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-5">Our Mission</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[26px] md:text-[36px] text-dark leading-tight mb-6">
              Salt That <em className="text-red italic">Preserves Hope,</em><br />Light That Guides <em className="text-red italic">the Way</em>
            </h2>
            <p className="text-sm md:text-[15px] text-text mb-5 leading-[1.8]">
              The Salt and Light Foundation exists to walk alongside families in their times of greatest need. Whether facing the aftermath of disaster, struggling to keep the lights on, or choosing between groceries and rent, we respond with Christ-centered compassion that honors the dignity of every person we serve.
            </p>
            <p className="text-sm md:text-[15px] text-text mb-8 leading-[1.8]">
              Rooted in the call of Matthew 5:13–16, we believe that faith without action is incomplete. We don&rsquo;t just offer temporary fixes; we provide pathways to stability.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                { icon: "fa-cross", label: "Christ-Centered Compassion" },
                { icon: "fa-book-bible", label: "Biblical Stewardship" },
                { icon: "fa-shield-alt", label: "Integrity & Transparency" },
                { icon: "fa-hand-holding-heart", label: "Full Restoration" },
                { icon: "fa-people-arrows", label: "Dignity & Respect" },
                { icon: "fa-pray", label: "Accountability in Faith" },
              ].map((v) => (
                <div key={v.label} className="flex items-center gap-3 text-sm font-semibold text-dark">
                  <div className="w-8 h-8 bg-[rgba(197,165,90,0.12)] rounded-full flex items-center justify-center text-gold text-base shrink-0">
                    <i className={`fas ${v.icon}`}></i>
                  </div>
                  {v.label}
                </div>
              ))}
            </div>
            <Link href="/about" className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-white rounded-full font-bold text-sm uppercase tracking-[0.5px] hover:bg-gold-dark hover:-translate-y-0.5 transition-all">
              Read Our Full Story
            </Link>
          </div>
        </div>
      </section>

      {/* ============ SCRIPTURE DIVIDER ============ */}
      <ScriptureDivider
        text="Is not this the kind of fasting I have chosen: to loose the chains of injustice and untie the cords of the yoke, to set the oppressed free and break every yoke?"
        reference="Isaiah 58:6"
        bgImage="https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1600"
      />

      {/* ============ CAUSES ============ */}
      <section className="py-20 md:py-32 bg-warm-bg">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12">
          <SectionHeader label="Make an Impact" title="Our" titleAccent="Active Causes" description="Every contribution counts. Help us meet essential needs and provide immediate support to families in crisis." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
            {causes.slice(0, 3).map((cause) => (
              <CauseCard key={cause.slug} {...cause} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/causes" className="inline-flex items-center gap-2 px-7 py-3 bg-transparent text-dark border-2 border-gold rounded-full font-bold text-sm uppercase tracking-[0.5px] hover:bg-gold hover:text-white transition-all">
              View All Causes
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PROCESS / HOW IT WORKS ============ */}
      <section className="py-20 md:py-32 bg-white border-t-4 border-gold">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12">
          <SectionHeader label="How It Works" title="Your Journey of" titleAccent="Faithful Giving" description="From your heart to a family in need — every step is transparent, accountable, and rooted in faith." />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 relative mt-4">
            <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-gold via-red to-gold z-0" />
            {processSteps.map((step, i) => (
              <div key={i} className="text-center relative z-[1] group bg-warm-bg md:bg-transparent rounded-xl p-5 md:p-2">
                <div className="w-16 h-16 md:w-[88px] md:h-[88px] rounded-full bg-white border-[3px] border-gold flex items-center justify-center mx-auto mb-4 md:mb-5 text-2xl md:text-[32px] text-gold group-hover:bg-gold group-hover:text-white group-hover:scale-110 transition-all shadow-sm">
                  <i className={`fas fa-${step.icon}`}></i>
                </div>
                <h4 className="font-[family-name:var(--font-heading)] text-[14px] md:text-[17px] text-dark mb-2">{step.title}</h4>
                <p className="text-xs md:text-[13px] text-text-light leading-relaxed">{step.description}</p>
                <span className="font-[family-name:var(--font-heading)] italic text-[11px] text-gold-dark mt-3 block">{step.verse}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SCRIPTURE DIVIDER 2 ============ */}
      <ScriptureDivider
        text="Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
        reference="2 Corinthians 9:7"
      />

      {/* ============ EVENTS ============ */}
      <section className="py-20 md:py-32 bg-warm-bg">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12">
          <div className="text-center max-w-[600px] mx-auto mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-5">Get Involved</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[26px] md:text-[36px] text-dark leading-tight mb-5">Upcoming <em className="text-red italic">Events</em></h2>
            <p className="text-sm md:text-[15px] text-text-light font-[family-name:var(--font-heading)] italic leading-relaxed">
              &ldquo;Let us consider how we may spur one another on toward love and good deeds.&rdquo; &mdash; Hebrews 10:24
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <EventCard key={event.slug} {...event} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-dark to-[#2a2a4a] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1600')] bg-cover bg-center opacity-[0.08]" />
        <div className="max-w-[1100px] mx-auto px-8 md:px-12 relative z-[1]">
          <div className="text-center max-w-[600px] mx-auto mb-14">
            <span className="inline-block bg-[rgba(197,165,90,0.3)] text-gold px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-5">Impact Stories</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[26px] md:text-[36px] text-white leading-tight mb-5">Trusted by <em className="text-red italic">Thousands</em></h2>
            <p className="text-sm md:text-[15px] text-[#bbb] font-[family-name:var(--font-heading)] italic leading-relaxed">
              &ldquo;Come and hear, all you who fear God; let me tell you what he has done for me.&rdquo; &mdash; Psalm 66:16
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <TestimonialCard key={i} {...t} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ BLOG ============ */}
      <section className="py-20 md:py-32 bg-white border-t-4 border-gold">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12">
          <SectionHeader label="Latest Stories" title="From the" titleAccent="Relief Blog" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/blog" className="inline-flex items-center gap-2 px-7 py-3 bg-transparent text-dark border-2 border-gold rounded-full font-bold text-sm uppercase tracking-[0.5px] hover:bg-gold hover:text-white transition-all">
              View All Blog Posts
            </Link>
          </div>
        </div>
      </section>

      {/* ============ NEWSLETTER ============ */}
      <section className="py-14 md:py-20 bg-gold relative overflow-hidden">
        <div className="max-w-[1100px] mx-auto px-8 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10">
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl md:text-[30px] text-dark mb-2">Stay Connected in Faith</h3>
            <p className="text-white text-sm md:text-[15px]">Receive updates, prayer requests, and impact stories straight to your inbox.</p>
          </div>
          <div className="flex w-full md:flex-1 max-w-[500px]">
            <input type="email" placeholder="Enter your email address" className="flex-1 px-5 md:px-6 py-3 md:py-4 border-none rounded-l-full text-sm outline-none min-w-0" />
            <button className="px-5 md:px-8 py-3 md:py-4 bg-dark text-white border-none rounded-r-full font-bold text-xs md:text-sm uppercase tracking-[1px] cursor-pointer hover:bg-red transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ============ CTA BANNER ============ */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-red to-red-dark text-center text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1600')] bg-cover bg-center opacity-10" />
        <div className="max-w-[700px] mx-auto px-8 md:px-12 relative z-[1]">
          <h2 className="font-[family-name:var(--font-heading)] text-[26px] md:text-[40px] mb-5 leading-tight">Ready to Make a <em className="italic text-gold">Verified Impact?</em></h2>
          <p className="text-base md:text-lg mb-10 opacity-90 leading-relaxed">Start your sponsorship journey today. Every donation is tracked, verified, and delivered to those who need it most.</p>
          <div className="flex justify-center gap-4 md:gap-8 mb-10 flex-wrap">
            {["Verified Recipients", "Fair Queue System", "100% Transparency"].map((badge) => (
              <span key={badge} className="flex items-center gap-2 text-xs md:text-sm font-semibold">
                <i className="fas fa-check-circle text-gold"></i> {badge}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/causes" className="inline-flex items-center justify-center gap-2 px-8 md:px-10 py-3 md:py-4 bg-gold text-white rounded-full font-bold text-sm md:text-base uppercase tracking-[0.5px] hover:bg-gold-dark hover:-translate-y-0.5 transition-all">
              <i className="fas fa-heart"></i> Start Giving Today
            </Link>
            <Link href="/about" className="inline-flex items-center justify-center gap-2 px-8 md:px-10 py-3 md:py-4 bg-transparent text-white border-2 border-white rounded-full font-bold text-sm md:text-base uppercase tracking-[0.5px] hover:bg-white hover:text-dark transition-all">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
