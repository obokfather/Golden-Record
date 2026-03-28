"use client";

const dustParticles = [
  { top: "20%", left: "30%", delay: "0s", size: 2 },
  { top: "60%", left: "20%", delay: "2s", size: 2 },
  { top: "40%", left: "70%", delay: "4s", size: 3 },
  { top: "80%", left: "60%", delay: "1s", size: 2 },
  { top: "30%", left: "50%", delay: "5s", size: 2 },
  { top: "70%", left: "40%", delay: "3s", size: 1 },
];

const photos = [
  {
    src: "https://images.pexels.com/photos/175773/pexels-photo-175773.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Coffee cup",
    className: "animate-flow-in",
    style: { animationDelay: "0s" },
  },
  {
    src: "https://images.pexels.com/photos/1659437/pexels-photo-1659437.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "City street",
    className: "animate-flow-in",
    style: { animationDelay: "2.6s", marginTop: "-60px" },
  },
  {
    src: "https://images.pexels.com/photos/103123/pexels-photo-103123.jpeg?auto=compress&cs=tinysrgb&w=400",
    alt: "Dog",
    className: "animate-flow-in",
    style: { animationDelay: "5.2s", marginTop: "80px" },
  },
];

const stories = [
  {
    date: "RECORDED: 2023.10.24 14:02",
    text: "오후의 햇살이 창가를 비추던 시간, 작은 카페에서의 고요한 휴식. 따뜻한 커피 한 잔이 주는 위로.",
    style: { animationDelay: "4s" },
    lines: 2,
  },
  {
    date: "RECORDED: 2023.10.24 18:45",
    text: "복잡한 도심의 네온사인 아래, 바쁘게 걷는 사람들 속에서 문득 올려다본 저녁 하늘의 붉은 노을.",
    style: { animationDelay: "6.6s", marginTop: "60px" },
    lines: 3,
  },
  {
    date: "RECORDED: 2023.10.24 21:10",
    text: "하루의 끝, 변함없이 꼬리를 흔들며 반겨주는 작은 생명. 이 소박한 온기가 주는 완벽한 행복.",
    style: { animationDelay: "9.2s", marginTop: "-40px" },
    lines: 2,
  },
];

export default function CoreEngine() {
  return (
    <div className="w-full h-full relative flex justify-center items-center" style={{ perspective: "1200px" }}>
      {/* Core Engine */}
      <div
        className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] lg:w-[480px] lg:h-[480px] rounded-full z-5"
        style={{ transformStyle: "preserve-3d", transform: "rotateY(-15deg) rotateX(5deg)" }}
      >
        {/* Halo */}
        <div className="absolute -inset-[20%] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15)_0%,transparent_60%)] blur-[40px] animate-pulse-halo" />

        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full core-ring-gradient shadow-[inset_0_0_20px_rgba(0,0,0,0.8),0_0_40px_rgba(212,175,55,0.2),0_20px_50px_rgba(0,0,0,0.9)] p-3 animate-rotate-slow">
          <div className="w-full h-full rounded-full bg-bg-base shadow-[inset_0_0_40px_rgba(0,0,0,1)] relative flex justify-center items-center overflow-hidden">
            {/* Pattern */}
            <div className="absolute inset-5 rounded-full border border-gold-400/10 core-pattern" />

            {/* Micro text top */}
            <span className="absolute top-0.5 font-mono text-[8px] text-gold-600 tracking-[2px] uppercase">
              SYSTEM IDENT 4992-G
            </span>

            {/* Void */}
            <div className="w-[70%] h-[70%] rounded-full bg-[radial-gradient(circle,#000_0%,#050402_70%,var(--color-gold-900)_100%)] shadow-[inset_0_0_50px_rgba(0,0,0,1),0_0_20px_rgba(212,175,55,0.2)] relative z-2 flex justify-center items-center border border-gold-400/30">
              <div className="w-0.5 h-[120%] bg-gold-200 shadow-[0_0_20px_var(--color-gold-100),0_0_40px_var(--color-gold-300)] opacity-80 rotate-[15deg]" />
            </div>

            {/* Micro text bottom */}
            <span className="absolute bottom-0.5 font-mono text-[8px] text-gold-600 tracking-[2px] uppercase">
              NEURAL TRANSMUTATION
            </span>
          </div>
        </div>
      </div>

      {/* Flow System */}
      <div className="absolute w-full h-full pointer-events-none z-4 hidden lg:block" style={{ transformStyle: "preserve-3d" }}>
        {/* Photos flowing in */}
        {photos.map((photo, i) => (
          <div
            key={`photo-${i}`}
            className={`absolute w-[180px] h-[240px] bg-white p-2 pb-[30px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] top-1/2 left-1/2 opacity-0 grayscale-[80%] sepia-[20%] ${photo.className}`}
            style={{ ...photo.style }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
          </div>
        ))}

        {/* Stories flowing out */}
        {stories.map((story, i) => (
          <div
            key={`story-${i}`}
            className="absolute w-[220px] h-[280px] bg-black/80 backdrop-blur-[10px] border border-gold-400/30 border-t-2 border-t-gold-400 p-6 top-1/2 left-1/2 opacity-0 shadow-[0_20px_40px_rgba(0,0,0,0.8),inset_0_0_20px_rgba(212,175,55,0.05)] flex flex-col gap-3 animate-flow-out"
            style={story.style}
          >
            <div className="font-mono text-[0.65rem] text-gold-500 border-b border-gold-400/20 pb-2">
              {story.date}
            </div>
            <div className="flex flex-col gap-2">
              {Array.from({ length: story.lines }).map((_, j) => (
                <div
                  key={j}
                  className="h-1 bg-gradient-to-r from-gold-600 to-transparent rounded-sm opacity-50"
                  style={{ width: j === 0 ? "100%" : j === 1 ? "85%" : "90%" }}
                />
              ))}
            </div>
            <p className="font-serif text-sm text-gold-100 leading-relaxed mt-2.5 [text-shadow:0_0_10px_rgba(212,175,55,0.3)]">
              {story.text}
            </p>
          </div>
        ))}
      </div>

      {/* Dust particles */}
      {dustParticles.map((p, i) => (
        <div
          key={`dust-${i}`}
          className="absolute rounded-full bg-gold-200 opacity-0 shadow-[0_0_4px_var(--color-gold-100)] animate-float-dust"
          style={{
            top: p.top,
            left: p.left,
            animationDelay: p.delay,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        />
      ))}
    </div>
  );
}
