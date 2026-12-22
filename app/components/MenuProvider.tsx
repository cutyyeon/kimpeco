"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type MenuContextValue = {
  open: boolean;
  openMenu: () => void;
  closeMenu: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error("useMenu must be used inside <MenuProvider>");
  return ctx;
}

const ITEMS = [
  { no: "01", title: "Project", label: "프로젝트", href: "/project" },
  { no: "02", title: "About", label: "소개", href: "/#about" },
  { no: "03", title: "Contact", label: "문의", href: "/contact" },
];

export default function MenuProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const openMenu = useCallback(() => setOpen(true), []);
  const closeMenu = useCallback(() => setOpen(false), []);
  const value = useMemo(
    () => ({ open, openMenu, closeMenu }),
    [open, openMenu, closeMenu],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <MenuContext.Provider value={value}>
      {children}

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="메뉴"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-50 overflow-y-auto bg-ink text-white transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="relative min-h-full min-w-[1280px] pb-12 max-md:min-w-0">
          <header className="flex items-start justify-between px-12 pt-[18px] max-md:h-[120px] max-md:px-5">
            <span className="t-menu-wordmark pt-[10px]">
              KIMPECO
            </span>
            <button
              type="button"
              aria-label="메뉴 닫기"
              onClick={closeMenu}
              className="flex size-12 items-center justify-center max-md:-mt-2"
            >
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path
                  d="M3 3L25 25M25 3L3 25"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          </header>

          <nav className="mt-[84px] px-12 max-md:mt-0 max-md:px-5">
            <ul>
              {ITEMS.map((item) => (
                <li key={item.no} className="border-b border-white/[0.14]">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="group flex h-[130px] items-start transition-colors hover:text-pink max-md:h-[66px]"
                  >
                    <span className="t-menu-number mt-[91px] w-[28px] max-md:mt-[38px]">
                      {item.no}
                    </span>
                    <span className="t-menu-desktop-item ml-6 mt-[10px]">
                      {item.title}
                    </span>
                    <span className="t-menu-kr-label mt-[90px] ml-auto max-md:mt-[37px]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="t-menu-contact absolute bottom-12 left-12 flex gap-10 max-md:left-5 max-md:flex-wrap max-md:gap-x-10 max-md:gap-y-3 max-md:pr-5">
            <a href="mailto:yeon0820@nate.com">yeon0820@nate.com</a>
            <a href="tel:01088048659">010-8804-8659</a>
            <a href="#">Instagram ↗</a>
          </div>
        </div>
      </div>
    </MenuContext.Provider>
  );
}
