"use client";

import Link from "next/link";
import { useState } from "react";
import { useMenu } from "../components/MenuProvider";

const TABS = ["All", "Brand & Graphic", "Digital & Web", "Print & Visual"];
const PILLS = ["전체", "브랜드 아이덴티티", "패키지·디자인", "굿즈 제작", "캐릭터"];

// [image height, two-line description]
const COLUMNS: [number, boolean][][] = [
  [[425, true], [296, false], [354, false]],
  [[398, false], [663, false], [423, false]],
  [[354, true], [796, false], [354, true]],
];

export default function ProjectView() {
  const { open, openMenu } = useMenu();
  const [tab, setTab] = useState(0);
  const [pill, setPill] = useState(0);
  const [dark, setDark] = useState(false);

  const bg = dark ? "bg-ink text-white" : "bg-white text-ink";
  const line = dark ? "border-white" : "border-ink";
  const imgBg = dark ? "bg-white/10" : "bg-[#ededed]";
  const on = dark ? "bg-white text-ink" : "bg-ink text-white";
  const tabOff = dark ? "bg-white/10 text-white" : "bg-[#ededed] text-ink";

  return (
    <div className={`relative ${bg}`}>
      {/* header */}
      <header className="flex h-[150px] items-start justify-between px-12 pt-7">
        <Link href="/" className="t-menu-wordmark">
          KIMPECO
        </Link>
        <button
          type="button"
          aria-label="메뉴 열기"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={openMenu}
          className="-mr-0 -mt-[10px] flex h-12 w-12 flex-col items-center justify-center gap-[7px]"
        >
          <span className={`block h-0.5 w-7 ${dark ? "bg-white" : "bg-ink"}`} />
          <span className={`block h-0.5 w-7 ${dark ? "bg-white" : "bg-ink"}`} />
        </button>
      </header>

      {/* title */}
      <section className="relative mt-[70px] h-[213px] px-12">
        <div className={`relative h-full border-b ${line}`}>
          <h1 className="t-project-desktop-title text-pink">Project</h1>
          <p className="t-project-desktop-intro absolute right-0 top-[97px] w-[218px]">
            스튜디오가 연결로 풀어 온
            <br />
            디자인 프로젝트들입니다.
          </p>
        </div>
      </section>

      {/* filters */}
      <section className="px-12 pt-[116px]">
        <div className="flex gap-2">
          {TABS.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(i)}
              className={`t-project-desktop-tab h-14 rounded-full px-8 ${
                i === tab ? on : tabOff
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="mt-[14px] flex gap-2">
          {PILLS.map((p, i) => (
            <button
              key={p}
              type="button"
              onClick={() => setPill(i)}
              className={`t-project-desktop-pill h-9 rounded-full border px-[15px] ${line} ${
                i === pill ? on : ""
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </section>

      {/* cards */}
      <section className="flex gap-5 px-12 pt-12 pb-[156px]">
        {COLUMNS.map((col, ci) => (
          <div key={ci} className="flex w-[531px] shrink-0 flex-col gap-[27.65px]">
            {col.map(([h, two], ri) => (
              <article key={ri}>
                <div
                  className={`t-project-desktop-pill flex w-full items-center justify-center rounded-2xl ${imgBg}`}
                  style={{ height: h }}
                >
                  프로젝트 이미지
                </div>
                <div className="flex flex-col gap-[6px] pt-[13px]">
                  <h3 className="t-project-desktop-card-title">프로젝트명</h3>
                  <p className="t-project-desktop-card-desc">
                    프로젝트 설명 입력 영역
                    {two && (
                      <>
                        <br />두 번째 줄 입력 영역
                      </>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>

      {/* floating controls */}
      <div className="pointer-events-none fixed inset-x-12 bottom-8 z-30 flex items-end justify-between">
        <div
          className={`pointer-events-auto flex gap-1 rounded-full border p-1 ${line} ${
            dark ? "bg-ink" : "bg-white"
          }`}
        >
          {["Dark", "Light"].map((m) => {
            const selected = (m === "Dark") === dark;
            return (
              <button
                key={m}
                type="button"
                onClick={() => setDark(m === "Dark")}
                className={`t-project-desktop-toggle rounded-full px-4 py-[6px] ${
                  selected ? on : dark ? "text-white" : "text-ink"
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
        <Link
          href="/#contact"
          className={`t-project-desktop-cta pointer-events-auto flex items-center gap-3 rounded-full border-[1.5px] px-8 py-[18px] ${line} ${
            dark ? "bg-ink text-white" : "bg-white text-ink"
          }`}
        >
          상담 신청 <span>→</span>
        </Link>
      </div>
    </div>
  );
}
