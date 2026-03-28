import SectionHeader from "./SectionHeader";

const problems = [
  {
    num: "1",
    title: (
      <>
        사진 <span className="text-rust font-mono text-[1.25em] tracking-tight">8,472</span>장. 기억나는 날, <span className="text-rust font-mono text-[1.25em] tracking-tight">0</span>일.
      </>
    ),
    body: "갤러리에 사진은 매달 200장씩 쌓이는데, 작년 여름 어디 갔는지 기억이 안 납니다.",
    highlight: '아이가 "아빠, 그때 어디 갔었어?" 물으면 말문이 막힙니다.',
  },
  {
    num: "2",
    title: (
      <>
        일기를 쓰려고 앱을 깔았습니다. <span className="text-rust font-mono text-[1.25em] tracking-tight">3</span>일 만에 삭제했습니다.
      </>
    ),
    body: "하루 10분도 없는 맞벌이 일상. 빈 화면 앞에서 첫 문장을 쓰는 것조차 에너지가 필요합니다.",
    highlight: (
      <>
        40대 맞벌이 부부의{" "}
        <span className="text-rust font-mono text-[1.1em]">59.2%</span>가 &ldquo;개인
        기록 시간이 없다&rdquo;고 답합니다.
      </>
    ),
  },
  {
    num: "3",
    title: (
      <>
        포토북을 만들고 싶었습니다. 사진 <span className="text-rust font-mono text-[1.25em] tracking-tight">300</span>장을 고르다 포기했습니다.
      </>
    ),
    body: "선별하고, 배치하고, 문구를 넣고, 주문까지.",
    highlight: (
      <>
        평균 <span className="text-rust font-mono text-[1.1em]">3</span>시간이 걸리는
        작업을 끝내본 적이 없습니다.
      </>
    ),
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-24 md:py-32 px-6 md:px-16 relative z-2 bg-gradient-to-b from-transparent via-[rgba(10,8,5,0.7)] to-bg-base border-t border-gold-400/5"
    >
      <div className="max-w-[1200px] mx-auto relative">
        <SectionHeader number="2." label="PROBLEM" title="이런 경험, 익숙하지 않으세요?" />

        {/* Grid wrapper with corner decorations */}
        <div className="relative p-4 md:p-10">
          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-10 h-10 border-l border-t border-gold-400/15 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-10 h-10 border-r border-b border-gold-400/15 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {problems.map((p) => (
              <div
                key={p.num}
                className="group bg-bg-surface/40 border border-gold-400/[0.08] p-8 md:p-10 relative backdrop-blur-[10px] flex flex-col overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-rust/20 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6),0_0_30px_rgba(200,106,83,0.05)] hover:bg-[rgba(22,18,16,0.7)]"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-rust/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                {/* Big number */}
                <span className="font-serif text-[6rem] md:text-[8rem] text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,0.08)] absolute -top-6 -right-4 leading-none font-light z-0 select-none transition-all duration-500 group-hover:[-webkit-text-stroke:1px_rgba(200,106,83,0.2)] group-hover:-translate-x-2.5 group-hover:translate-y-2.5 group-hover:scale-105">
                  {p.num}
                </span>

                {/* Card title */}
                <h3 className="font-serif text-lg md:text-xl font-normal text-gold-100 leading-relaxed mb-6 relative z-2 min-h-[4rem]">
                  {p.title}
                </h3>

                {/* Card body */}
                <div className="text-sm md:text-base text-text-muted leading-relaxed relative z-2 flex-grow font-light flex flex-col">
                  <p className="mb-4">{p.body}</p>
                  <div className="mt-auto pt-4 pl-4 border-l-2 border-rust/30 text-gold-100 text-sm md:text-base leading-relaxed transition-colors duration-400 group-hover:border-rust">
                    {p.highlight}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
