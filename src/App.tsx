import { Marquee } from "./components/ui/Marquee";
import { Accordion } from "./components/ui/Accordion";
import { Navbar } from "./components/ui/Navbar";
import { AnimatedIntroHero } from "./components/ui/animated-intro-hero";
import { AnimatedCounter } from "./components/ui/AnimatedCounter";
import {
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Thermometer,
  ClipboardList,
  ShieldCheck,
  Zap,
  TrendingUp,
  FileText,
  Cpu,
  Handshake,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

function App() {
  const { t, language } = useLanguage();

  // Process steps — Slide 7
  const processSteps = language === 'sk'
    ? [
        { num: "01", title: "Úvodné stretnutie", desc: "Bezplatne zmapujeme váš objekt, overíme zákonnú možnosť odpojenia od CZT a predložíme prvé orientačné čísla.", badge: "Zadarmo · 60–90 min", icon: <Thermometer className="w-5 h-5 text-accent" /> },
        { num: "02", title: "Technicko-ekonomická štúdia", desc: "Detailný dokument s 3 technickými variantmi a 4 finančnými modelmi. Cena 1 500 – 4 500 €, plne odpočítateľná pri realizácii.", badge: "4–8 týždňov", icon: <ClipboardList className="w-5 h-5 text-accent" /> },
        { num: "03", title: "Projekt a realizácia", desc: "Projekt, povolenia, dodávka, montáž, odpojenie od CZT a kolaudácia — všetko zastrešíme my.", badge: "8–14 mesiacov", icon: <ShieldCheck className="w-5 h-5 text-accent" /> },
        { num: "04", title: "Dlhodobá prevádzka", desc: "Monitoring 24/7, preventívny servis 2× ročne, havarijný zásah do 8 hodín. Na 10, 15 alebo 20 rokov — podľa modelu.", badge: "10–20 rokov", icon: <Zap className="w-5 h-5 text-accent" /> },
      ]
    : [
        { num: "01", title: "Initial Meeting", desc: "We map your building free of charge, verify the legal eligibility for CZT disconnection, and present first indicative figures.", badge: "Free · 60–90 min", icon: <Thermometer className="w-5 h-5 text-accent" /> },
        { num: "02", title: "Technical-Economic Study", desc: "Detailed document with 3 technical variants and 4 financial models. Cost €1,500–4,500, fully deducted from the project.", badge: "4–8 Weeks", icon: <ClipboardList className="w-5 h-5 text-accent" /> },
        { num: "03", title: "Design & Implementation", desc: "Design, permits, supply, installation, CZT disconnection, and handover — all handled by us.", badge: "8–14 Months", icon: <ShieldCheck className="w-5 h-5 text-accent" /> },
        { num: "04", title: "Long-Term Operation", desc: "24/7 monitoring, preventive service twice a year, emergency response within 8 hours. For 10, 15, or 20 years depending on model.", badge: "10–20 Years", icon: <Zap className="w-5 h-5 text-accent" /> },
      ];

  // Financing models — Slide 4
  const financingModels = [
    {
      model: t('financing.model1'),
      label: t('financing.model1.label'),
      invest: t('financing.model1.invest'),
      saving: t('financing.model1.saving'),
      period: t('financing.model1.period'),
      desc: t('financing.model1.desc'),
      highlight: false,
    },
    {
      model: t('financing.model2'),
      label: t('financing.model2.label'),
      invest: t('financing.model2.invest'),
      saving: t('financing.model2.saving'),
      period: t('financing.model2.period'),
      desc: t('financing.model2.desc'),
      highlight: false,
    },
    {
      model: t('financing.model3'),
      label: t('financing.model3.label'),
      invest: t('financing.model3.invest'),
      saving: t('financing.model3.saving'),
      period: t('financing.model3.period'),
      desc: t('financing.model3.desc'),
      highlight: false,
    },
    {
      model: t('financing.model4'),
      label: t('financing.model4.label'),
      invest: t('financing.model4.invest'),
      saving: t('financing.model4.saving'),
      period: t('financing.model4.period'),
      desc: t('financing.model4.desc'),
      highlight: true,
    },
  ];

  // Why HEAT CONTROL — Slide 10
  const whyUsItems = [
    { icon: <Cpu className="w-5 h-5 text-accent" />, title: t('whyus.1.title'), desc: t('whyus.1.desc') },
    { icon: <FileText className="w-5 h-5 text-accent" />, title: t('whyus.2.title'), desc: t('whyus.2.desc') },
    { icon: <ShieldCheck className="w-5 h-5 text-accent" />, title: t('whyus.3.title'), desc: t('whyus.3.desc') },
    { icon: <ClipboardList className="w-5 h-5 text-accent" />, title: t('whyus.4.title'), desc: t('whyus.4.desc') },
    { icon: <Zap className="w-5 h-5 text-accent" />, title: t('whyus.5.title'), desc: t('whyus.5.desc') },
    { icon: <Handshake className="w-5 h-5 text-accent" />, title: t('whyus.6.title'), desc: t('whyus.6.desc') },
  ];

  return (
    <main className="min-h-[100svh] relative bg-background text-foreground overflow-x-hidden font-sans">

      <Navbar />

      {/* 1. HERO — video intro + BackgroundPaths layer */}
      <AnimatedIntroHero />

      {/* 2. TRUST MARQUEE */}
      <section className="relative py-10 border-y border-white/6 bg-primary">
        <div className="max-w-7xl mx-auto mb-4 px-6 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-brand-muted uppercase">{t('trust.label')}</p>
        </div>
        <Marquee className="py-3" pauseOnHover>
          {[
            t('trust.esg'), t('trust.tco'), t('trust.audits'),
            t('trust.urso'), t('trust.operation'), t('trust.optimization'),
          ].map((text, i) => (
            <div key={i} className="flex items-center space-x-3 mx-10 opacity-50 hover:opacity-100 transition-opacity duration-300">
              <CheckCircle2 className="text-accent w-4 h-4 shrink-0" />
              <span className="text-base font-semibold text-foreground tracking-wide whitespace-nowrap">{text}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* 3. WHY NOW — Slide 2 */}
      <section className="py-28 relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('why.label')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-[1.05]">
              {t('why.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { num: "1", icon: <TrendingUp className="w-5 h-5 text-accent" />, title: t('why.1.title'), desc: t('why.1.desc') },
              { num: "2", icon: <FileText className="w-5 h-5 text-accent" />, title: t('why.2.title'), desc: t('why.2.desc') },
              { num: "3", icon: <Zap className="w-5 h-5 text-accent" />, title: t('why.3.title'), desc: t('why.3.desc') },
              { num: "4", icon: <Cpu className="w-5 h-5 text-accent" />, title: t('why.4.title'), desc: t('why.4.desc') },
            ].map((item) => (
              <div key={item.num} className="bg-card border border-card-border rounded-2xl p-6 card-heat-line hover:border-accent/35 transition-all duration-300 group">
                <div className="w-10 h-10 bg-accent/12 rounded-xl flex items-center justify-center mb-4 border border-accent/20 group-hover:bg-accent/22 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-sm font-black text-foreground mb-2 group-hover:text-accent transition-colors duration-300">{item.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES — Slide 3: 4 pillars */}
      <section id="services" className="py-32 w-full relative bg-background bg-grid-engineering">
        <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-primary to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">
              {language === 'sk' ? 'Čo robíme' : 'What We Do'}
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-[1.05]">
              {t('services.title')}
            </h2>
            <p className="text-brand-muted mt-4 text-base leading-relaxed max-w-lg">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative bg-card border border-card-border rounded-3xl p-8 flex flex-col justify-between overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.18)] transition-all duration-500">
              <div className="absolute top-0 left-0 w-64 h-64 heat-glow opacity-12 pointer-events-none rounded-full" />
              <span className="absolute -bottom-4 -right-3 text-[8rem] font-black text-accent/5 leading-none select-none pointer-events-none">01</span>
              <div className="relative">
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <Thermometer className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-3 leading-tight group-hover:text-accent transition-colors duration-300">{t('services.tech')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.tech.desc')}</p>
              </div>
              <div className="relative mt-6 flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.tech.tag1')}</span>
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.tech.tag2')}</span>
              </div>
            </div>

            <div className="relative bg-card border border-card-border rounded-3xl p-8 flex flex-col justify-between overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.18)] transition-all duration-500">
              <span className="absolute -bottom-4 -right-3 text-[8rem] font-black text-accent/5 leading-none select-none pointer-events-none">02</span>
              <div className="relative">
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-3 leading-tight group-hover:text-accent transition-colors duration-300">{t('services.legal')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.legal.desc')}</p>
              </div>
              <div className="relative mt-6 flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.legal.tag1')}</span>
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.legal.tag2')}</span>
              </div>
            </div>

            <div className="relative bg-card border border-card-border rounded-3xl p-8 flex flex-col justify-between overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.18)] transition-all duration-500">
              <span className="absolute -bottom-4 -right-3 text-[8rem] font-black text-accent/5 leading-none select-none pointer-events-none">03</span>
              <div className="relative">
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <ClipboardList className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-3 leading-tight group-hover:text-accent transition-colors duration-300">{t('services.finance')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.finance.desc')}</p>
              </div>
              <div className="relative mt-6 flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.finance.tag1')}</span>
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.finance.tag2')}</span>
              </div>
            </div>

            <div className="relative bg-card border border-card-border rounded-3xl p-8 flex flex-col justify-between overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.18)] transition-all duration-500">
              <span className="absolute -bottom-4 -right-3 text-[8rem] font-black text-accent/5 leading-none select-none pointer-events-none">04</span>
              <div className="relative">
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-3 leading-tight group-hover:text-accent transition-colors duration-300">{t('services.operations')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.operations.desc')}</p>
              </div>
              <div className="relative mt-6 flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.operations.tag1')}</span>
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.operations.tag2')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FINANCING MODELS — Slide 4 */}
      <section id="financing" className="py-28 relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blue-glow opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('financing.label')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">{t('financing.title')}</h2>
            <p className="text-brand-muted mt-4 max-w-2xl mx-auto text-base leading-relaxed">{t('financing.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {financingModels.map((m) => (
              <div
                key={m.model}
                className={`relative rounded-3xl p-7 flex flex-col justify-between border transition-all duration-300 group ${
                  m.highlight
                    ? 'bg-accent/10 border-accent/40 hover:border-accent shadow-heat'
                    : 'bg-card border-card-border card-heat-line hover:border-accent/35'
                }`}
              >
                {m.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-accent rounded-full text-[10px] font-black text-white uppercase tracking-wider whitespace-nowrap">
                    {language === 'sk' ? 'Najpopulárnejší' : 'Most Popular'}
                  </span>
                )}
                <div>
                  <div className="mb-4">
                    <div className="text-lg font-black text-foreground">{m.model}</div>
                    <div className="text-xs text-brand-muted font-medium">{m.label}</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-5 py-4 border-y border-white/8">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-brand-muted mb-0.5">{t('financing.invest')}</div>
                      <div className="text-sm font-black text-accent">{m.invest}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-brand-muted mb-0.5">{t('financing.saving')}</div>
                      <div className="text-sm font-black text-foreground">{m.saving}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-brand-muted mb-0.5">{t('financing.period')}</div>
                      <div className="text-sm font-black text-foreground">{m.period}</div>
                    </div>
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROCESS — Slide 7 */}
      <section className="py-28 relative bg-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-engineering" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('process.label')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">{t('process.title')}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {processSteps.map((step, i) => (
              <div key={i} className="flex gap-6 p-8 group">
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border-2 border-accent/40 bg-accent/10 flex items-center justify-center shrink-0 group-hover:border-accent group-hover:bg-accent/20 transition-all duration-300 z-10">
                    <span className="text-[10px] font-black text-accent">{step.num}</span>
                  </div>
                  {i < 2 && (
                    <div className="w-px flex-1 mt-3 bg-gradient-to-b from-accent/30 to-transparent min-h-[40px] hidden md:block" />
                  )}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    {step.icon}
                    <h3 className="text-base font-black text-foreground group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                    <span className="px-2 py-0.5 bg-accent/12 border border-accent/25 rounded-full text-[10px] font-bold text-accent">{step.badge}</span>
                  </div>
                  <p className="text-sm text-brand-muted leading-relaxed mt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. STATS + SAVINGS EXAMPLE — Slide 1 numbers + Slide 9 example */}
      <section id="numbers" className="py-28 md:py-40 bg-primary-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] heat-glow opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary-dark to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('stats.label')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight tracking-tight">
              {t('stats.title')}{' '}
              <span className="text-gradient-heat">{t('stats.title2')}</span>
            </h2>
            <p className="text-base md:text-lg text-brand-muted mt-6 max-w-2xl mx-auto leading-relaxed">
              {t('stats.subtitle')}
            </p>
          </div>

          {/* Stat cards — Slide 1 headline numbers: 40%, 0€, 20yr */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-20">
            {[
              { target: 40, suffix: t('stats.1.suffix'), label: t('stats.1.label'), unit: t('stats.1.unit') },
              { target: 0,  suffix: t('stats.2.suffix'), label: t('stats.2.label'), unit: t('stats.2.unit') },
              { target: 20, suffix: t('stats.3.suffix'), label: t('stats.3.label'), unit: t('stats.3.unit') },
            ].map((stat, i) => (
              <div key={i} className="bg-card/50 backdrop-blur-sm rounded-3xl p-10 border border-card-border hover:border-accent/35 transition-all duration-300 group">
                <div className="relative mb-3">
                  <div className="absolute inset-0 blur-2xl bg-accent/8 scale-75 group-hover:scale-100 transition-transform duration-500 pointer-events-none" />
                  <div className="relative text-5xl md:text-6xl font-black text-gradient-heat tracking-tighter">
                    <AnimatedCounter target={stat.target} suffix={stat.suffix} duration={2.2} />
                  </div>
                </div>
                <div className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-1">{stat.label}</div>
                <div className="text-brand-muted/70 text-sm">{stat.unit}</div>
              </div>
            ))}
          </div>

          {/* Savings example — Slide 9 */}
          <div className="bg-card/40 border border-card-border rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <span className="inline-block px-3 py-1 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent uppercase tracking-wider mb-5">
                {t('savings.badge')}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4 leading-tight">
                {t('savings.title')}
              </h3>
              <p className="text-brand-muted leading-relaxed text-sm mb-6">
                {t('savings.desc')}
              </p>
              <p className="text-xs text-brand-muted/60 leading-relaxed">
                {t('savings.note')}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { model: 'CAPEX', saving: language === 'sk' ? '46% úspora' : '46% savings', value: '457 000 €' },
                { model: 'EPC / GES', saving: language === 'sk' ? '25% úspora' : '25% savings', value: '246 500 €' },
                { model: 'Leasing', saving: language === 'sk' ? '13% úspora' : '13% savings', value: '127 000 €' },
                { model: 'PPA', saving: language === 'sk' ? '28% úspora' : '28% savings', value: '279 000 €' },
              ].map((item) => (
                <div key={item.model} className="bg-background/50 rounded-2xl p-5 border border-card-border hover:border-accent/30 transition-colors">
                  <div className="text-xs font-black uppercase tracking-wider text-accent mb-1">{item.model}</div>
                  <div className="text-xl font-black text-foreground mb-0.5">{item.value}</div>
                  <div className="text-xs text-brand-muted">{item.saving} · {t('savings.period')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHY HEAT CONTROL — Slide 10 */}
      <section className="py-28 relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('whyus.label')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight leading-[1.05] mb-4">
              {t('whyus.title')}
            </h2>
            <p className="text-brand-muted text-base leading-relaxed">
              {t('whyus.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyUsItems.map((item, i) => (
              <div key={i} className="bg-card border border-card-border rounded-2xl p-7 card-heat-line hover:border-accent/35 transition-all duration-300 group">
                <div className="w-10 h-10 bg-accent/12 rounded-xl flex items-center justify-center mb-4 border border-accent/20 group-hover:bg-accent/22 transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-sm font-black text-foreground mb-2 group-hover:text-accent transition-colors duration-300">{item.title}</h3>
                <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ — Slide 11 */}
      <section className="py-28 relative bg-background">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="relative w-full max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">FAQ</p>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-foreground tracking-tight">{t('faq.title')}</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">{t('faq.subtitle')}</p>
          </div>

          <Accordion
            items={[
              { id: "faq-1", title: t('faq.q1'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a1')}</p> },
              { id: "faq-2", title: t('faq.q2'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a2')}</p> },
              { id: "faq-3", title: t('faq.q3'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a3')}</p> },
              { id: "faq-4", title: t('faq.q4'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a4')}</p> },
              { id: "faq-5", title: t('faq.q5'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a5')}</p> },
              { id: "faq-6", title: t('faq.q6'), content: <p className="text-brand-muted text-sm leading-relaxed py-2">{t('faq.a6')}</p> },
            ]}
          />
        </div>
      </section>

      {/* 10. PRE-CONTACT CTA BANNER */}
      <section className="relative py-28 overflow-hidden bg-primary-dark">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 65% 50%, rgba(249,115,22,0.13) 0%, transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent opacity-50" />
        <svg className="absolute bottom-0 right-0 w-72 h-72 opacity-[0.07] pointer-events-none" viewBox="0 0 288 288" fill="none">
          {[50, 90, 130, 170, 210, 255].map((r) => (
            <path key={r} d={`M 288 288 m -${r} 0 a ${r} ${r} 0 0 0 ${r} -${r}`} stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
          ))}
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6">
            {language === 'sk' ? 'Prvý krok zadarmo' : 'First Step Is Free'}
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground tracking-tight leading-[1.0] mb-8">
            {language === 'sk' ? (
              <>Odpojte sa od CZT.<br /><span className="text-gradient-heat">Bez rizika.</span></>
            ) : (
              <>Disconnect from CZT.<br /><span className="text-gradient-heat">No Risk.</span></>
            )}
          </h2>
          <p className="text-brand-muted text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {language === 'sk'
              ? 'Bezplatné úvodné stretnutie. Konkrétne čísla. Žiadne záväzky.'
              : 'Free initial meeting. Concrete numbers. Zero commitment.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2.5 rounded-full text-white text-sm font-black px-10 py-5 transition-all duration-300 hover:scale-[1.04] active:scale-[0.97] bg-accent hover:bg-accent-dark shadow-heat hover:shadow-heat-lg tracking-wider uppercase"
            >
              {language === 'sk' ? 'Dohodnúť stretnutie' : 'Book a Meeting'}
              <ArrowRight className="w-4 h-4" />
            </a>

            <div className="text-brand-muted text-sm">
              <span className="opacity-70">{language === 'sk' ? 'Licencia NACE 35300 · Poistenie zodpovednosti 2 mil. €' : 'NACE 35300 License · €2M Liability Insurance'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 11. CONTACT — Slide 12 */}
      <section id="contact" className="py-28 border-t border-white/6 relative bg-primary-dark">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute right-0 top-0 w-[500px] h-full heat-glow opacity-12 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">
                {language === 'sk' ? 'Kontaktujte nás' : 'Get In Touch'}
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-tight">{t('contact.title')}</h2>
              <p className="text-brand-muted text-lg mb-12 leading-relaxed">{t('contact.subtitle')}</p>

              <div className="space-y-7">
                {[
                  { icon: <MapPin className="w-5 h-5 text-accent" />, label: t('contact.address.label'), content: <div className="text-foreground font-medium leading-relaxed">Tylova 1042/11<br />831 04 Bratislava<br />{t('contact.address.country')}</div> },
                  { icon: <Phone className="w-5 h-5 text-accent" />, label: t('contact.phone.label'), content: <a href="tel:+421917308267" className="text-xl font-bold text-foreground hover:text-accent transition-colors">+421 917 308 267</a> },
                  { icon: <Mail className="w-5 h-5 text-accent" />, label: t('contact.email.label'), content: <a href="mailto:szabo@heatcontrol.sk" className="text-base font-medium text-foreground hover:text-accent transition-colors">szabo@heatcontrol.sk</a> },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-accent/12 rounded-xl flex items-center justify-center shrink-0 border border-accent/20">{item.icon}</div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-brand-muted mb-1">{item.label}</div>
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-card-border rounded-3xl p-8 md:p-10">
              <h3 className="text-lg font-black text-foreground mb-6">
                {language === 'sk' ? 'Odoslať dopyt' : 'Send an Inquiry'}
              </h3>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-[0.15em] text-brand-muted">{t('contact.form.name')}</label>
                    <input type="text" placeholder={t('contact.form.name.placeholder')} className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-foreground placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent/50 transition-all text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-[0.15em] text-brand-muted">{t('contact.form.email')}</label>
                    <input type="email" placeholder={t('contact.form.email.placeholder')} className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-foreground placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent/50 transition-all text-sm" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.15em] text-brand-muted">{t('contact.form.type')}</label>
                  <select defaultValue="" className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent/50 transition-all appearance-none cursor-pointer text-sm">
                    <option value="" disabled className="bg-background">{t('contact.form.type.placeholder')}</option>
                    <option value="audit" className="bg-background">{t('contact.form.type.audit')}</option>
                    <option value="tender" className="bg-background">{t('contact.form.type.tender')}</option>
                    <option value="supervision" className="bg-background">{t('contact.form.type.supervision')}</option>
                    <option value="other" className="bg-background">{t('contact.form.type.other')}</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-[0.15em] text-brand-muted">{t('contact.form.message')}</label>
                  <textarea rows={4} placeholder={t('contact.form.message.placeholder')} className="w-full bg-background border border-card-border rounded-xl px-4 py-3 text-foreground placeholder:text-brand-muted/50 focus:outline-none focus:ring-2 focus:ring-accent/25 focus:border-accent/50 transition-all resize-none text-sm" />
                </div>
                <button type="submit" className="w-full mt-1 flex items-center justify-center gap-2.5 rounded-xl text-white text-sm font-black px-8 py-4 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] bg-accent hover:bg-accent-dark shadow-heat hover:shadow-heat-lg tracking-wide">
                  {t('contact.form.submit')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="pt-16 pb-10 border-t border-white/6 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
            <div className="col-span-2 md:col-span-1">
              <div className="font-black text-lg tracking-[0.15em] uppercase text-gradient-heat mb-3">Heat Control</div>
              <p className="text-brand-muted text-sm leading-relaxed mb-5">
                {language === 'sk'
                  ? 'Prechod z CZT na vlastný zdroj tepla s OZE. Bez vstupnej investície. Garantovaná úspora na 20 rokov.'
                  : 'Transition from district heating to renewable energy. Zero upfront investment. Guaranteed savings for 20 years.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-brand-muted">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {language === 'sk' ? 'Dostupní pre nové projekty' : 'Available for new projects'}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Služby' : 'Services'}</h4>
              <ul className="space-y-3">
                {[
                  t('services.tech'),
                  t('services.legal'),
                  t('services.finance'),
                  t('services.operations'),
                ].map((item) => (
                  <li key={item}>
                    <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm text-brand-muted hover:text-accent transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Informácie' : 'Info'}</h4>
              <ul className="space-y-3">
                {[
                  { label: language === 'sk' ? 'Prečo teraz?' : 'Why Now?', href: '#' },
                  { label: language === 'sk' ? 'Financovanie' : 'Financing', href: '#financing' },
                  { label: language === 'sk' ? 'Čísla' : 'Numbers', href: '#numbers' },
                  { label: 'FAQ', href: '#' },
                ].map((item) => (
                  <li key={item.label}>
                    <a href={item.href} onClick={(e) => { e.preventDefault(); document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm text-brand-muted hover:text-accent transition-colors">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Kontakt' : 'Contact'}</h4>
              <ul className="space-y-3 text-sm text-brand-muted">
                <li>Bratislava, {language === 'sk' ? 'Slovensko' : 'Slovakia'}</li>
                <li><a href="tel:+421917308267" className="hover:text-accent transition-colors">+421 917 308 267</a></li>
                <li><a href="mailto:szabo@heatcontrol.sk" className="hover:text-accent transition-colors">szabo@heatcontrol.sk</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-brand-muted/60">&copy; {new Date().getFullYear()} Heat Control s.r.o. · {t('footer.rights')}</p>
            <p className="text-xs text-brand-muted/40">Tylova 1042/11, 831 04 Bratislava</p>
          </div>
        </div>
      </footer>

    </main>
  );
}

export default App;
