const CARDS = Array.from({ length: 10 }, (_, i) => `Project ${String(i + 1).padStart(2, "0")}`);

export default function Article() {
  return (
    <section
      className="relative h-[903px] overflow-hidden text-white"
      style={{
        background: [
          "radial-gradient(ellipse 60% 70% at 92% 0%, rgba(255,140,190,0.55), transparent 70%)",
          "linear-gradient(180deg, #e875a8 0%, #e875a8 28%, #b8508c 62%, #782855 100%)",
        ].join(","),
      }}
    >
      <p className="absolute top-[99px] left-12 text-[84px] leading-[100.8px] font-bold tracking-[-1.68px] uppercase">
        Start up
      </p>
      <p className="absolute top-[206px] left-12 font-kr text-[21px] leading-[35.7px] font-semibold tracking-[-0.42px]">
        스타트업 · 스몰브랜드를 위한 맞춤 디자인
      </p>
      <p className="absolute top-[266px] left-12 font-kr text-[17px] leading-[28.9px] tracking-[-0.34px] text-white/80">
        필요한 것부터 차근차근 진단하고,
        <br />
        브랜드에 맞는 디자인을 함께 만듭니다.
      </p>

      {/* marquee */}
      <div className="absolute top-[347px] left-0 w-full overflow-hidden">
        <ul className="marquee flex w-max gap-5">
          {[...CARDS, ...CARDS].map((name, i) => (
            <li
              key={i}
              className="relative h-[169px] w-[278px] shrink-0 rounded bg-white/[0.12]"
            >
              <span className="absolute bottom-3 left-3 text-[13px] leading-[16.9px] font-semibold tracking-[-0.13px]">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* headline */}
      <h2 className="absolute top-[552px] left-12 text-[131.3px] leading-[120.82px] font-medium tracking-[-1.31px]">
        <span className="block text-white/45">Your idea,</span>
        <span className="mt-[18px] block">
          Well made<span className="text-[#ff2988]">.</span>
        </span>
      </h2>

      {/* buttons */}
      <div className="absolute right-12 bottom-[48px] flex gap-2">
        <a
          href="#contact"
          className="flex h-10 items-center rounded-full bg-white px-[22px] text-base leading-[22.4px] font-semibold tracking-[-0.32px] text-ink"
        >
          Start a Project →
        </a>
        <a
          href="#project"
          className="flex h-10 items-center rounded-full border border-white/50 px-[22px] text-base leading-[22.4px] font-medium tracking-[-0.32px]"
        >
          View Projects →
        </a>
      </div>
    </section>
  );
}
