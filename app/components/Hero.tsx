const GRID_X = ["3.3%", "34.5%", "65.6%", "96.8%"];
const GRID_Y = [301, 614];

export default function Hero() {
  return (
    <section className="relative h-[903px] overflow-hidden bg-ink text-white">
      {/* background glow */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 60% 75% at 62% 45%, rgba(120,40,85,0.22), transparent 75%)",
            "radial-gradient(ellipse 55% 60% at 34% 58%, rgba(170,62,120,0.24), transparent 70%)",
            "radial-gradient(ellipse 50% 70% at 76% 30%, rgba(232,117,168,0.18), transparent 70%)",
          ].join(","),
        }}
      />
      <div
        aria-hidden
        className="absolute left-[31.6%] top-[41.6%] h-[309px] w-[542px] mix-blend-hard-light"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(232,117,168,0.2), transparent 75%)",
        }}
      />

      {/* grid lines */}
      {GRID_X.map((left) => (
        <div
          key={left}
          aria-hidden
          className="absolute top-0 h-full w-px bg-white/[0.14]"
          style={{ left }}
        />
      ))}
      {GRID_Y.map((top) => (
        <div
          key={top}
          aria-hidden
          className="absolute left-0 h-px w-full bg-white/[0.14]"
          style={{ top }}
        />
      ))}
      {GRID_X.flatMap((left) =>
        GRID_Y.map((top) => (
          <span key={`${left}-${top}`} aria-hidden>
            <i
              className="absolute block h-px w-[11px] bg-white/50"
              style={{ left: `calc(${left} - 5px)`, top }}
            />
            <i
              className="absolute block h-[11px] w-px bg-white/50"
              style={{ left, top: top - 5 }}
            />
          </span>
        )),
      )}

      {/* header */}
      <header className="absolute left-12 right-12 top-7 flex items-start justify-between">
        <span className="text-[26px] leading-8 font-semibold tracking-[-0.5px]">
          KIMPECO
        </span>
        <button
          type="button"
          aria-label="메뉴 열기"
          className="mt-[10px] flex w-10 flex-col gap-2"
        >
          <span className="block h-0.5 w-10 bg-white" />
          <span className="block h-0.5 w-10 bg-white" />
        </button>
      </header>

      {/* intro */}
      <div className="absolute top-[105px] left-[4.46%] font-mono text-base leading-6">
        Customized &amp;
        <br />
        Creative Studio
      </div>
      <div className="absolute top-[105px] left-[34.9%] font-mono text-base leading-6">
        One studio.
        <br />
        Every design you need.
      </div>
      <div className="absolute top-[105px] left-[66%] font-mono text-base leading-6">
        KIMPECO is a one-person design studio
        <br />
        crafting brand, web and print for
        <br />
        businesses big and small. We design
        <br />
        what your brand really needs.
      </div>

      {/* headline */}
      <h1 className="absolute top-[220px] left-[130px] font-garamond text-[123.1px] leading-[108px] font-medium tracking-[-2.46px]">
        <span className="block">Design,</span>
        <span className="block text-pink">customized</span>
        <span className="block">for the way</span>
        <span className="block">your brand</span>
        <span className="block text-pink">grows.</span>
      </h1>

      {/* status row */}
      <div className="absolute right-[61px] bottom-[58px] left-[77px] flex items-center justify-between font-mono text-base leading-6">
        <span>GMT+9 KR 00:00</span>
        <span className="tracking-[4%]">0000 X 0000 Y</span>
        <span>Scroll ↓</span>
      </div>
    </section>
  );
}
