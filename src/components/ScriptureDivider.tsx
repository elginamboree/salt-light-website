interface ScriptureDividerProps {
  text: string;
  reference: string;
  bgImage?: string;
}

export default function ScriptureDivider({ text, reference, bgImage }: ScriptureDividerProps) {
  return (
    <div className="bg-gradient-to-br from-dark to-[#2a2a4a] py-14 md:py-20 px-8 md:px-12 text-center relative overflow-hidden">
      {bgImage && (
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      )}
      <blockquote className="relative z-[1] font-[family-name:var(--font-heading)] text-lg md:text-[28px] italic text-white max-w-[800px] mx-auto leading-relaxed">
        &ldquo;{text}&rdquo;
        <cite className="block not-italic font-bold text-gold mt-3 md:mt-4 text-sm md:text-lg font-[family-name:var(--font-body)]">
          &mdash; {reference}
        </cite>
      </blockquote>
    </div>
  );
}
