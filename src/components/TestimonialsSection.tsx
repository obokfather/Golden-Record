import SectionHeader from "./SectionHeader";

const testimonials = [
  {
    quote:
      "퇴근하고 아이 재울 때 찍은 사진 한 장 올렸을 뿐인데, AI가 써준 문장을 보고 울컥했어요. '오늘도 작은 손이 내 손을 꼭 잡았다.' 제가 쓸 수 없었던 문장이었어요. 6개월째 하루도 안 빠지고 기록하고 있습니다.",
    name: "이준혁",
    meta: "(42세, IT기업 팀장 / 두 아이 아빠)",
  },
  {
    quote:
      "결혼기념일에 남편이 골든레코드로 만든 1년치 포토북을 선물했어요. 사진마다 AI가 붙여준 멘트가 있는데, 우리 일상이 이렇게 특별했나 싶었어요. 평소에 '기록 같은 건 귀찮다'던 사람이 매일 사진을 올리고 있어요.",
    name: "박서연",
    meta: "(39세, 금융사 대리 / 맞벌이 워킹맘)",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 px-6 md:px-16 relative z-2 bg-gradient-to-b from-[rgba(12,10,8,0.8)] to-[rgba(15,13,11,1)] border-t border-gold-400/5"
    >
      <div className="max-w-[1200px] mx-auto relative">
        <SectionHeader number="4." label="TESTIMONIALS" title="기억이 작품이 된 순간들" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group bg-[rgba(24,22,20,0.4)] border border-gold-400/[0.08] p-10 md:p-[4.5rem_4rem] relative rounded-[4px] backdrop-blur-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.3)] flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:bg-[rgba(28,25,22,0.6)] hover:border-gold-400/25 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5),0_0_30px_rgba(212,175,55,0.05)]"
            >
              {/* Quote mark */}
              <span className="absolute top-8 md:top-10 left-8 md:left-10 font-serif text-7xl text-gold-400/[0.08] leading-none pointer-events-none select-none transition-colors duration-500 group-hover:text-gold-400/15">
                &ldquo;
              </span>

              {/* Quote text */}
              <p className="font-serif italic text-base md:text-lg text-gold-100 leading-[1.85] font-light mb-10 md:mb-14 relative z-2 tracking-tight">
                {t.quote}
              </p>

              {/* Author */}
              <div className="font-sans text-text-muted relative z-2 border-t border-dashed border-gold-400/15 pt-5 flex items-center gap-2 font-light transition-colors duration-500 group-hover:border-gold-400/40">
                —{" "}
                <span className="font-semibold text-gold-400 text-base">{t.name}</span>
                <span className="text-sm opacity-80 tracking-tight">{t.meta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
