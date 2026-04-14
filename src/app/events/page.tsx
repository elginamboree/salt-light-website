import EventCard from "@/components/EventCard";
import ScriptureDivider from "@/components/ScriptureDivider";
import { events } from "@/lib/data";

export const metadata = { title: "Events — Salt and Light Relief Ministry" };

export default function EventsPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1600')] bg-cover bg-center opacity-15" />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Get Involved</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Upcoming <em className="text-gold italic">Events</em></h1>
          <p className="text-lg opacity-90 font-[family-name:var(--font-heading)] italic">
            &ldquo;And let us consider how we may spur one another on toward love and good deeds, not giving up meeting together.&rdquo; &mdash; Hebrews 10:24–25
          </p>
        </div>
      </section>

      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div key={event.slug} id={event.slug}>
                <EventCard {...event} />
                <div className="bg-white rounded-b-xl p-6 -mt-3 shadow-[0_5px_25px_rgba(0,0,0,0.06)]">
                  <p className="text-sm text-text-light leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ScriptureDivider
        text="For where two or three gather in my name, there am I with them."
        reference="Matthew 18:20"
      />

      {/* Volunteer CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-[700px] mx-auto px-5">
          <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark mb-4">Want to <em className="text-red italic">Volunteer?</em></h2>
          <p className="text-[15px] text-text-light mb-6">
            &ldquo;For we are God&rsquo;s handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do.&rdquo; &mdash; Ephesians 2:10
          </p>
          <p className="text-[15px] text-text mb-8">
            Whether you can give your time, your skills, or your prayers, there&rsquo;s a place for you in this ministry.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-gold text-white rounded-full font-bold text-base uppercase hover:bg-gold-dark transition-all">
            <i className="fas fa-hands-helping"></i> Contact Us to Volunteer
          </a>
        </div>
      </section>
    </>
  );
}
