"use client";

import { useMenu } from "./MenuProvider";

export default function MenuButton({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { open, openMenu } = useMenu();
  const bar = tone === "light" ? "bg-white" : "bg-ink";
  return (
    <button
      type="button"
      aria-label="메뉴 열기"
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={openMenu}
      className="mt-[10px] flex w-10 flex-col gap-2"
    >
      <span className={`block h-0.5 w-10 ${bar}`} />
      <span className={`block h-0.5 w-10 ${bar}`} />
    </button>
  );
}
