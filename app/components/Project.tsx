import Link from "next/link";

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
      className="relative bg-white px-12 pt-[100px] pb-[112px] text-ink"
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
        <h2 className="t-home-inter-semi-bold-96-lh-96-ls-n2_88">Project</h2>
        <span className="t-mobile-en-label-medium mb-px text-ink/60">
          (Selected work)
        </span>
      </div>
      <div className="mt-[23px] h-px w-full bg-ink/[0.14]" />

      {PROJECTS.map((p) => (
        <article key={p.no} style={{ paddingTop: p.pt }}>
          <div className="ml-[33px] flex gap-[61px]">
            <div className="h-[586px] w-[600px] pt-[166px]">
              <div className="h-[312px]">
                <div className="flex items-start gap-4">
                  <span className="t-mobile-en-list-number mt-2 text-ink/60">
                    {p.no}
                  </span>
                  <h3 className="t-home-inter-semi-bold-107_1-lh-112_5-ls-n3_75">
                    {p.title}
                  </h3>
                </div>
                <ul className="flex gap-[6px] pb-6">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="t-home-inter-semi-bold-11_5-lh-16_1-ls-0_69 rounded-full border border-ink/25 px-[11px] py-[6px]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="t-home-pretendard-regular-22-lh-37_4-ls-n0_44 pb-7 text-ink/80">
                  {p.desc}
                </p>
                <Link
                  href="/project"
                  className="t-home-inter-semi-bold-14-lh-19_6-ls-0 mt-9 inline-flex h-11 items-center gap-[10px] rounded-full border border-ink px-[23px]"
                >
                  Explore
                  <span className="t-home-inter-regular-14-lh-19_6-ls-0">
                    →
                  </span>
                </Link>
              </div>
            </div>

            <div className="t-home-pretendard-regular-13-lh-20-ls-0 flex h-[586px] w-[938px] items-center justify-center rounded-2xl bg-ink/[0.07] text-ink/50">
              프로젝트 이미지
            </div>
          </div>

          {/* progress */}
          <div className="ml-[694px] flex gap-[6px] pt-5">
            {Array.from({ length: p.bars }).map((_, i) => (
              <span
                key={i}
                className={`block h-0.5 w-[230px] ${i === 0 ? "bg-pink" : "bg-ink/[0.14]"}`}
              />
            ))}
          </div>

          {/* caption */}
          <div className="ml-[695px] flex w-[930px] items-center pt-4">
            <span className="t-home-inter-bold-14-lh-19_6-ls-0_28">
              PROJECT NAME
            </span>
            <span className="t-home-pretendard-semibold-14-lh-19_6-ls-n0_28 ml-3 text-ink/70">
              프로젝트 설명 입력 영역
            </span>
            <span className="t-home-inter-semi-bold-11_5-lh-16_1-ls-0 ml-auto text-ink/60">
              01 / {String(p.bars).padStart(2, "0")}
            </span>
          </div>
        </article>
      ))}
    </section>
  );
}
