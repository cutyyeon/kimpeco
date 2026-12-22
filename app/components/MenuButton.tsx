"use client";

import { useMenu } from "./MenuProvider";

export default function MenuButton({
  tone = "light",
  small = false,
}: {
  tone?: "light" | "dark";
  small?: boolean;
}) {
  const { open, openMenu } = useMenu();
  const bar = tone === "light" ? "bg-white" : "bg-ink";
  return (
    <button
      type="button"
      aria-label="메뉴 열기"
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={openMenu}
      className={small ? "flex w-8 flex-col gap-[6px]" : "mt-[10px] flex w-10 flex-col gap-2"}
    >
      <span className={`block h-0.5 ${small ? "w-8" : "w-10"} ${bar}`} />
      <span className={`block h-0.5 ${small ? "w-8" : "w-10"} ${bar}`} />
    </button>
  );
}
