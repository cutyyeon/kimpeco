"use client";

import Link from "next/link";
import { useState } from "react";
import { useMenu } from "../components/MenuProvider";

const SERVICES = ["Brand & Graphic", "Digital & Web", "Print & Visual", "기타"];
const SOURCES = ["인스타그램", "검색", "지인 소개", "기타"];

const INFO = [
  { label: "Email", value: "yeon0820@nate.com" },
  { label: "Tel", value: "010-8804-8659" },
  { label: "Address", value: "경기도 의왕시 포일동" },
  { label: "Channel", value: "김페코 컴퍼니 YouTube ↗" },
];

const line = "border-b border-ink";
const inputCls = `t-contact-desktop-input h-[52px] w-full bg-transparent text-ink outline-none placeholder:text-ink/40 ${line}`;

function Label({ children, required }: { children: string; required?: boolean }) {
  return (
    <span className="t-contact-desktop-field-label block h-[19px]">
      {children}
      {required && <span className="text-pink"> *</span>}
    </span>
  );
}

function Choices({
  items,
  selected,
  toggle,
}: {
  items: string[];
  selected: string[];
  toggle: (v: string) => void;
}) {
  return (
    <div className="mt-[13px] flex gap-2 max-md:mt-3 max-md:flex-wrap">
      {items.map((c) => (
        <button
          key={c}
          type="button"
          onClick={() => toggle(c)}
          className={`t-contact-desktop-choice h-[42px] rounded-full border border-ink px-[18px] ${
            selected.includes(c) ? "bg-ink text-white" : ""
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}

export default function ContactView() {
  const { open, openMenu } = useMenu();
  const [services, setServices] = useState<string[]>([]);
  const [source, setSource] = useState<string[]>([]);

  return (
    <div className="bg-white text-ink">
      <header className="flex h-[150px] items-start justify-between px-12 pt-7 max-md:h-[140px] max-md:px-5 max-md:pt-[18px]">
        <Link href="/" className="t-menu-wordmark">
          KIMPECO
        </Link>
        <button
          type="button"
          aria-label="메뉴 열기"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={openMenu}
          className="-mt-[10px] flex h-12 w-12 flex-col max-md:-mt-2 items-center justify-center gap-[7px]"
        >
          <span className="block h-0.5 w-7 bg-ink" />
          <span className="block h-0.5 w-7 bg-ink" />
        </button>
      </header>

      <section className="mt-[70px] h-[213px] px-12 max-md:mt-0 max-md:h-auto max-md:px-5">
        <div className={`relative flex h-full flex-col max-md:gap-8 max-md:pb-[33px] ${line}`}>
          <h1 className="t-contact-desktop-title text-pink">Contact</h1>
          <p className="t-contact-desktop-intro absolute right-0 top-[68px] w-[420px] max-md:static max-md:w-[300px]">
            브랜드, 웹, 인쇄까지.
            <br />
            어떤 고민이든 편하게 남겨 주세요.
            <br />
            남겨 주신 내용을 확인하고 빠르게 답변드리겠습니다.
          </p>
        </div>
      </section>

      <section className="flex gap-[100px] px-12 pt-[88px] max-md:flex-col max-md:gap-[42px] max-md:px-5 max-md:pt-12">
        <dl className="flex w-[511px] shrink-0 flex-col gap-8 max-md:w-full max-md:gap-[31px]">
          {INFO.map((i) => (
            <div key={i.label} className="flex flex-col gap-[11px] max-md:gap-[10px]">
              <dt className="t-contact-desktop-info-label">{i.label}</dt>
              <dd className="t-contact-desktop-info-value max-md:min-h-[27px]">{i.value}</dd>
            </div>
          ))}
        </dl>

        <form
          className="flex w-[1021px] flex-col gap-7 max-md:w-full max-md:gap-[29px]"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="flex gap-[27px] max-md:flex-col max-md:gap-[29px]">
            <label className="flex w-[497px] flex-col gap-[10px] pt-1 max-md:w-full">
              <Label required>회사 · 브랜드명</Label>
              <input className={inputCls} placeholder="브랜드명 입력" />
            </label>
            <label className="flex w-[497px] flex-col gap-[10px] pt-1 max-md:w-full">
              <Label required>담당자</Label>
              <input className={inputCls} placeholder="이름 · 직함" />
            </label>
          </div>
          <div className="flex gap-[27px] max-md:flex-col max-md:gap-[29px]">
            <label className="flex w-[497px] flex-col gap-[10px] pt-1 max-md:w-full">
              <Label required>연락처</Label>
              <input className={inputCls} placeholder="010-0000-0000" inputMode="tel" />
            </label>
            <label className="flex w-[497px] flex-col gap-[10px] pt-1 max-md:w-full">
              <Label required>이메일</Label>
              <input className={inputCls} placeholder="name@company.com" type="email" />
            </label>
          </div>

          <fieldset>
            <legend className="t-contact-desktop-field-label block h-[19px]">서비스 분야</legend>
            <Choices
              items={SERVICES}
              selected={services}
              toggle={(v) =>
                setServices((s) => (s.includes(v) ? s.filter((x) => x !== v) : [...s, v]))
              }
            />
          </fieldset>

          <fieldset>
            <legend className="t-contact-desktop-field-label block h-[19px]">
              KIMPECO를 어떻게 알게 되셨나요?
            </legend>
            <Choices
              items={SOURCES}
              selected={source}
              toggle={(v) => setSource((s) => (s[0] === v ? [] : [v]))}
            />
          </fieldset>

          <label className="flex flex-col gap-[10px] pt-1">
            <Label required>문의 내용</Label>
            <textarea
              className={`t-contact-desktop-textarea h-[140px] w-full resize-none bg-transparent pt-[14px] text-ink outline-none placeholder:text-ink/40 ${line}`}
              placeholder="프로젝트 내용과 일정, 예산 등을 편하게 적어 주세요."
            />
          </label>

          <label className="flex min-h-[76px] gap-[11px] max-md:min-h-[70px]">
            <input type="checkbox" className="mt-1 size-4 accent-pink" />
            <span className="flex flex-col gap-[3px]">
              <span className="t-contact-desktop-consent-title">
                개인정보 수집 · 이용에 동의합니다. 개인정보처리방침
              </span>
              <span className="t-contact-desktop-consent-note">
                수집 항목: 회사 · 브랜드명, 담당자 이름 · 직함, 연락처, 이메일, 문의 내용
              </span>
              <span className="t-contact-desktop-consent-note">
                목적: 문의 답변 · 보유: 답변 후 1년
              </span>
            </span>
          </label>

          <button
            type="submit"
            className="t-contact-desktop-submit flex h-[54px] w-fit items-center gap-3 rounded-full border-[1.5px] border-ink bg-pink px-8"
          >
            문의 보내기 <span>→</span>
          </button>
        </form>
      </section>
    </div>
  );
}
