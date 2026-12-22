const PROJECTS = [
  {
    no: "01",
    title: "Brand",
    tags: ["BRAND IDENTITY", "LOGO DESIGN", "PACKAGE"],
    desc: "브랜드의 첫인상을 또렷하게, 오래 남도록 설계합니다.",
    pt: 217,
    bars: 4,
  },
  {
    no: "02",
    title: "Digital",
    tags: ["WEB DESIGN", "LANDING PAGE", "SNS CONTENT"],
    desc: "화면에서 만나는 순간을 또렷하게 설계합니다.",
    pt: 259,
    bars: 3,
  },
  {
    no: "03",
    title: "Print",
    tags: ["CATALOG", "EXHIBITION", "VIDEO"],
    desc: "손에 닿는 인쇄물과 비주얼을 완성합니다.",
    pt: 259,
    bars: 2,
  },
];

export default function Project() {
  return (
    <section
      id="project"
      className="relative bg-white px-12 pt-[100px] pb-[100px] text-ink"
    >
      {/* side lines */}
      {[398, 1301, 2204].map((top) => (
        <div
          key={top}
          aria-hidden
          className="absolute left-12 h-[722px] w-px bg-ink/[0.14]"
          style={{ top }}
        />
      ))}

      <div className="flex items-end justify-between">
        <h2 className="text-[96px] leading-[96px] font-semibold tracking-[-2.88px]">
          Project
        </h2>
        <span className="mb-px text-[15px] leading-[21px] font-semibold text-ink/60">
          (Selected work)
        </span>
      </div>
      <div className="mt-[23px] h-px w-full bg-ink/[0.14]" />

      {PROJECTS.map((p) => (
        <article key={p.no} style={{ paddingTop: p.pt }}>
          <div className="ml-[33px] flex gap-[61px]">
            <div className="flex h-[586px] w-[600px] flex-col justify-end pb-0">
              <div className="h-[312px]">
                <div className="flex items-start gap-4">
                  <span className="mt-2 text-[13px] leading-[18px] font-semibold text-ink/60">
                    {p.no}
                  </span>
                  <h3 className="text-[107.1px] leading-[112.5px] font-semibold tracking-[-3.75px]">
                    {p.title}
                  </h3>
                </div>
                <ul className="mt-0 flex gap-[6px] pb-6">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-ink/25 px-[11px] py-[6px] text-[11.5px] leading-[16.1px] font-semibold tracking-[0.69px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="pb-7 font-kr text-[22px] leading-[37.4px] tracking-[-0.44px] text-ink/80">
                  {p.desc}
                </p>
                <a
                  href="#contact"
                  className="mt-9 inline-flex h-11 items-center gap-[10px] rounded-full border border-ink px-[23px] text-sm leading-[19.6px] font-semibold"
                >
                  Explore
                  <span className="font-normal">→</span>
                </a>
              </div>
            </div>

            <div className="flex h-[586px] w-[938px] items-center justify-center rounded-2xl bg-ink/[0.07] font-kr text-[13px] leading-5 text-ink/50">
              프로젝트 이미지
            </div>
          </div>

          {/* progress */}
          <div className="ml-[727px] flex gap-[6px] pt-5">
            {Array.from({ length: p.bars }).map((_, i) => (
              <span
                key={i}
                className={`block h-0.5 w-[230px] ${i === 0 ? "bg-pink" : "bg-ink/[0.14]"}`}
              />
            ))}
          </div>

          {/* caption */}
          <div className="ml-[727px] flex w-[930px] items-center pt-4">
            <span className="text-sm leading-[19.6px] font-bold tracking-[0.28px]">
              PROJECT NAME
            </span>
            <span className="ml-3 font-kr text-sm leading-[19.6px] font-semibold tracking-[-0.28px] text-ink/70">
              프로젝트 설명 입력 영역
            </span>
            <span className="ml-auto text-[11.5px] leading-[16.1px] font-semibold text-ink/60">
              01 / {String(p.bars).padStart(2, "0")}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
