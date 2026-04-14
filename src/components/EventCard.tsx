import Link from "next/link";

interface EventCardProps {
  slug: string;
  title: string;
  day: string;
  month: string;
  time: string;
  location: string;
  image: string;
}

export default function EventCard({ slug, title, day, month, time, location, image }: EventCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_5px_25px_rgba(0,0,0,0.08)] border border-[rgba(0,0,0,0.06)] hover:-translate-y-1 transition-transform">
      <div className="h-[200px] relative overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 bg-red text-white px-3.5 py-2.5 rounded-lg text-center leading-tight">
          <span className="text-2xl font-bold block">{day}</span>
          <span className="text-[11px] uppercase tracking-[1px]">{month}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-[family-name:var(--font-heading)] text-[19px] text-dark mb-2.5">{title}</h3>
        <div className="flex flex-col gap-1.5 text-[13px] text-text-light mb-3.5">
          <span><i className="fas fa-clock text-gold mr-1.5 w-4"></i> {time}</span>
          <span><i className="fas fa-map-marker-alt text-gold mr-1.5 w-4"></i> {location}</span>
        </div>
        <Link
          href={`/events#${slug}`}
          className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-dark border-2 border-gold rounded-full uppercase tracking-[0.5px] hover:bg-gold hover:text-white transition-all"
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}
