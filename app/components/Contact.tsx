"use client";

import { useState } from "react";

const CHANNELS = ["인스타그램", "검색", "지인 소개", "기타"];

const INFO = [
  { label: "Email", value: "yeon0820@nate.com" },
  { label: "Tel", value: "010-8804-8659" },
  { label: "Address", value: "경기도 의왕시 포일동" },
  { label: "Channel", value: "김페코 컴퍼니 YouTube ↗" },
];

const labelBase =
  "font-kr text-[13px] leading-[18.2px] tracking-[0.78px] text-white";
const labelCls = `${labelBase} block h-[32.4px] pt-1`;
const lineCls = "border-b border-white/30";
const inputCls = `h-[52px] w-full bg-transparent text-[21px] text-white outline-none placeholder:text-white/30 ${lineCls}`;

export default function Contact() {
  const [channel, setChannel] = useState<string | null>(null);

  return (
    <section
      id="contact"
      className="bg-ink px-12 pt-[220px] pb-[180px] text-white"
    >
      <div className="flex items-start justify-between border-b border-white/[0.16] pb-14">
        <h2 className="text-[168px] leading-[154.56px] font-medium tracking-[-5.04px]">
          Contact
        </h2>
        <p className="mt-[68px] w-[420px] font-kr text-[17px] leading-[28.9px] tracking-[-0.34px]">
          브랜딩, 마케팅, 글로벌, 스몰브랜드 컨설팅까지.
          <br />
          어떤 고민이든 편하게 남겨 주세요.
          <br />
          남겨 주신 내용을 확인하고 빠르게 답변드리겠습니다.
        </p>
      </div>

      <div className="mt-[88px] flex gap-[100px]">
        {/* info */}
        <dl className="w-[510px] shrink-0">
          {INFO.map((i) => (
            <div key={i.label} className="mb-[28px]">
              <dt className="text-xs leading-[16.8px] tracking-[1.2px] text-white/60 uppercase">
                {i.label}
              </dt>
              <dd className="pt-2 font-kr text-[21px] leading-[28.9px]">
                {i.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* form */}
        <form
          className="w-[1021px]"
          onSubmit={(e) => e.preventDefault()}
          noValidate
        >
          <div className="grid grid-cols-2 gap-x-7 gap-y-7">
            <label className="block">
              <span className={labelCls}>회사 · 브랜드명 *</span>
              <input className={`${inputCls} font-kr`} placeholder="브랜드명 입력" />
            </label>
            <label className="block">
              <span className={labelCls}>담당자 *</span>
              <input className={`${inputCls} font-kr`} placeholder="이름 · 직함" />
            </label>
            <label className="block">
              <span className={labelCls}>연락처 *</span>
              <input className={`${inputCls}`} placeholder="010-0000-0000" inputMode="tel" />
            </label>
            <label className="block">
              <span className={labelCls}>이메일 *</span>
              <input className={`${inputCls}`} placeholder="name@company.com" type="email" />
            </label>
          </div>

          <fieldset className="mt-7">
            <legend className={`${labelBase} block h-[19px]`}>KIMPECO를 어떻게 알게 되셨나요?</legend>
            <div className="mt-3 flex gap-2">
              {CHANNELS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setChannel(c)}
                  className={`h-[42px] rounded-full border px-5 font-kr text-[19px] leading-[21px] transition-colors ${
                    channel === c
                      ? "border-pink bg-pink text-ink"
                      : "border-white/30 hover:border-white"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-7 block pb-[6px]">
            <span className={labelCls}>문의 내용 *</span>
            <textarea
              className={`h-[140px] w-full resize-none bg-transparent pt-[14px] font-kr text-[21px] leading-[28.9px] text-white outline-none placeholder:text-white/30 ${lineCls}`}
              placeholder="프로젝트 · 컨설팅 내용과 일정, 예산 등을 편하게 적어 주세요."
            />
          </label>

          <label className="mt-7 flex gap-3 font-kr tracking-[-0.28px]">
            <input type="checkbox" className="mt-1 size-4 accent-pink" />
            <span>
              <span className="block text-sm leading-[23.8px]">
                개인정보 수집 · 이용에 동의합니다. 개인정보처리방침
              </span>
              <span className="block text-[13px] leading-[22.1px] text-white/70">
                수집 항목: 회사 · 브랜드명, 담당자 이름 · 직함, 연락처, 이메일, 문의 내용
              </span>
              <span className="block text-[13px] leading-[22.1px] text-white/70">
                목적: 문의 답변 · 보유: 답변 후 1년
              </span>
            </span>
          </label>

          <button
            type="submit"
            className="mt-7 inline-flex h-[54px] items-center gap-[14px] rounded-full border-[1.5px] border-pink bg-pink px-7 font-kr text-base leading-[22.4px] text-ink"
          >
            문의 보내기
            <span className="font-inter">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
