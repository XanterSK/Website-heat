import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center bg-card border border-card-border rounded-full p-1 shadow-lg">
      <button
        onClick={() => setLanguage('en')}
        className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
          language === 'en' ? 'text-primary-dark' : 'text-zinc-400 hover:text-zinc-900'
        }`}
      >
        {language === 'en' && (
          <motion.div
            layoutId="language-pill"
            className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10">EN</span>
      </button>
      
      <button
        onClick={() => setLanguage('sk')}
        className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
          language === 'sk' ? 'text-primary-dark' : 'text-zinc-400 hover:text-zinc-900'
        }`}
      >
        {language === 'sk' && (
          <motion.div
            layoutId="language-pill"
            className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20"
            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
          />
        )}
        <span className="relative z-10">SK</span>
      </button>
    </div>
  );
}
