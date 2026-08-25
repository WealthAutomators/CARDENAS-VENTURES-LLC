"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { categoryRailLinks } from "@/data/navigation";
import { Container } from "@/components/ui/container";
import { Navbar } from "@/components/navbar/navbar";
import { SearchBar } from "@/components/navbar/search-bar";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { cn } from "@/lib/utils";

function CategoryRail() {
  const pathname = usePathname();

  return (
    <div className="border-y border-border bg-background">
      <Container>
        <nav aria-label="Categories">
          <ul className="scrollbar-hide -mx-1 flex items-center gap-1 overflow-x-auto whitespace-nowrap">
            {categoryRailLinks.map((link) => {
              const [path] = link.href.split("?");
              const hasQuery = link.href.includes("?");
              const active = !hasQuery && (pathname === path || pathname.startsWith(`${path}/`));

              return (
                <li key={link.label} className="shrink-0">
                  <Link
                    href={link.href}
                    className={cn(
                      "relative block px-3 py-2.5 text-[12px] font-medium uppercase tracking-[0.12em] transition-colors",
                      active ? "text-primary" : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-accent" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </Container>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setSearchOpen(false);
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [searchOpen]);

  return (
    <div
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 bg-background transition-shadow duration-300",
        scrolled && "shadow-[0_10px_30px_-18px_rgba(23,35,28,0.55)]"
      )}
    >
      <div
        className={cn(
          "overflow-hidden bg-primary text-primary-foreground transition-all duration-300",
          scrolled ? "max-h-0 opacity-0" : "max-h-12 opacity-100"
        )}
      >
        <Container>
          <div className="flex h-9 items-center justify-between gap-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground/85">
              Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}
            </p>
            <Link
              href="/contact"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-primary-foreground/85 underline-offset-4 transition-colors hover:text-highlight hover:underline"
            >
              Customer Care
            </Link>
          </div>
        </Container>
      </div>

      <Navbar
        scrolled={scrolled}
        searchOpen={searchOpen}
        onToggleSearch={() => setSearchOpen((open) => !open)}
      />

      {searchOpen && (
        <div className="border-t border-border bg-background">
          <Container className="py-3">
            <SearchBar autoFocus onClose={() => setSearchOpen(false)} />
          </Container>
        </div>
      )}

      <CategoryRail />
    </div>
  );
}
