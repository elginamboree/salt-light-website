import { blogPosts } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <section className="relative py-32 bg-gradient-to-br from-dark to-[#2a2a4a] text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${post.image})` }} />
        <div className="max-w-[800px] mx-auto px-5 relative z-[1]">
          <div className="text-sm text-gold mb-4">
            <i className="fas fa-calendar mr-1"></i> {post.date} &nbsp;&bull;&nbsp; <i className="fas fa-clock mr-1"></i> {post.readTime}
          </div>
          <h1 className="font-[family-name:var(--font-heading)] text-4xl md:text-5xl mb-6">{post.title}</h1>
        </div>
      </section>

      <section className="py-[60px] bg-white">
        <div className="max-w-[750px] mx-auto px-5">
          <img src={post.image} alt={post.title} className="w-full h-[400px] object-cover rounded-xl mb-10" />
          <article className="prose prose-lg max-w-none">
            {post.content.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith('"') || paragraph.startsWith('\u201C')) {
                return (
                  <blockquote key={i} className="font-[family-name:var(--font-heading)] italic text-gold-dark text-lg py-4 px-6 bg-scripture-bg border-l-[3px] border-gold rounded-r-md my-8 leading-relaxed">
                    {paragraph}
                  </blockquote>
                );
              }
              return <p key={i} className="text-[15px] text-text leading-relaxed mb-6">{paragraph}</p>;
            })}
          </article>

          <div className="border-t border-gray-200 mt-12 pt-8 text-center">
            <Link href="/blog" className="inline-flex items-center gap-2 px-7 py-3 bg-gold text-white rounded-full font-bold text-sm uppercase hover:bg-gold-dark transition-all">
              <i className="fas fa-arrow-left"></i> Back to Blog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
