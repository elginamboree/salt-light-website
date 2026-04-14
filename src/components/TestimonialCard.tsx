interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export default function TestimonialCard({ quote, name, role, initials }: TestimonialCardProps) {
  return (
    <div className="bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.1)] rounded-xl p-8 backdrop-blur-[10px]">
      <div className="text-gold text-sm mb-4">
        {[...Array(5)].map((_, i) => (
          <i key={i} className="fas fa-star"></i>
        ))}
      </div>
      <blockquote className="text-[15px] text-[#ddd] italic leading-relaxed mb-5">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3.5">
        <div className="w-[50px] h-[50px] rounded-full bg-gold flex items-center justify-center text-white font-bold text-lg">
          {initials}
        </div>
        <div>
          <div className="font-bold text-white text-[15px]">{name}</div>
          <div className="text-xs text-gold">{role}</div>
        </div>
      </div>
    </div>
  );
}
