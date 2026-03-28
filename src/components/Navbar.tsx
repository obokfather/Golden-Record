"use client";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-6 md:px-16 md:py-8 relative z-10">
      {/* Logo */}
      <div className="flex items-center gap-3 font-serif text-lg md:text-xl font-semibold tracking-widest text-gold-200 uppercase">
        <div className="w-6 h-6 rounded-full border-2 border-gold-400 flex justify-center items-center shadow-[0_0_10px_rgba(212,175,55,0.3)]">
          <span className="w-2 h-2 bg-gold-200 rounded-full" />
        </div>
        Golden Record
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex gap-8">
        {[
          { href: "#problem", label: "Problem" },
          { href: "#services", label: "Service" },
          { href: "#testimonials", label: "Reviews" },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-text-muted text-xs tracking-widest uppercase hover:text-gold-200 transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
