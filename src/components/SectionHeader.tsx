interface SectionHeaderProps {
  label: string;
  title: string;
  titleAccent?: string;
  description?: string;
  light?: boolean;
}

export default function SectionHeader({ label, title, titleAccent, description, light }: SectionHeaderProps) {
  return (
    <div className="text-center max-w-[600px] mx-auto mb-12 md:mb-16 px-4">
      <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[2px] mb-5 ${light ? "bg-[rgba(197,165,90,0.3)] text-gold" : "bg-gold text-white"}`}>
        {label}
      </span>
      <h2 className={`font-[family-name:var(--font-heading)] text-[24px] md:text-[36px] leading-tight mb-5 ${light ? "text-white" : "text-dark"}`}>
        {title} {titleAccent && <em className="text-red italic">{titleAccent}</em>}
      </h2>
      {description && (
        <p className={`text-sm md:text-[15px] leading-[1.8] ${light ? "text-[#bbb]" : "text-text-light"}`}>{description}</p>
      )}
    </div>
  );
}
