import Link from "next/link";
import MenuButton from "./MenuButton";

const SERVICES = [
  { no: "01", title: "Brand & Graphic", active: true },
  { no: "02", title: "Digital & Web", active: false },
  { no: "03", title: "Print & Visual", active: false },
];

type P = {
  no: string;
  title: string;
  tags: string[];
  desc: string[];
  total: string;
  gap: number; // space above the card title
};

const PROJECTS: P[] = [
  {
    no: "01",
    title: "Brand",
    tags: ["BRAND IDENTITY", "LOGO DESIGN", "PACKAGE"],
    desc: ["오래 기억될 브랜드를 만듭니다."],
    total: "01 / 04",
    gap: 196,
  },
  {
    no: "02",
    title: "Digital",
    tags: ["WEB DESIGN", "LANDING PAGE", "SNS CONTENT"],
    desc: ["화면에서 만나는 순간을 설계합니다."],
    total: "01 / 03",
    gap: 242,
  },
  {
    no: "03",
    title: "Print",
    tags: ["CATALOG", "EXHIBITION", "VIDEO"],
    desc: ["손에 닿는 인쇄물과 비주얼을", "완성도 있게 만듭니다."],
    total: "01 / 02",
    gap: 230,
  },
];

const GRID_X = [16, 197, 377];
const GRID_Y = [275, 561];

