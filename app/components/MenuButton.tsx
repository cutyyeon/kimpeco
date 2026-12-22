"use client";

import { useMenu } from "./MenuProvider";

export default function MenuButton() {
  const { open, openMenu } = useMenu();
  return (
    <button
      type="button"
      aria-label="메뉴 열기"
      aria-expanded={open}
      aria-controls="site-menu"
      onClick={openMenu}
      className="mt-[10px] flex w-10 flex-col gap-2"
    >
      <span className="block h-0.5 w-10 bg-white" />
      <span className="block h-0.5 w-10 bg-white" />
    </button>
  );
}
