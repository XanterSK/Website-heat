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
    if (window.scrollY > 20) {
      setScrolled(true);
      setHeroPhase(1);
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
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const isNavbarHidden = heroPhase === 0 && !scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ease-[0.16,1,0.3,1] ${
          isNavbarHidden
            ? "opacity-0 -translate-y-full pointer-events-none"
            : "opacity-100 translate-y-0 pointer-events-auto"
        } ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl border-b border-white/8 shadow-[0_1px_0_0_rgba(255,255,255,0.05)]"
            : "bg-background/60 backdrop-blur-md border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-black tracking-[0.18em] uppercase text-sm text-gradient-heat transition-opacity hover:opacity-80"
          >
            Heat Control
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNav(e, link.href)}
                className="relative text-sm font-medium text-brand-muted hover:text-foreground transition-colors duration-200 group"
              >
                {link.label[language]}
                <span className="absolute -bottom-0.5 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
              <button
                onClick={() => setLanguage("en")}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-300 ${
                  language === "en" ? "text-accent" : "text-brand-muted hover:text-foreground"
                }`}
              >
                {language === "en" && (
                  <motion.div
                    layoutId="nav-language-pill"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/15"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">EN</span>
              </button>
              <button
                onClick={() => setLanguage("sk")}
                className={`relative px-3 py-1.5 rounded-full text-xs font-semibold transition-colors duration-300 ${
                  language === "sk" ? "text-accent" : "text-brand-muted hover:text-foreground"
                }`}
              >
                {language === "sk" && (
                  <motion.div
                    layoutId="nav-language-pill"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/15"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">SK</span>
              </button>
            </div>

            {/* Contact CTA — desktop */}
            <a
              href="#contact"
              onClick={(e) => handleNav(e, "#contact")}
              className="hidden md:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-full bg-accent/15 border border-accent/30 text-accent hover:bg-accent hover:text-white transition-all duration-300"
            >
              {language === 'sk' ? 'Kontakt' : 'Contact'}
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-brand-muted hover:text-foreground transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl pt-20 px-8 md:hidden"
          >
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] heat-glow opacity-50 pointer-events-none" />

            <div className="relative flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNav(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                  className="text-2xl font-black text-foreground py-4 border-b border-white/8 hover:text-accent transition-colors"
                >
                  {link.label[language]}
                </motion.a>
              ))}
            </div>

            <div className="relative mt-10 flex items-center gap-2">
              <button
                onClick={() => { setLanguage("en"); setMobileOpen(false); }}
                className={`px-5 py-2.5 rounded-lg border text-sm font-bold transition-colors ${
                  language === "en"
                    ? "bg-accent text-white border-accent"
                    : "bg-transparent text-brand-muted border-white/15 hover:border-white/30"
                }`}
              >
                English
              </button>
              <button
                onClick={() => { setLanguage("sk"); setMobileOpen(false); }}
                className={`px-5 py-2.5 rounded-lg border text-sm font-bold transition-colors ${
                  language === "sk"
                    ? "bg-accent text-white border-accent"
                    : "bg-transparent text-brand-muted border-white/15 hover:border-white/30"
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
