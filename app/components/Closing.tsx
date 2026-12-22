import Link from "next/link";

export default function Closing() {
  return (
    <section className="flex h-[1680px] flex-col items-center bg-white pt-[660px] text-center text-ink">
      <h2 className="t-home-inter-semi-bold-62_2-lh-68_4-ls-n1_87">
        Projects across
        <br />
        Brand · Digital · Print
      </h2>
      <Link
        href="/project"
        className="mt-[63px] inline-flex h-[54px] items-center gap-[10px] rounded-full border border-ink px-[33px] t-home-pretendard-semibold-16-lh-22_4-ls-0"
      >
        더 알아보기
        <span className="t-home-inter-regular-16-lh-22_4-ls-0">→</span>
      </Link>
    </section>
  );
}
