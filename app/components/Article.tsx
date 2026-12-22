import Link from "next/link";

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
      <p className="absolute top-[99px] left-12 t-banner-eyebrow">
        Start up
      </p>
      <p className="absolute top-[206px] left-12 t-banner-subtitle">
        스타트업 · 스몰브랜드를 위한 맞춤 디자인
      </p>
      <p className="absolute top-[266px] left-12 t-banner-body text-white/80">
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
              <span className="absolute bottom-3 left-3 t-mobile-kr-label-medium">
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* headline */}
      <h2 className="absolute top-[552px] left-12 t-banner-headline">
        <span className="block text-white/45">Your idea,</span>
        <span className="mt-[18px] block">
          Well made<span className="text-[#ff2988]">.</span>
        </span>
      </h2>

      {/* buttons */}
      <div className="absolute right-12 bottom-[48px] flex gap-2">
        <a
          href="#contact"
          className="flex h-10 items-center rounded-full bg-white px-[22px] t-banner-button-primary text-ink"
        >
          Start a Project →
        </a>
        <Link
          href="/project"
          className="flex h-10 items-center rounded-full border border-white/50 px-[22px] t-banner-button-secondary"
        >
          View Projects →
        </Link>
      </div>
    </section>
  );
}
