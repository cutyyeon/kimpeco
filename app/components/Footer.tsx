const linkCls = "text-lg leading-[25.2px] font-medium whitespace-nowrap";
const eyebrowCls =
  "text-[11px] leading-[15.4px] font-medium tracking-[0.66px] text-white/50";

export default function Footer() {
  return (
    <footer className="bg-ink px-12 pt-16 pb-16 text-white">
      <div className="flex">
        <h2 className="w-[792px] font-kr text-[38px] leading-[49px] font-medium tracking-[-1.12px]">
          당신의 <span className="text-pink">브랜드</span>에 꼭 맞는
          <br />
          디자인을 함께 만들어요.
        </h2>
        <div className="ml-12 w-[83px]">
          <p className={eyebrowCls}>MENU</p>
          <a href="#project" className={`${linkCls} mt-4 block`}>
            Project →
          </a>
          <a href="#about" className={`${linkCls} mt-[10px] block`}>
            About →
          </a>
        </div>
        <div className="ml-[168px] w-[109px]">
          <p className={eyebrowCls}>CHANNEL</p>
          <a href="#" className={`${linkCls} mt-4 block`}>
            Instagram ↗
          </a>
          <a href="#" className={`${linkCls} mt-[10px] block`}>
            Behance ↗
          </a>
        </div>
      </div>

      <a href="#contact" className={`${linkCls} mt-1 ml-[840px] block`}>
        Contact →
      </a>

      <div className="mt-[217px] flex justify-between font-kr">
        <p className="text-[13px] leading-[22.1px] font-semibold tracking-[-0.26px] text-white/60">
          KIMPECO · 대표 킴페코
          <br />
          사업자등록번호 입력 영역
          <br />
          경기도 의왕시 포일동
        </p>
        <p className="mr-[740px] pt-[23px] text-[13px] leading-[25px] font-medium tracking-[-0.26px] text-white/80">
          yeon0820@nate.com
          <br />
          010-8804-8659
        </p>
      </div>

      <div className="mt-[58px] h-px w-full bg-white/[0.14]" />

      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs leading-[16.8px] font-semibold text-white/50">
          © 2026 KIMPECO
        </span>
        <a
          href="#"
          className="font-kr text-xs leading-[16.8px] font-semibold tracking-[-0.24px] text-white/70"
        >
          개인정보처리방침
        </a>
      </div>
    </footer>
  );
}
