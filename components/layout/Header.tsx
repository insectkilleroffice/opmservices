"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { QuoteButton } from "@/components/ui/QuoteButton";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 px-2 pt-2 sm:px-4 sm:pt-3">
      <div className="mx-auto max-w-[90rem] rounded-[2rem] bg-ink text-white shadow-lg shadow-ink/20">
        <div className="flex items-center justify-between gap-2 py-2 pr-2 pl-3 sm:gap-3 sm:pl-6">
          <a href="#home" className="shrink-0" onClick={() => setMenuOpen(false)}>
            <Image
              src="/images/brand/logo-light.png"
              alt={SITE.name}
              width={520}
              height={134}
              sizes="170px"
              loading="eager"
              className="h-8 w-auto sm:h-11"
            />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-8">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="py-3 font-medium text-white/85 decoration-teal decoration-2 underline-offset-8 hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1">
            <QuoteButton className="btn btn-teal px-4 text-sm max-[23.4rem]:hidden sm:px-6 sm:text-base">
              Chat for a Quote
            </QuoteButton>
            <button
              type="button"
              className="grid size-12 place-items-center rounded-full hover:bg-white/10 lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <Icon name={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label="Mobile" className="animate-rise border-t border-white/15 px-4 py-3 lg:hidden">
            <ul>
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="block py-3 text-lg font-medium" onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div onClick={() => setMenuOpen(false)}>
              <QuoteButton className="btn btn-teal mt-2 w-full">Chat for a Quote</QuoteButton>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
