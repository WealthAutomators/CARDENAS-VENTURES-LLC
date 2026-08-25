"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/data/products";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  className?: string;
  autoFocus?: boolean;
  placeholder?: string;
  onClose?: () => void;
}

export function SearchBar({
  className,
  autoFocus = false,
  placeholder = "Search home, outdoor, tech, wellness…",
  onClose,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const trimmed = query.trim();
  const results = trimmed.length > 0 ? searchProducts(trimmed).slice(0, 6) : [];

  const goToResults = () => {
    if (!trimmed) return;
    router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
    setQuery("");
    onClose?.();
  };

  return (
    <div className={cn("relative", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          goToResults();
        }}
      >
        <div className="relative">
          <button
            type="submit"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary transition-colors hover:text-primary"
            aria-label="Search products"
          >
            <Search className="h-4 w-4" />
          </button>
          <Input
            type="search"
            autoFocus={autoFocus}
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose?.();
            }}
            className="h-12 rounded-full border-border bg-white pl-11 pr-11 text-sm shadow-none focus-visible:ring-secondary/30"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-primary"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {trimmed.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-white py-1.5 shadow-xl">
          {results.length > 0 ? (
            <>
              {results.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-background"
                  onClick={() => {
                    setQuery("");
                    onClose?.();
                  }}
                >
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border bg-background">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="44px"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {product.category} · {formatPrice(product.salePrice ?? product.price)}
                    </p>
                  </div>
                </Link>
              ))}
              <button
                type="button"
                onClick={goToResults}
                className="w-full border-t border-border px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] text-secondary transition-colors hover:bg-background hover:text-primary"
              >
                View all results for &ldquo;{trimmed}&rdquo;
              </button>
            </>
          ) : (
            <div className="px-4 py-3 text-sm text-muted-foreground">
              No products found for &ldquo;{trimmed}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