export default function HomeMobile() {
  return (
    <div className="md:hidden">
      {/* 01 Hero */}
      <section className="relative h-[825px] overflow-hidden bg-ink text-white">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 50%, rgba(120,40,133,0.22), transparent 75%), radial-gradient(ellipse 50% 50% at 50% 50%, rgba(120,40,85,0.22), transparent 75%)",
          }}
        />
        <div
          aria-hidden
          className="absolute -left-[47px] -top-[72px] h-[990px] w-[480px]"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,140,190,0.15), transparent 70%)",
          }}
        />
        {GRID_X.map((x) => (
          <div key={x} aria-hidden className="absolute top-0 h-full w-px bg-white/[0.14]" style={{ left: x }} />
        ))}
        {GRID_Y.map((y) => (
          <div key={y} aria-hidden className="absolute left-0 h-px w-full bg-white/[0.14]" style={{ top: y }} />
        ))}
        {GRID_X.flatMap((x) =>
          GRID_Y.map((y) => (
            <span key={`${x}-${y}`} aria-hidden>
              <i className="absolute block h-px w-[11px] bg-white/50" style={{ left: x - 5, top: y }} />
              <i className="absolute block h-[11px] w-px bg-white/50" style={{ left: x, top: y - 5 }} />
            </span>
          )),
        )}

        <span className="t-hm-wordmark absolute left-4 top-[18px]">KIMPECO</span>
        <div className="absolute right-4 top-[26px]">
          <MenuButton small />
        </div>

        <p className="t-hm-mono12 absolute left-4 top-24 w-[181px]">
          Customized &amp;
          <br />
          Creative Studio
        </p>
        <p className="t-hm-mono12 absolute left-[197px] top-24 w-[181px]">
          One studio.
          <br />
          Every design you need.
        </p>

        <h1 className="t-hm-hero absolute left-4 top-[292px]">
          {[
            ["Design,", false],
            ["customized", true],
            ["for the way", false],
            ["your brand", false],
            ["grows.", true],
          ].map(([t, pink]) => (
            <span key={t as string} className={`block h-[47px] ${pink ? "text-pink" : ""}`}>
              {t}
            </span>
          ))}
        </h1>

        <p className="t-hm-mono15 absolute left-4 top-[649px] w-[207px]">
          KIMPECO is a one-person
          <br />
          design studio crafting
          <br />
          brand, web and print
          <br />
          for your business.
        </p>
        <span className="t-hm-mono16 absolute left-4 top-[777px]">GMT+9 KR 00:00</span>
      </section>

      {/* 02 About */}
      <section id="about" className="bg-white px-5 pt-[100px] pb-[69px] text-ink">
        <div className="flex items-end justify-between">
          <h2 className="t-hm-h48">About</h2>
          <span className="t-hm-meta15 mb-px text-ink/60">(Who we are)</span>
        </div>
        <div className="mt-[14px] h-px w-full bg-ink/[0.14]" />
        <p className="t-hm-statement mt-5 w-[274px] whitespace-nowrap">
          A one-person studio
          <br />
          shaping ideas
          <br />
          and crafting design
          <br />
          that fits your <span className="text-pink">brand.</span>
        </p>
        <div className="t-hm-kr12 mt-[55px] flex h-[270px] items-center justify-center bg-ink/[0.07] text-ink/50">
          대표 / 작업 이미지
        </div>
        <p className="t-hm-kr19 mt-6 w-[268px]">
          KIMPECO는 창의적으로 일합니다.
          <br />
          필요한 것을 먼저 듣고
          <br />
          브랜드·웹·인쇄 디자인을 연결합니다.
        </p>
        <p className="t-hm-kr19 mt-[14px] w-[262px]">
          상담부터 결과물까지,
          <br />
          대표 디자이너 킴페코가 함께합니다.
        </p>
        <Link
          href="/#about"
          className="t-hm-meta15 mt-8 inline-flex h-[54px] items-center gap-2 rounded-full border-[1.5px] border-ink px-[13px]"
        >
          About KIMPECO
          <span className="t-hm-arrow15">→</span>
        </Link>
        <ul className="mt-[24px]">
          {SERVICES.map((s) => (
            <li
              key={s.no}
              className="flex h-[61px] items-start border-t border-ink/[0.14] pt-4 last:border-b"
            >
              <span className="t-hm-num12 mt-2 w-[29px] text-ink/50">{s.no}</span>
              <span className="t-hm-list20 flex-1">{s.title}</span>
              <span className={`t-hm-arrow18 mt-[2px] ${s.active ? "text-pink" : "text-ink/50"}`}>→</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 04 Project */}
      <section id="project" className="relative bg-white px-5 pt-[60px] pb-[81px] text-ink">
        <div className="flex items-end justify-between">
          <h2 className="t-hm-h48">Project</h2>
          <span className="t-hm-meta15 mb-px text-ink/60">(Selected work)</span>
        </div>
        <div className="mt-[14px] h-px w-full bg-ink/[0.14]" />

        {PROJECTS.map((p) => (
          <article key={p.no} className="relative" style={{ paddingTop: p.gap }}>
            <div aria-hidden className="absolute left-0 h-[252px] w-px bg-ink/[0.14]" style={{ top: p.gap - 22 }} />
            <div className="ml-[15px]">
              <div className="flex items-start">
                <span className="t-hm-pnum13 mt-[7px] w-[29px] text-ink/60">{p.no}</span>
                <h3 className="t-hm-ptitle">{p.title}</h3>
              </div>
              <ul className="mt-5 flex h-[76px] w-[338px] flex-wrap content-start gap-x-[7px] gap-y-[6px]">
                {p.tags.map((t) => (
                  <li key={t} className="t-hm-tag rounded-full border border-ink/25 px-[11px] py-[5px]">
                    {t}
                  </li>
                ))}
              </ul>
              <p className="t-hm-kr15 text-ink/80">
                {p.desc.map((l, i) => (
                  <span key={i} className="block">
                    {l}
                  </span>
                ))}
              </p>
              <Link
                href="/project"
                className="t-hm-btn14s mt-[18px] inline-flex h-10 items-center gap-[8px] rounded-full border border-ink px-6"
              >
                Explore
                <span className="t-hm-arrow14">→</span>
              </Link>
            </div>
            <div className="t-hm-kr12 ml-[15px] mt-0 flex h-[297px] w-[338px] items-center justify-center bg-ink/[0.07] text-ink/50">
              프로젝트 이미지
            </div>
            <div className="mt-[38px] flex items-center">
              <span className="t-hm-pname">PROJECT NAME</span>
              <span className="t-hm-pdesc ml-[56px] text-ink/70">프로젝트 설명 입력</span>
              <span className="t-hm-num12 ml-auto text-ink/60">{p.total}</span>
            </div>
          </article>
        ))}
      </section>

      {/* 05 Service Banner */}
      <section
        className="relative h-[825px] overflow-hidden text-white"
        style={{
          background: [
            "radial-gradient(ellipse 60% 70% at 92% 0%, rgba(255,140,190,0.55), transparent 70%)",
            "linear-gradient(180deg, #e875a8 0%, #e875a8 28%, #b8508c 62%, #782855 100%)",
          ].join(","),
        }}
      >
        <p className="t-hm-startup absolute left-5 top-[90px]">START UP</p>
        <p className="t-hm-kr22 absolute left-5 top-[149px] w-[286px]">스타트업 · 스몰브랜드 맞춤 디자인</p>
        <p className="t-hm-kr15 absolute left-5 top-[189px] w-[221px] text-white/80">
          필요한 것부터 차근차근 진단하고,
          <br />
          브랜드에 맞는 디자인을 함께 만듭니다.
        </p>

        <div className="absolute left-5 top-[236px] grid w-[353px] grid-cols-[119px_108px_110px] gap-x-2 gap-y-2">
          {[187, 187, 187, 156, 156, 156].map((h, i) => (
            <div key={i} className="relative rounded bg-white/[0.12]" style={{ height: h }}>
              <span className="t-hm-work absolute bottom-2 left-[9px]">작업명 0{i + 1}</span>
            </div>
          ))}
        </div>

        <h2 className="absolute left-5 top-[638px]">
          <span className="t-hm-big block text-white/45">Your idea,</span>
          <span className="t-hm-big block">
            Well made<span className="text-[#ff2988]">.</span>
          </span>
        </h2>

        <div className="absolute right-5 top-[767px] flex gap-2">
          <Link
            href="/contact"
            className="t-hm-btn14s flex h-[38px] items-center gap-3 rounded-full bg-white px-[37px] text-pink"
          >
            Start <span className="t-hm-arrow14">→</span>
          </Link>
          <Link
            href="/project"
            className="t-hm-btn14m flex h-[38px] items-center gap-2 rounded-full border border-white/50 px-[17px]"
          >
            Projects <span className="t-hm-arrow14">→</span>
          </Link>
        </div>
      </section>

      {/* 06 Closing */}
      <section className="flex h-[1534px] flex-col items-center bg-white pt-[660px] text-center text-ink">
        <h2 className="t-hm-closing">
          Projects across
          <br />
          Brand · Digital · Print
        </h2>
        <Link
          href="/project"
          className="t-hm-kr16s mt-[30px] inline-flex h-[54px] items-center gap-[10px] rounded-full border border-ink px-[35px]"
        >
          더 알아보기
          <span className="t-hm-arrow16">→</span>
        </Link>
      </section>
    </div>
  );
}
