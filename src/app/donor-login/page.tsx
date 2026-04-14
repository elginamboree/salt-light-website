import Link from "next/link";

export const metadata = { title: "Donor Dashboard — Salt and Light Relief Ministry" };

export default function DonorLoginPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Your Impact</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Donor <em className="text-gold italic">Dashboard</em></h1>
          <p className="text-lg opacity-90">Track your giving, see your impact, and stay connected with the families you&rsquo;ve helped.</p>
        </div>
      </section>

      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[500px] mx-auto px-5">
          <div className="bg-white rounded-xl p-10 shadow-[0_5px_25px_rgba(0,0,0,0.08)]">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4">
                <i className="fas fa-user"></i>
              </div>
              <h2 className="font-[family-name:var(--font-heading)] text-2xl text-dark">Welcome Back</h2>
              <p className="text-sm text-text-light mt-2">Sign in to access your giving history and impact reports.</p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Password</label>
                <input type="password" className="w-full px-4 py-3 rounded-lg border border-gray-200 text-sm outline-none focus:border-gold transition-colors" placeholder="Enter your password" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-text-light">
                  <input type="checkbox" className="accent-gold" /> Remember me
                </label>
                <a href="#" className="text-gold hover:text-gold-dark font-semibold">Forgot password?</a>
              </div>
              <button type="submit" className="w-full py-4 bg-red text-white rounded-full font-bold text-sm uppercase tracking-[1px] hover:bg-red-dark transition-all">
                Sign In
              </button>
            </form>

            <p className="text-center text-sm text-text-light mt-6">
              Don&rsquo;t have an account? <a href="#" className="text-gold font-semibold hover:text-gold-dark">Register as a donor</a>
            </p>
          </div>
        </div>
      </section>

      {/* Dashboard Preview (shown below login as a template) */}
      <section className="py-[90px] bg-white">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-14">
            <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Dashboard Preview</span>
            <h2 className="font-[family-name:var(--font-heading)] text-[36px] text-dark leading-tight">What You&rsquo;ll <em className="text-red italic">See Inside</em></h2>
            <p className="text-[15px] text-text-light mt-4">Once logged in, your dashboard gives you full visibility into your giving journey.</p>
          </div>

          {/* Mock Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: "fa-hand-holding-usd", label: "Total Given", value: "$2,450", color: "bg-gold" },
              { icon: "fa-home", label: "Families Helped", value: "12", color: "bg-red" },
              { icon: "fa-receipt", label: "Donations Made", value: "18", color: "bg-dark" },
              { icon: "fa-calendar-check", label: "Member Since", value: "Jan 2023", color: "bg-gold-dark" },
            ].map((card) => (
              <div key={card.label} className="bg-warm-bg rounded-xl p-6 text-center">
                <div className={`w-14 h-14 ${card.color} rounded-full flex items-center justify-center text-white text-xl mx-auto mb-4`}>
                  <i className={`fas ${card.icon}`}></i>
                </div>
                <div className="font-[family-name:var(--font-heading)] text-2xl font-bold text-dark">{card.value}</div>
                <div className="text-xs text-text-light uppercase tracking-wider mt-1">{card.label}</div>
              </div>
            ))}
          </div>

          {/* Recent Giving History Mock */}
          <div className="bg-warm-bg rounded-xl p-8">
            <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-6">Recent Giving History</h3>
            <div className="space-y-4">
              {[
                { date: "Mar 15, 2026", cause: "Food Security & Nutrition", amount: "$100", status: "Delivered" },
                { date: "Feb 28, 2026", cause: "Disaster Relief", amount: "$250", status: "Delivered" },
                { date: "Feb 10, 2026", cause: "School Supplies & Education", amount: "$50", status: "Delivered" },
                { date: "Jan 20, 2026", cause: "Housing Stability", amount: "$150", status: "In Progress" },
              ].map((donation, i) => (
                <div key={i} className="bg-white rounded-lg p-4 flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-white text-sm">
                      <i className="fas fa-heart"></i>
                    </div>
                    <div>
                      <div className="font-semibold text-dark text-sm">{donation.cause}</div>
                      <div className="text-xs text-text-light">{donation.date}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-[family-name:var(--font-heading)] font-bold text-dark">{donation.amount}</div>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${donation.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {donation.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <p className="font-[family-name:var(--font-heading)] italic text-gold-dark text-[15px]">
              &ldquo;Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.&rdquo; &mdash; 2 Corinthians 9:7
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-br from-red to-red-dark text-center text-white">
        <div className="max-w-[700px] mx-auto px-5">
          <h2 className="font-[family-name:var(--font-heading)] text-[30px] mb-4">Not a Donor Yet?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of faithful givers making a real difference in the Caribbean.</p>
          <Link href="/causes" className="inline-flex items-center gap-2 px-10 py-4 bg-gold text-white rounded-full font-bold text-base uppercase hover:bg-gold-dark transition-all">
            <i className="fas fa-heart"></i> Start Giving Today
          </Link>
        </div>
      </section>
    </>
  );
}
