"use client";

import { useState } from "react";

const CHANNELS = ["인스타그램", "검색", "지인 소개", "기타"];

const INFO = [
  { label: "Email", value: "yeon0820@nate.com", cls: "t-home-inter-regular-21-lh-28_9-ls-0" },
  { label: "Tel", value: "010-8804-8659", cls: "t-home-inter-regular-21-lh-28_9-ls-0" },
  { label: "Address", value: "경기도 의왕시 포일동", cls: "t-home-pretendard-regular-21-lh-28_9-ls-n0_34" },
  { label: "Channel", value: "김페코 컴퍼니 YouTube ↗", cls: "t-home-pretendard-regular-21-lh-28_9-ls-0" },
];

const labelBase =
  "t-home-pretendard-regular-17-lh-18_2-ls-0_78 text-white";
const labelCls = `${labelBase} block h-[32.4px] pt-1`;
const lineCls = "border-b border-white/30";
const krInput = "t-home-pretendard-regular-21-lh-auto-ls-0";
const enInput = "t-home-inter-regular-21-lh-auto-ls-0";
const inputCls = `h-[52px] w-full bg-transparent text-white outline-none placeholder:text-white/30 ${lineCls}`;

export default function Contact() {
  const [channel, setChannel] = useState<string | null>(null);

  return (
    <section
      id="contact"
      className="bg-ink px-12 pt-[220px] pb-[180px] text-white"
    >
      <div className="flex items-start justify-between border-b border-white/[0.16] pb-14">
        <h2 className="t-contact-desktop-title">
          Contact
        </h2>
        <p className="mt-[68px] w-[420px] t-banner-body">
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
              <dt className="t-home-inter-regular-16-lh-16_8-ls-1_2 text-white/60">
                {i.label}
              </dt>
              <dd className={`pt-2 ${i.cls}`}>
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
              <input className={`${inputCls} ${krInput}`} placeholder="브랜드명 입력" />
            </label>
            <label className="block">
              <span className={labelCls}>담당자 *</span>
              <input className={`${inputCls} ${krInput}`} placeholder="이름 · 직함" />
            </label>
            <label className="block">
              <span className={labelCls}>연락처 *</span>
              <input className={`${inputCls} ${enInput}`} placeholder="010-0000-0000" inputMode="tel" />
            </label>
            <label className="block">
              <span className={labelCls}>이메일 *</span>
              <input className={`${inputCls} ${enInput}`} placeholder="name@company.com" type="email" />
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
                  className={`h-[42px] rounded-full border px-5 t-home-pretendard-regular-19-lh-21-ls-0 transition-colors ${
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
              className={`h-[140px] w-full resize-none bg-transparent pt-[14px] t-home-pretendard-regular-21-lh-28_9-ls-0 text-white outline-none placeholder:text-white/30 ${lineCls}`}
              placeholder="프로젝트 · 컨설팅 내용과 일정, 예산 등을 편하게 적어 주세요."
            />
          </label>

          <label className="mt-7 flex gap-3">
            <input type="checkbox" className="mt-1 size-4 accent-pink" />
            <span>
              <span className="t-contact-desktop-consent-title block">
                개인정보 수집 · 이용에 동의합니다. 개인정보처리방침
              </span>
              <span className="t-home-pretendard-regular-17-lh-22_1-ls-n0_28 block text-white/70">
                수집 항목: 회사 · 브랜드명, 담당자 이름 · 직함, 연락처, 이메일, 문의 내용
              </span>
              <span className="t-home-pretendard-regular-17-lh-22_1-ls-n0_28 block text-white/70">
                목적: 문의 답변 · 보유: 답변 후 1년
              </span>
            </span>
          </label>

          <button
            type="submit"
            className="mt-7 inline-flex h-[54px] items-center gap-[14px] rounded-full border-[1.5px] border-pink bg-pink px-7 t-contact-mobile-submit text-ink"
          >
            문의 보내기
            <span className="t-home-inter-regular-16-lh-22_4-ls-0">→</span>
          </button>
        </form>
      </div>
    </section>
  );
}
