"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { company } from "@/data/company";
import { categoryRailLinks, navigationLinks } from "@/data/navigation";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

interface NavbarProps {
  scrolled?: boolean;
  searchOpen?: boolean;
  onToggleSearch?: () => void;
}

function isActivePath(pathname: string, href: string) {
  const [path] = href.split("?");
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Navbar({ scrolled = false, searchOpen = false, onToggleSearch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  const iconButton =
    "relative inline-flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary/[0.07] cursor-pointer";

  return (
    <div className="bg-background">
      <Container>
        <div
          className={cn(
            "flex items-center gap-4 transition-all duration-300",
            scrolled ? "h-14 lg:h-16" : "h-16 lg:h-20"
          )}
        >
          <Link href="/" className="flex shrink-0 items-center" aria-label={company.name}>
            <Image
              src="/logo/logo.svg"
              alt={company.name}
              width={220}
              height={44}
              priority
              className={cn(
                "w-auto transition-all duration-300",
                scrolled ? "h-8 lg:h-9" : "h-9 lg:h-11"
              )}
            />
          </Link>

          <nav className="hidden flex-1 justify-center lg:flex">
            <ul className="flex items-center gap-1">
              {navigationLinks.map((link) => {
                const active = isActivePath(pathname, link.href);
                return (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={cn(
                        "relative block px-3 py-2 text-[13px] font-medium uppercase tracking-[0.1em] transition-colors",
                        active ? "text-primary" : "text-primary/70 hover:text-primary"
                      )}
                    >
                      {link.label}
                      <span
                        className={cn(
                          "absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-accent transition-transform duration-300",
                          active ? "scale-x-100" : "scale-x-0"
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={onToggleSearch}
              className={cn(iconButton, searchOpen && "bg-primary/[0.07]")}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X className="h-[19px] w-[19px]" /> : <Search className="h-[19px] w-[19px]" />}
            </button>

            <Link href="/wishlist" className={cn(iconButton, "hidden sm:inline-flex")} aria-label="Wishlist">
              <Heart className="h-[19px] w-[19px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link href="/profile" className={cn(iconButton, "hidden sm:inline-flex")} aria-label="Account">
              <User className="h-[19px] w-[19px]" />
            </Link>

            <Link href="/cart" className={iconButton} aria-label="Cart">
              <ShoppingBag className="h-[19px] w-[19px]" />
              {itemCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className={cn(iconButton, "lg:hidden")}
              onClick={() => setMobileOpen((open) => !open)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-[19px] w-[19px]" /> : <Menu className="h-[19px] w-[19px]" />}
            </button>
          </div>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-3 py-2.5 font-heading text-sm font-semibold uppercase tracking-[0.1em] text-primary transition-colors hover:bg-primary/[0.06]"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Browse
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-1">
              {categoryRailLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block rounded-lg px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-primary/[0.06] hover:text-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center gap-2 border-t border-border pt-4">
              <Link
                href="/wishlist"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/[0.06]"
                onClick={() => setMobileOpen(false)}
              >
                <Heart className="h-4 w-4" />
                Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
              <Link
                href="/profile"
                className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/[0.06]"
                onClick={() => setMobileOpen(false)}
              >
                <User className="h-4 w-4" />
                Account
              </Link>
            </div>
          </Container>
        </div>
      )}
    </div>
  );
}
