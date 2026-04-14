import Link from "next/link";

interface BlogCardProps {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
}

export default function BlogCard({ slug, title, date, readTime, excerpt, image }: BlogCardProps) {
  return (
    <div className="rounded-xl overflow-hidden shadow-[0_5px_25px_rgba(0,0,0,0.06)] border border-[rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform bg-white">
      <div className="h-[200px] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-6">
        <div className="text-xs text-text-light mb-2.5">
          <i className="fas fa-calendar text-gold mr-1"></i> {date} &nbsp;&bull;&nbsp; <i className="fas fa-clock text-gold mr-1"></i> {readTime}
        </div>
        <h3 className="font-[family-name:var(--font-heading)] text-lg text-dark mb-2.5 leading-tight">
          <Link href={`/blog/${slug}`} className="hover:text-red transition-colors">{title}</Link>
        </h3>
        <p className="text-sm text-text-light leading-relaxed">{excerpt}</p>
      </div>
    </div>
  );
}
