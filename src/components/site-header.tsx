"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/" className="inline-flex shrink-0 items-center">
          {/* Wordmark is the existing white stroke logo. SVG is served directly so the stroke stays sharp. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Generativet" width={190} height={20} className="h-5 w-auto" />
        </Link>
        <nav aria-label="Huvudmeny">
          <ul className="grid grid-cols-3 gap-x-2 text-sm lg:flex lg:w-max lg:gap-x-4">
            {NAV.map((item) => {
              const current = !("external" in item) && pathname === item.href;
              const className = `inline-flex min-h-11 items-center whitespace-nowrap ${current ? "text-teal-5" : "text-muted hover:text-paper"}`;
              return (
                <li key={item.href}>
                  {"external" in item && item.external ? (
                    <a href={item.href} className={className} target="_blank" rel="noopener noreferrer">
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={className} aria-current={current ? "page" : undefined}>
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
