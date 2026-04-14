import { shopProducts } from "@/lib/data";
import ScriptureDivider from "@/components/ScriptureDivider";

export const metadata = { title: "Shop — Salt and Light Relief Ministry" };

export default function ShopPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Merchandise with Purpose</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">Ministry <em className="text-gold italic">Shop</em></h1>
          <p className="text-lg opacity-90">Every purchase supports our relief programs. Wear your faith. Share the light.</p>
        </div>
      </section>

      <ScriptureDivider
        text="Let your light shine before others, that they may see your good deeds and glorify your Father in heaven."
        reference="Matthew 5:16"
      />

      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shopProducts.map((product) => (
              <div key={product.slug} className="bg-white rounded-xl overflow-hidden shadow-[0_5px_25px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-transform">
                <div className="h-[250px] overflow-hidden bg-light-bg">
                  <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="inline-block bg-scripture-bg text-gold-dark px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[1px] mb-3">{product.category}</span>
                  <h3 className="font-[family-name:var(--font-heading)] text-lg text-dark mb-2">{product.title}</h3>
                  <p className="text-sm text-text-light leading-relaxed mb-4">{product.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#eee]">
                    <span className="font-[family-name:var(--font-heading)] text-2xl font-bold text-red">${product.price}</span>
                    <button className="bg-gold text-white px-6 py-2 rounded-full text-[13px] font-bold uppercase hover:bg-gold-dark transition-all">
                      Add to Cart
                    </button>
                  </div>
                  <p className="text-[11px] text-text-light mt-3 italic text-center">
                    100% of proceeds fund relief programs
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
