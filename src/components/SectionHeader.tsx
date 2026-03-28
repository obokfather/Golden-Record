interface SectionHeaderProps {
  number: string;
  label: string;
  title?: string;
}

export default function SectionHeader({ number, label, title }: SectionHeaderProps) {
  return (
    <div className="mb-16 md:mb-24 flex flex-col items-center text-center">
      <div className="flex items-center gap-6 mb-6">
        <span className="font-serif text-3xl text-gold-600 leading-none">{number}</span>
        <div className="w-10 h-px bg-gold-600 opacity-50" />
        <span className="font-mono text-sm md:text-base text-gold-400 tracking-[0.4em] uppercase">
          {label}
        </span>
      </div>
      {title && (
        <h2 className="font-serif text-2xl md:text-4xl lg:text-[3.2rem] font-light text-text-main tracking-tight [text-shadow:0_4px_20px_rgba(0,0,0,0.5)]">
          {title}
        </h2>
      )}
    </div>
  );
}
