"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function HeroBanner() {
  const slide = heroSlides[0];
  if (!slide) return null;

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative min-h-[520px] w-full sm:aspect-[16/8] sm:min-h-[560px] lg:aspect-[16/7] lg:min-h-[620px]">
        <Image
          src={slide.image}
          alt={slide.headline.replace(/\n/g, " ")}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/45 to-transparent" />

        <Container className="relative flex h-full min-h-[520px] items-center py-16 sm:min-h-0 sm:py-0">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-highlight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              CARDENAS
              <span className="h-px w-8 bg-highlight/60" />
              CURATED FINDS
            </motion.p>

            <motion.h1
              className="mt-5 whitespace-pre-line font-display text-[2.75rem] font-medium leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {slide.headline}
            </motion.h1>

            <motion.p
              className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
            >
              {slide.description}
            </motion.p>

            <motion.div
              className="mt-9 flex flex-wrap items-center gap-3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href={slide.ctaLink}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-accent/90"
              >
                {slide.ctaText}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              {slide.secondaryCtaText && slide.secondaryCtaLink && (
                <Link
                  href={slide.secondaryCtaLink}
                  className="inline-flex h-12 items-center rounded-full border border-white/45 px-7 text-[12px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-white hover:text-primary"
                >
                  {slide.secondaryCtaText}
                </Link>
              )}
            </motion.div>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
