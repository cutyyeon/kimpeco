const SERVICES = [
  { no: "01", title: "Brand & Graphic", active: true },
  { no: "02", title: "Digital & Web", active: false },
  { no: "03", title: "Print & Visual", active: false },
];

export default function About() {
  return (
    <section id="about" className="bg-white px-12 pt-[160px] pb-[191px] text-ink">
      {/* title row */}
      <div className="flex items-end justify-between">
        <h2 className="text-[96px] leading-[96px] font-semibold tracking-[-2.88px]">
          About
        </h2>
        <span className="mb-[8px] text-[15px] leading-[21px] font-semibold text-ink/60">
          (Who we are)
        </span>
      </div>
      <div className="mt-[23px] h-px w-full bg-ink/[0.14]" />

      {/* statement */}
      <p className="mt-[69px] max-w-[973px] font-garamond text-[72px] leading-[83px] font-semibold tracking-[-0.72px]">
        A one-person studio shaping ideas
        <br />
        and crafting design that
        <br />
        fits your <span className="text-pink">brand.</span>
      </p>

      {/* body row */}
      <div className="mt-[95px] flex items-start">
        <div className="flex h-[453px] w-[603px] items-center justify-center rounded-xl bg-ink/[0.07] font-kr text-[13px] leading-5 text-ink/50">
          대표 / 작업 이미지
        </div>

        <div className="ml-12 w-[540px] font-kr text-[19px] leading-[32.3px] font-semibold tracking-[-0.19px]">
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
            className="mt-8 inline-flex h-[54px] items-center gap-[14px] rounded-full border-[1.5px] border-ink px-7 font-inter text-base font-semibold tracking-normal"
          >
            About KIMPECO
            <span className="font-normal">→</span>
          </a>
        </div>

        <ul className="ml-[57px] w-[384px]">
          {SERVICES.map((s) => (
            <li
              key={s.no}
              className="flex items-center border-t border-ink/[0.14] py-[15px] last:border-b"
            >
              <span className="w-[30px] text-xs leading-[17px] font-semibold text-ink/50">
                {s.no}
              </span>
              <span className="flex-1 text-xl leading-7 font-semibold">
                {s.title}
              </span>
              <span
                className={`text-lg leading-[25px] ${s.active ? "text-pink" : "text-ink/50"}`}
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
