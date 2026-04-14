import Link from "next/link";

interface CauseCardProps {
  slug: string;
  title: string;
  category: string;
  description: string;
  scripture: string;
  scriptureRef: string;
  raised: number;
  goal: number;
  donors: number;
  image: string;
}

export default function CauseCard({ slug, title, category, description, scripture, scriptureRef, raised, goal, donors, image }: CauseCardProps) {
  const progress = Math.round((raised / goal) * 100);

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_5px_25px_rgba(0,0,0,0.08)] border border-[rgba(0,0,0,0.06)] hover:-translate-y-1.5 hover:shadow-[0_15px_40px_rgba(0,0,0,0.12)] transition-all">
      <div className="relative h-[220px] overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <span className="absolute top-4 left-4 bg-red text-white px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[1px]">
          {category}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-[family-name:var(--font-heading)] text-xl text-dark mb-2.5">{title}</h3>
        <p className="text-sm text-text-light mb-4 leading-relaxed">{description}</p>
        <div className="font-[family-name:var(--font-heading)] italic text-[13px] text-gold-dark py-2.5 px-3.5 bg-scripture-bg border-l-[3px] border-gold rounded-r-md mb-4 leading-relaxed">
          &ldquo;{scripture}&rdquo;
          <cite className="not-italic font-bold text-[11px] block mt-1">&mdash; {scriptureRef}</cite>
        </div>
        <div className="mb-2.5">
          <div className="flex justify-between text-[13px] font-semibold mb-1.5">
            <span className="text-red">Raised: ${raised.toLocaleString()}</span>
            <span className="text-text-light">Goal: ${goal.toLocaleString()}</span>
          </div>
          <div className="h-2 bg-[#eee] rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-gold to-red rounded-full transition-all duration-[1.5s]" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
        <div className="flex justify-between items-center pt-3.5 border-t border-[#eee]">
          <Link href={`/causes/${slug}`} className="bg-red text-white px-6 py-2 rounded-full text-[13px] font-bold uppercase tracking-[0.5px] hover:bg-red-dark hover:-translate-y-px transition-all">
            Donate Now
          </Link>
          <span className="text-xs text-text-light"><i className="fas fa-users text-gold mr-1"></i> {donors} donors</span>
        </div>
      </div>
    </div>
  );
}
