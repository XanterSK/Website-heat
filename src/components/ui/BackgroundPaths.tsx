"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const HEAT_GRADIENT = {
  backgroundImage: "linear-gradient(120deg, #f97316 0%, #fbbf24 60%, #fb923c 100%)",
  WebkitBackgroundClip: "text" as const,
  WebkitTextFillColor: "transparent" as const,
  backgroundClip: "text" as const,
};

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, i) => {
    const t = i / 35;
    const r = Math.round(3 + t * 246);
    const g = Math.round(16 + t * 99);
    const b = Math.round(31 - t * 9);
    const a = +(0.07 + t * 0.28).toFixed(3);
    return {
      id: i,
      d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
        380 - i * 5 * position
      } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
        152 - i * 5 * position
      } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
        684 - i * 5 * position
      } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
      color: `rgba(${r},${g},${b},${a})`,
      width: 0.4 + i * 0.025,
      dur: 18 + (i * 7) % 12,
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <svg
        className="w-full h-full"
        viewBox="0 0 696 316"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke={path.color}
            strokeWidth={path.width}
            strokeLinecap="round"
            initial={{ pathLength: 0.3, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1, pathOffset: [0, 1, 0] }}
            transition={{
              pathLength: { duration: 1.4, ease: "easeOut", delay: path.id * 0.012 },
              opacity: { duration: 1.5, delay: path.id * 0.012 },
              pathOffset: { duration: path.dur, repeat: Infinity, ease: "linear" },
            }}
          />
        ))}
      </svg>
    </div>
  );
}

export function BackgroundPaths() {
  const { language } = useLanguage();

  const line1 = language === "sk" ? "Slobodu vo vykurovaní" : "Take Control";
  const line2 = language === "sk" ? "vašej budovy." : "of Your Heating.";
  const subtitle =
    language === "sk"
      ? "Prechod z centrálneho zásobovania teplom na vlastný zdroj tepla s OZE. Bez vstupnej investície. S garantovanou úsporou na 20 rokov."
      : "Transition from district heating to your own renewable energy system. Zero upfront investment. Guaranteed savings for 20 years.";
  const badge =
    language === "sk"
      ? "Prechod z CZT na OZE"
      : "CZT to Renewable Energy Transition";

  const renderWords = (text: string, baseDelay: number, gradient?: boolean) =>
    text.split(" ").map((word, i) => (
      <motion.span
        key={i}
        className="inline-block mr-[0.22em] last:mr-0"
        style={gradient ? HEAT_GRADIENT : undefined}
        initial={{ y: 44, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          delay: baseDelay + i * 0.1,
          type: "spring",
          stiffness: 130,
          damping: 22,
        }}
      >
        {word}
      </motion.span>
    ));

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center pt-16">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-8 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-accent text-xs font-bold uppercase tracking-[0.2em]">{badge}</span>
        </motion.div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.08] mb-6">
          <span className="block text-foreground">
            {renderWords(line1, 0.15)}
          </span>
          <span className="block">
            {renderWords(line2, 0.45, true)}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="text-base md:text-lg text-brand-muted mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2.5 rounded-full text-white text-sm font-black px-8 py-4 transition-all duration-300 hover:scale-[1.04] active:scale-[0.97] bg-accent hover:bg-accent-dark shadow-heat tracking-wide"
          >
            {language === "sk" ? "Bezplatná konzultácia" : "Free Consultation"}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-muted hover:text-foreground transition-colors px-6 py-4 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/5"
          >
            {language === "sk" ? "Naše riešenie" : "Our Solution"}
          </a>
        </motion.div>
      </div>
    </div>
  );
}
