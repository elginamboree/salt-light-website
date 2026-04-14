import ScriptureDivider from "@/components/ScriptureDivider";

export const metadata = { title: "Contact — Salt and Light Relief Ministry" };

export default function ContactPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Reach Out</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Contact <em className="text-gold italic">Us</em></h1>
          <p className="text-lg opacity-90 font-[family-name:var(--font-heading)] italic">
            &ldquo;Cast all your anxiety on him because he cares for you.&rdquo; &mdash; 1 Peter 5:7
          </p>
        </div>
      </section>

      <section className="py-[90px] bg-white">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="font-[family-name:var(--font-heading)] text-[30px] text-dark mb-6">Get in Touch</h2>
            <p className="text-[15px] text-text mb-8 leading-relaxed">
              Whether you&rsquo;re a donor, volunteer, church partner, or a family seeking help, we&rsquo;re here for you. Reach out and let us know how we can serve.
            </p>

            <div className="space-y-6">
              {[
                { icon: "fa-map-marker-alt", label: "Address", value: "Kingston, Jamaica\nCaribbean Region" },
                { icon: "fa-phone-alt", label: "Phone", value: "+1 (555) 234-5678" },
                { icon: "fa-envelope", label: "Email", value: "info@saltandlightrelief.org" },
                { icon: "fa-clock", label: "Office Hours", value: "Monday – Friday: 9AM – 5PM" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center text-white text-lg shrink-0">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-dark text-sm mb-1">{item.label}</h4>
                    <p className="text-sm text-text-light whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 font-[family-name:var(--font-heading)] italic text-gold-dark text-[15px] py-5 px-6 bg-scripture-bg border-l-[3px] border-gold rounded-r-md leading-relaxed">
              <p className="mb-3 font-bold not-italic text-dark text-sm">For Families Seeking Help:</p>
              &ldquo;Cast all your anxiety on him because he cares for you.&rdquo;
              <cite className="not-italic font-bold text-sm block mt-2">&mdash; 1 Peter 5:7</cite>
              <p className="mt-3 not-italic text-sm text-text">
                You are not alone. If your family is in crisis, please reach out. We respond to every request with compassion and confidentiality.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-warm-bg rounded-xl p-10">
            <h3 className="font-[family-name:var(--font-heading)] text-2xl text-dark mb-6">Send Us a Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="Your first name" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-dark mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="Your last name" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Phone Number</label>
                <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">I am a...</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors bg-white">
                  <option>Potential Donor</option>
                  <option>Volunteer</option>
                  <option>Church Partner</option>
                  <option>Family Seeking Help</option>
                  <option>Media / Press</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Message</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-red text-white rounded-full font-bold text-sm uppercase tracking-[1px] hover:bg-red-dark transition-all">
                <i className="fas fa-paper-plane mr-2"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      <ScriptureDivider
        text="The Lord is my shepherd, I lack nothing."
        reference="Psalm 23:1"
      />
    </>
  );
}
