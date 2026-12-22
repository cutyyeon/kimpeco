const SERVICES = [
  { no: "01", title: "Brand & Graphic", active: true },
  { no: "02", title: "Digital & Web", active: false },
  { no: "03", title: "Print & Visual", active: false },
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-white px-12 pt-[160px] pb-[191px] text-ink"
    >
      {/* title row */}
      <div className="flex items-end justify-between">
        <h2 className="t-home-inter-semi-bold-96-lh-96-ls-n2_88">About</h2>
        <span className="t-mobile-en-label-medium mb-[8px] text-ink/60">
          (Who we are)
        </span>
      </div>
      <div className="mt-[23px] h-px w-full bg-ink/[0.14]" />

      {/* statement */}
      <p className="t-home-eb-garamond-semibold-72-lh-83-ls-n0_72 mt-[69px] max-w-[973px]">
        A one-person studio shaping ideas
        <br />
        and crafting design that
        <br />
        fits your <span className="text-pink">brand.</span>
      </p>

      {/* body row */}
      <div className="mt-[95px] flex items-start">
        <div className="t-home-pretendard-regular-13-lh-20-ls-0 flex h-[453px] w-[603px] items-center justify-center rounded-xl bg-ink/[0.07] text-ink/50">
          대표 / 작업 이미지
        </div>

        <div className="t-home-pretendard-semibold-19-lh-32_3-ls-n0_19 ml-12 w-[540px]">
          <p>
            KIMPECO는 창의적인 시선으로 함께 일합니다.
            <br />
            필요한 것을 먼저 듣고
            <br />
            브랜드·웹·인쇄 디자인을 연결합니다.
          </p>
          <p className="mt-[14px]">
            상담부터 결과물까지,
            <br />
            대표 디자이너 킴페코가 함께합니다.
          </p>
          <a
            href="#contact"
            className="t-mobile-en-label-large mt-8 inline-flex h-[54px] items-center gap-[14px] rounded-full border-[1.5px] border-ink px-7"
          >
            About KIMPECO
            <span className="t-home-inter-regular-16-lh-22_4-ls-0">→</span>
          </a>
        </div>

        <ul className="ml-[57px] w-[384px]">
          {SERVICES.map((s) => (
            <li
              key={s.no}
              className="flex items-center border-t border-ink/[0.14] py-[15px] last:border-b"
            >
              <span className="t-home-inter-semi-bold-12-lh-17-ls-0 w-[30px] text-ink/50">
                {s.no}
              </span>
              <span className="t-mobile-en-list-item flex-1">{s.title}</span>
              <span
                className={`t-home-inter-regular-18-lh-25-ls-0 ${s.active ? "text-pink" : "text-ink/50"}`}
              >
                →
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
