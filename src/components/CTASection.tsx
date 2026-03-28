import SectionHeader from "./SectionHeader";

export default function CTASection() {
  return (
    <section
      id="cta"
      className="py-24 md:py-32 pb-32 md:pb-40 px-6 md:px-16 relative z-2 bg-gradient-to-b from-[rgba(15,13,11,1)] to-bg-base border-t border-gold-400/5 text-center"
    >
      <div className="max-w-[800px] mx-auto relative">
        <SectionHeader number="5." label="CTA" />

        <div className="flex flex-col items-center gap-8 md:gap-10 -mt-8">
          {/* Headline */}
          <h2 className="font-sans text-3xl md:text-4xl lg:text-[3.5rem] font-semibold text-text-main tracking-tight leading-tight">
            매일 찍는 사진, 이제 이야기가 됩니다.
          </h2>

          {/* Body */}
          <div className="font-sans text-base md:text-lg text-text-muted leading-relaxed font-light">
            <p>
              기본 월 30장까지{" "}
              <strong className="text-gold-300 font-medium">완전 무료</strong>.
              구독료 없이 사용한 만큼만.
            </p>
            <p>지금 시작하면, 오늘의 사진이 첫 번째 골든레코드가 됩니다.</p>
          </div>

          {/* CTA Button */}
          <a
            href="#"
            className="inline-flex items-center justify-center px-12 md:px-16 py-5 md:py-6 bg-gradient-to-br from-gold-400 to-gold-600 text-bg-base font-sans text-base md:text-lg font-semibold no-underline rounded-md shadow-[0_10px_30px_rgba(140,106,20,0.3)] border border-gold-300 mt-4 transition-all duration-400 hover:-translate-y-0.5 hover:shadow-[0_15px_40px_rgba(212,175,55,0.4),inset_0_0_15px_rgba(255,249,230,0.3)] hover:bg-gradient-to-br hover:from-gold-300 hover:to-gold-500"
          >
            무료로 첫 기록 시작하기
          </a>

          {/* Footer text */}
          <p className="font-sans text-sm text-text-muted/60 italic tracking-wide -mt-4">
            가입 30초 · 카드 등록 불필요 · 언제든 해지 가능
          </p>
        </div>
      </div>
    </section>
  );
}
