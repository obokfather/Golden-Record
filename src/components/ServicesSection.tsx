import SectionHeader from "./SectionHeader";

function IconDiary() {
  return (
    <div className="flex flex-col gap-1.5 w-[45px] group-hover:[&_span]:bg-gold-400">
      <span className="h-0.5 bg-gold-600 rounded-sm w-full transition-colors duration-400" />
      <span className="h-0.5 bg-gold-600 rounded-sm w-[80%] transition-colors duration-400" />
      <span className="h-0.5 bg-gold-600 rounded-sm w-[90%] transition-colors duration-400" />
      <span className="h-0.5 bg-rust rounded-sm w-[50%] opacity-80 transition-all duration-400 group-hover:opacity-100 group-hover:!bg-rust" />
    </div>
  );
}

function IconArchive() {
  return (
    <div className="relative w-10 h-10 border border-gold-600 rounded-[4px] grid grid-cols-2 grid-rows-2 gap-[3px] p-[3px] transition-colors duration-400 group-hover:border-gold-400">
      <span className="bg-gold-600 rounded-sm transition-colors duration-400 group-hover:bg-gold-400" />
      <span className="bg-gold-400/10 rounded-sm transition-colors duration-400 group-hover:bg-gold-400/20" />
      <span className="bg-gold-400/10 rounded-sm transition-colors duration-400 group-hover:bg-gold-400/20" />
      <span className="bg-gold-400/10 rounded-sm transition-colors duration-400 group-hover:bg-gold-400/20" />
    </div>
  );
}

function IconBook() {
  return (
    <div className="relative w-9 h-[46px] border border-gold-600 rounded-[2px_6px_6px_2px] border-l-[4px] transition-all duration-400 group-hover:border-gold-400">
      <div className="absolute inset-1 border border-dashed border-gold-400/30 transition-colors duration-400 group-hover:border-gold-400/60" />
    </div>
  );
}

const services = [
  {
    icon: <IconDiary />,
    title: "AI 자동 일기 생성",
    subtitle: "— 30초면 끝",
    desc: "사진을 올리면 AI가 장소, 분위기, 감정을 읽고 4가지 문체(일기체 / 감성카드 / SNS캡션 / 간단메모)로 멘트를 생성합니다.",
    stat: (
      <>
        &gt; 베타 테스트 결과, 생성된 멘트를 수정 없이 그대로 저장하는 비율{" "}
        <span className="text-rust font-normal text-[1.05rem] tracking-normal [text-shadow:0_0_10px_rgba(200,106,83,0.2)]">
          50% 이상
        </span>{" "}
        목표
      </>
    ),
  },
  {
    icon: <IconArchive />,
    title: "스마트 아카이브",
    subtitle: "— '제주 여행' 한마디면 검색 끝",
    desc: "날짜별 타임라인, 자연어 키워드 검색, '1년 전 오늘' 푸시 알림까지.",
    stat: (
      <>
        &gt; 사진 검색 시간{" "}
        <span className="text-rust font-normal text-[1.05rem] tracking-normal [text-shadow:0_0_10px_rgba(200,106,83,0.2)]">
          수 분 → 수 초
        </span>
        로 단축. 잊힌 추억이 매일 찾아옵니다.
      </>
    ),
  },
  {
    icon: <IconBook />,
    title: "AI 포토북 자동 제안",
    subtitle: "— 3시간 작업이 5분으로",
    desc: "사진이 30장 이상 쌓이면 AI가 자동으로 챕터를 구성하고 포토북 초안을 제안합니다.",
    stat: (
      <>
        &gt; 사진 선별 · 편집 · 주문까지{" "}
        <span className="text-rust font-normal text-[1.05rem] tracking-normal [text-shadow:0_0_10px_rgba(200,106,83,0.2)]">
          기존 대비 97% 시간 절감
        </span>
      </>
    ),
  },
];

function CornerBrackets() {
  return (
    <>
      <div className="absolute w-[15px] h-[15px] border-solid border-gold-400/30 corner-tl transition-all duration-400 group-hover:border-gold-400 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
      <div className="absolute w-[15px] h-[15px] border-solid border-gold-400/30 corner-tr transition-all duration-400 group-hover:border-gold-400 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
      <div className="absolute w-[15px] h-[15px] border-solid border-gold-400/30 corner-bl transition-all duration-400 group-hover:border-gold-400 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
      <div className="absolute w-[15px] h-[15px] border-solid border-gold-400/30 corner-br transition-all duration-400 group-hover:border-gold-400 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.2)]" />
    </>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 md:py-32 px-6 md:px-16 relative z-2 bg-gradient-to-b from-bg-base to-[rgba(12,10,8,0.8)] border-t border-gold-400/5"
    >
      <div className="max-w-[1200px] mx-auto relative">
        <SectionHeader number="3." label="SERVICES" title="골든레코드는 이렇게 해결합니다" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {services.map((s, i) => (
            <div
              key={i}
              className="group bg-bg-surface/50 border border-transparent p-8 md:p-10 relative flex flex-col shadow-[0_10px_30px_rgba(0,0,0,0.4)] backdrop-blur-[5px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2.5 hover:bg-[rgba(22,18,15,0.7)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.7),0_0_40px_rgba(212,175,55,0.05)]"
            >
              <CornerBrackets />

              {/* Icon */}
              <div className="h-[60px] mb-8 flex items-center">{s.icon}</div>

              {/* Title */}
              <h3 className="font-serif text-xl md:text-[1.4rem] text-gold-100 leading-relaxed mb-5 font-normal">
                {s.title}
                <span className="text-base text-gold-400 font-sans font-light block mt-2 opacity-90">
                  {s.subtitle}
                </span>
              </h3>

              {/* Description */}
              <p className="text-sm md:text-base text-text-muted leading-relaxed mb-8 flex-grow font-light">
                {s.desc}
              </p>

              {/* Stat box */}
              <div className="font-mono text-sm text-gold-500 leading-relaxed pt-5 border-t border-dashed border-gold-400/15 mt-auto transition-colors duration-400 tracking-tight group-hover:border-gold-400/30">
                {s.stat}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
