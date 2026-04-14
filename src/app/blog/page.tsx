import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/lib/data";

export const metadata = { title: "Blog — Salt and Light Relief Ministry" };

export default function BlogPage() {
  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=1600')] bg-cover bg-center opacity-15" />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <span className="inline-block bg-gold text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-4">Latest Stories</span>
          <h1 className="font-[family-name:var(--font-heading)] text-5xl mb-6">The Relief <em className="text-gold italic">Blog</em></h1>
          <p className="text-lg opacity-90">Stories of impact, faith, and the families whose lives have been transformed by compassionate giving.</p>
        </div>
      </section>

      <section className="py-[90px] bg-warm-bg">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
