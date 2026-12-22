const linkCls =
  "t-home-inter-medium-18-lh-25_2-ls-0 whitespace-nowrap";
const eyebrowCls =
  "t-home-inter-medium-11-lh-15_4-ls-0_66 text-white/50";

export default function Footer() {
  return (
    <footer className="bg-ink px-12 pt-16 pb-[31px] text-white">
      <div className="flex">
        <h2 className="w-[792px] t-home-pretendard-medium-38-lh-49-ls-n1_12">
          당신의 <span className="text-pink">브랜드</span>에 꼭 맞는
          <br />
          디자인을 함께 만들어요.
        </h2>
        <div className="ml-12 w-[83px]">
          <p className={eyebrowCls}>MENU</p>
          <a href="/project" className={`${linkCls} mt-4 block`}>
            Project →
          </a>
          <a href="/#about" className={`${linkCls} mt-[10px] block`}>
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

      <a href="/#contact" className={`${linkCls} mt-[6px] ml-[840px] block`}>
        Contact →
      </a>

      <div className="mt-[220px] flex gap-[705px]">
        <p className="t-home-pretendard-semibold-13-lh-22_1-ls-n0_26 text-white/60">
          KIMPECO · 대표 킴페코
          <br />
          사업자등록번호 입력 영역
          <br />
          경기도 의왕시 포일동
        </p>
        <p className="t-home-pretendard-medium-13-lh-25-ls-n0_26 pt-[23px] text-white/80">
          yeon0820@nate.com
          <br />
          010-8804-8659
        </p>
      </div>

      <div className="mt-[58px] h-px w-full bg-white/[0.14]" />

      <div className="mt-5 flex items-center justify-between">
        <span className="t-home-inter-semi-bold-12-lh-16_8-ls-0 text-white/50">
          © 2026 KIMPECO
        </span>
        <a
          href="#"
          className="t-home-pretendard-semibold-12-lh-16_8-ls-n0_24 text-white/70"
        >
          개인정보처리방침
        </a>
      </div>
    </footer>
  );
}
