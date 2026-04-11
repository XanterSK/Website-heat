import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/i18n";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: { en: "Services", sk: "Služby" }, href: "#services" },
  { label: { en: "Case Study", sk: "Prípadová štúdia" }, href: "#case-study" },
  { label: { en: "Standards", sk: "Štandardy" }, href: "#standards" },
  { label: { en: "Contact", sk: "Kontakt" }, href: "#contact" },
];

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroPhase, setHeroPhase] = useState(0);

  useEffect(() => {
    // Initial check in case they reload halfway down the page
    if (window.scrollY > 20) {
      setScrolled(true);
      setHeroPhase(2);
    }

    const onScroll = () => setScrolled(window.scrollY > 20);
    const handlePhase = (e: any) => setHeroPhase(e.detail);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("heroPhaseChange", handlePhase);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("heroPhaseChange", handlePhase);
    };
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isNavbarHidden = heroPhase === 0 && !scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-[0.16,1,0.3,1] ${
          isNavbarHidden ? "opacity-0 -translate-y-full pointer-events-none" : "opacity-100 translate-y-0 pointer-events-auto"
        } ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl border-b border-zinc-200/60 shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* ── Left: Brand ── */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={`font-bold tracking-[0.2em] uppercase text-sm transition-colors duration-300 ${
              scrolled ? "text-zinc-900" : "text-zinc-900"
            }`}
          >
            Heat Control
          </a>

          {/* ── Center: Desktop Links ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className={`relative text-sm font-medium transition-colors duration-300 group ${
                  scrolled
                    ? "text-zinc-500 hover:text-zinc-900"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {link.label[language]}
                <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* ── Right: Language Toggle + Mobile Hamburger ── */}
          <div className="flex items-center gap-3">
            {/* Language Toggle – inline in navbar */}
            <div className="hidden md:flex items-center bg-zinc-100/80 border border-zinc-200/60 rounded-full p-0.5">
              <button
                onClick={() => setLanguage("en")}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-300 ${
                  language === "en"
                    ? "text-primary-dark"
                    : "text-zinc-400 hover:text-zinc-900"
                }`}
              >
                {language === "en" && (
                  <motion.div
                    layoutId="nav-language-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-zinc-200/60"
                    transition={{
                      type: "spring",
                      bounce: 0.2,
                      duration: 0.5,
                    }}
                  />
                )}
                <span className="relative z-10">EN</span>
              </button>
              <button
                onClick={() => setLanguage("sk")}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-300 ${
                  language === "sk"
                    ? "text-primary-dark"
                    : "text-zinc-400 hover:text-zinc-900"
                }`}
              >
                {language === "sk" && (
                  <motion.div
                    layoutId="nav-language-pill"
                    className="absolute inset-0 bg-white rounded-full shadow-sm border border-zinc-200/60"
                    transition={{
                      type: "spring",
                      bounce: 0.2,
                      duration: 0.5,
                    }}
                  />
                )}
                <span className="relative z-10">SK</span>
              </button>
            </div>

            {/* Hamburger – mobile only */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-zinc-700 hover:text-zinc-900 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile Menu Overlay ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-20 px-8 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  className="text-2xl font-bold text-zinc-900 py-4 border-b border-zinc-200 hover:text-primary transition-colors"
                >
                  {link.label[language]}
                </motion.a>
              ))}
            </div>

            {/* Mobile Language Toggle */}
            <div className="mt-10 flex items-center gap-2">
              <button
                onClick={() => {
                  setLanguage("en");
                  setMobileOpen(false);
                }}
                className={`px-5 py-2.5 rounded-sm border text-sm font-semibold transition-colors ${
                  language === "en"
                    ? "bg-primary text-white border-primary"
                    : "bg-transparent text-zinc-500 border-zinc-300 hover:border-zinc-400"
                }`}
              >
                English
              </button>
              <button
                onClick={() => {
                  setLanguage("sk");
                  setMobileOpen(false);
                }}
                className={`px-5 py-2.5 rounded-sm border text-sm font-semibold transition-colors ${
                  language === "sk"
                    ? "bg-primary text-white border-primary"
                    : "bg-transparent text-zinc-500 border-zinc-300 hover:border-zinc-400"
                }`}
              >
                Slovenčina
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
