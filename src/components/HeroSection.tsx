"use client";

import Navbar from "./Navbar";
import CoreEngine from "./CoreEngine";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col relative">
      <Navbar />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] px-6 md:px-16 items-center relative z-2 gap-8">
        {/* Left: Content */}
        <div className="max-w-[600px] py-12 lg:py-0 lg:pr-8">
          {/* System Status Badge */}
          <div className="inline-flex items-center gap-2 font-mono text-xs text-gold-400 mb-8 px-4 py-2 border border-gold-400/15 bg-gold-900/30 rounded-full tracking-widest">
            <span className="w-1.5 h-1.5 bg-gold-300 rounded-full shadow-[0_0_8px_var(--color-gold-300)] animate-pulse-dot" />
            AI PROCESSING ENGINE ONLINE
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[4.5rem] leading-[1.1] font-light text-text-main mb-6 tracking-tight">
            사진만 올리세요.{" "}
            <span className="gold-gradient-text font-semibold block mt-2">
              AI가 오늘 하루의 이야기를 써 드립니다.
            </span>
          </h1>

          {/* Subtitle — from copy.md */}
          <p className="text-base md:text-lg text-text-muted leading-relaxed mb-10 max-w-[80%] font-light">
            매일 쌓이기만 하는 사진첩, 골든레코드가 당신의 일상으로 바꿔드립니다.
            사진 한 장이면 30초 만에 감성 일기가 완성됩니다. 글쓰기 노력, 제로.
          </p>

          {/* CTA */}
          <div className="relative inline-block">
            <a
              href="#cta"
              className="cta-btn relative inline-flex items-center justify-center px-10 py-5 bg-gradient-to-b from-[#1A150A] to-[#0D0A04] border border-gold-600 rounded-sm text-gold-100 text-base font-medium tracking-wider no-underline shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-gold-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.2),inset_0_0_15px_rgba(212,175,55,0.2)] hover:-translate-y-0.5 hover:text-white"
            >
              <span className="relative z-2">지금 무료로 시작하기</span>
            </a>
            <span className="block mt-3 font-mono text-[0.65rem] text-gold-800 uppercase tracking-[0.15em]">
              NO CREDIT CARD REQUIRED // V.2.0.4
            </span>
          </div>
        </div>

        {/* Right: Visual */}
        <div className="hidden lg:flex w-full h-[500px] xl:h-[600px] relative justify-center items-center">
          <CoreEngine />
        </div>
      </main>

      {/* Decorative line */}
      <div className="absolute bottom-16 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-800 to-transparent opacity-30" />
    </section>
  );
}
