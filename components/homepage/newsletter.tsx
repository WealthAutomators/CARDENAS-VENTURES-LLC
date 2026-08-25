"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { newsletter } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-secondary py-16 text-white md:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-highlight">
              The Cardenas dispatch
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight sm:text-4xl lg:text-[2.75rem]">
              {newsletter.title}
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              {newsletter.description}
            </p>
          </div>

          <div className="lg:justify-self-end lg:pl-8">
            {submitted ? (
              <div className="flex items-center gap-3 rounded-2xl bg-white/10 px-6 py-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-highlight text-highlight-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <p className="text-sm font-medium text-white">
                  You&rsquo;re on the list — watch your inbox for the next find.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="w-full max-w-lg">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={newsletter.placeholder}
                    aria-label="Email address"
                    className="h-12 flex-1 rounded-full border-white/25 bg-white/95 px-5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-highlight/50"
                  />
                  <button
                    type="submit"
                    className="h-12 shrink-0 cursor-pointer rounded-full bg-accent px-8 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent/90"
                  >
                    {newsletter.buttonText}
                  </button>
                </div>
                <p className="mt-3 text-xs text-white/65">
                  No noise — unsubscribe any time.
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
