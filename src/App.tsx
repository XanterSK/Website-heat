import { Marquee } from "./components/ui/Marquee";
import { Accordion } from "./components/ui/Accordion";
import { Navbar } from "./components/ui/Navbar";
import { AnimatedIntroHero } from "./components/ui/animated-intro-hero";
import { AnimatedCounter } from "./components/ui/AnimatedCounter";
import {
  Download,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  FileText,
  ArrowRight,
  Thermometer,
  ClipboardList,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

function App() {
  const { t, language } = useLanguage();

  const processSteps = language === 'sk'
    ? [
        { num: "01", title: "Energetický audit", desc: "Kompletná analýza spotreby a tepelných strát siete. Identifikácia kritických miest a potenciálu úspor.", icon: <Thermometer className="w-5 h-5 text-accent" /> },
        { num: "02", title: "Návrh riešenia", desc: "Odporúčania s merateľnými KPI a ROI projekciou. Výber optimálnych technológií a dodávateľov.", icon: <ClipboardList className="w-5 h-5 text-accent" /> },
        { num: "03", title: "Realizácia a dohľad", desc: "Technický dozor počas celého procesu rekonštrukcie. Kontrola kvality, termínov a rozpočtu.", icon: <ShieldCheck className="w-5 h-5 text-accent" /> },
        { num: "04", title: "Overenie výsledkov", desc: "Záverečný audit porovná skutočné úspory s plánom. Priebežný monitoring a optimalizácia.", icon: <Zap className="w-5 h-5 text-accent" /> },
      ]
    : [
        { num: "01", title: "Energy Audit", desc: "Full consumption and heat-loss analysis of the network. Identification of critical bottlenecks and savings potential.", icon: <Thermometer className="w-5 h-5 text-accent" /> },
        { num: "02", title: "Solution Design", desc: "Recommendations with measurable KPIs and ROI projection. Selection of optimal technologies and contractors.", icon: <ClipboardList className="w-5 h-5 text-accent" /> },
        { num: "03", title: "Implementation & Oversight", desc: "Technical supervision throughout the full reconstruction. Quality, deadline, and budget control.", icon: <ShieldCheck className="w-5 h-5 text-accent" /> },
        { num: "04", title: "Results Verification", desc: "Final audit benchmarks real savings against the plan. Continuous monitoring and optimization.", icon: <Zap className="w-5 h-5 text-accent" /> },
      ];

  return (
    <main className="min-h-[100svh] relative bg-background text-foreground overflow-x-hidden font-sans">

      <Navbar />

      {/* 1. HERO — video intro + static hero layer */}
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

      {/* 3. SERVICES — Bento grid */}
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
              {language === 'sk'
                ? 'Komplexné riešenia pre každú fázu životného cyklu vašej tepelnej sústavy.'
                : 'End-to-end solutions for every stage of your heating system lifecycle.'}
            </p>
          </div>

          {/* Bento: 1 large left + 2 stacked right */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Large featured card */}
            <div className="relative bg-card border border-card-border rounded-3xl p-10 flex flex-col justify-between overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_24px_80px_-12px_rgba(249,115,22,0.2)] transition-all duration-500 min-h-[420px]">
              <div className="absolute top-0 left-0 w-72 h-72 heat-glow opacity-15 pointer-events-none rounded-full" />
              <span className="absolute -bottom-6 -right-4 text-[10rem] font-black text-accent/5 leading-none select-none pointer-events-none">01</span>

              <div className="relative">
                <div className="w-14 h-14 bg-accent/12 rounded-2xl flex items-center justify-center mb-8 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <Thermometer className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-2xl font-black text-foreground mb-4 leading-tight group-hover:text-accent transition-colors duration-300">
                  {t('services.consultations')}
                </h3>
                <p className="text-brand-muted leading-relaxed text-sm max-w-sm">
                  {t('services.consultations.desc')}
                </p>
              </div>

              <div className="relative mt-8 flex gap-2 flex-wrap">
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.consultations.audit')}</span>
                <span className="px-3 py-1.5 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent">{t('services.consultations.esg')}</span>
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-brand-muted">URSO</span>
                <span className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-brand-muted">TCO</span>
              </div>
            </div>

            {/* Right column: 2 stacked */}
            <div className="flex flex-col gap-5">
              <div className="relative bg-card border border-card-border rounded-3xl p-8 overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.15)] transition-all duration-500 flex-1">
                <span className="absolute top-5 right-6 text-7xl font-black text-accent/5 leading-none select-none pointer-events-none">02</span>
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <ClipboardList className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-2 group-hover:text-accent transition-colors duration-300">{t('services.tender')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.tender.desc')}</p>
              </div>

              <div className="relative bg-card border border-card-border rounded-3xl p-8 overflow-hidden card-heat-line group hover:border-accent/45 hover:shadow-[0_16px_50px_-10px_rgba(249,115,22,0.15)] transition-all duration-500 flex-1">
                <span className="absolute top-5 right-6 text-7xl font-black text-accent/5 leading-none select-none pointer-events-none">03</span>
                <div className="w-12 h-12 bg-accent/12 rounded-xl flex items-center justify-center mb-5 border border-accent/20 group-hover:bg-accent/22 group-hover:scale-105 transition-all duration-300">
                  <ShieldCheck className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-black text-foreground mb-2 group-hover:text-accent transition-colors duration-300">{t('services.supervision')}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{t('services.supervision.desc')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PROCESS — How We Work */}
      <section className="py-28 relative bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] blue-glow opacity-30 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">
              {language === 'sk' ? 'Ako pracujeme' : 'How We Work'}
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground tracking-tight">
              {language === 'sk' ? 'Náš overený proces' : 'Our Proven Process'}
            </h2>
          </div>

          {/* Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {processSteps.map((step, i) => (
              <div key={i} className="flex gap-6 p-8 group">
                <div className="flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full border-2 border-accent/40 bg-accent/10 flex items-center justify-center shrink-0 group-hover:border-accent group-hover:bg-accent/20 transition-all duration-300 z-10">
                    <span className="text-[10px] font-black text-accent">{step.num}</span>
                  </div>
                  {/* Connector — only for first 2 in desktop (left col) */}
                  {i < 2 && (
                    <div className="w-px flex-1 mt-3 bg-gradient-to-b from-accent/30 to-transparent min-h-[40px] hidden md:block" />
                  )}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-2">
                    {step.icon}
                    <h3 className="text-base font-black text-foreground group-hover:text-accent transition-colors duration-300">{step.title}</h3>
                  </div>
                  <p className="text-sm text-brand-muted leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. STATS — Case Study */}
      <section id="case-study" className="py-28 md:py-40 bg-primary-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] heat-glow opacity-20 pointer-events-none" />
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-primary to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-primary-dark to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">{t('method.card.badge')}</p>
            <h2 className="text-4xl md:text-5xl font-black text-foreground leading-tight tracking-tight">
              {t('method.title.1')}{' '}
              <span className="text-gradient-heat">{t('method.title.2')}</span>
            </h2>
            <p className="text-base md:text-lg text-brand-muted mt-6 max-w-2xl mx-auto leading-relaxed">
              {t('method.subtitle')}
            </p>
          </div>

          {/* Stat cards with animated counters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-20">
            {[
              { target: 4, suffix: "+", label: t('method.stat1.label'), unit: t('method.stat1.unit') },
              { target: 300, suffix: "+", label: t('method.stat2.label'), unit: t('method.stat2.unit') },
              { target: 98, suffix: "%", label: t('method.stat3.label'), unit: t('method.stat3.unit') },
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

          {/* Featured project detail */}
          <div className="bg-card/40 border border-card-border rounded-3xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-accent/12 border border-accent/25 rounded-full text-xs font-bold text-accent uppercase tracking-wider mb-5">
                {language === 'sk' ? 'Pilotný projekt' : 'Pilot Project'}
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-foreground mb-4 leading-tight">
                {language === 'sk' ? 'Rezidenčný komplex — Bratislava' : 'Residential Complex — Bratislava'}
              </h3>
              <p className="text-brand-muted leading-relaxed text-sm">
                {language === 'sk'
                  ? 'Kompletná optimalizácia tepelného hospodárstva pre komplex 300+ bytov. Výsledok: 4 roky nepretržitej prevádzky s 98% tepelnou účinnosťou a merateľným znížením prevádzkových nákladov.'
                  : 'Full thermal management optimization for a 300+ unit complex. Result: 4+ years of continuous operation at 98% thermal efficiency with measurable reduction in operating costs.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: language === 'sk' ? 'Tepelná efektivita' : 'Thermal Efficiency', value: '98%', color: 'accent' },
                { label: language === 'sk' ? 'Nepretržitá prevádzka' : 'Continuous Operation', value: '4+ yr', color: 'accent' },
                { label: language === 'sk' ? 'Zníženie TCO' : 'TCO Reduction', value: '↓32%', color: 'brand-teal' },
                { label: language === 'sk' ? 'Bytových jednotiek' : 'Residential Units', value: '300+', color: 'brand-teal' },
              ].map((item, i) => (
                <div key={i} className="bg-background/50 rounded-2xl p-5 border border-card-border">
                  <div className={`text-2xl font-black mb-1 ${item.color === 'accent' ? 'text-accent' : 'text-brand-teal'}`}>
                    {item.value}
                  </div>
                  <div className="text-xs text-brand-muted font-medium leading-tight">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. COMPLIANCE */}
      <section id="standards" className="py-28 relative bg-primary">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="relative w-full max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">
              {language === 'sk' ? 'Dokumentácia' : 'Documentation'}
            </p>
            <h2 className="text-4xl md:text-5xl font-black mb-4 text-foreground tracking-tight">{t('compliance.title')}</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">{t('compliance.subtitle')}</p>
          </div>

          <Accordion
            items={[
              {
                id: "item-1",
                title: "Cenové rozhodnutie 2024",
                content: (
                  <div className="flex items-center justify-between p-4 border border-card-border bg-background/60 rounded-xl hover:border-accent/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-accent shrink-0" />
                      <div>
                        <div className="text-foreground font-semibold text-sm">{t('compliance.file1')}</div>
                        <div className="text-xs text-brand-muted mt-0.5">2.4 MB · {t('compliance.file1.date')}</div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-accent/10 rounded-full transition-colors group">
                      <Download className="w-5 h-5 text-brand-muted group-hover:text-accent transition-colors" />
                    </button>
                  </div>
                ),
              },
              {
                id: "item-2",
                title: "Štandardy kvality 2023",
                content: (
                  <div className="flex items-center justify-between p-4 border border-card-border bg-background/60 rounded-xl hover:border-accent/30 transition-colors">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-accent shrink-0" />
                      <div>
                        <div className="text-foreground font-semibold text-sm">{t('compliance.file2')}</div>
                        <div className="text-xs text-brand-muted mt-0.5">1.8 MB · {t('compliance.file2.date')}</div>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-accent/10 rounded-full transition-colors group">
                      <Download className="w-5 h-5 text-brand-muted group-hover:text-accent transition-colors" />
                    </button>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      {/* 7. PRE-CONTACT CTA BANNER */}
      <section className="relative py-28 overflow-hidden bg-primary-dark">
        {/* Radial heat sweep */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 65% 50%, rgba(249,115,22,0.13) 0%, transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-grid-engineering" />
        {/* Left orange accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-accent to-transparent opacity-50" />
        {/* Bottom-right arc decoration */}
        <svg className="absolute bottom-0 right-0 w-72 h-72 opacity-[0.07] pointer-events-none" viewBox="0 0 288 288" fill="none">
          {[50, 90, 130, 170, 210, 255].map((r) => (
            <path key={r} d={`M 288 288 m -${r} 0 a ${r} ${r} 0 0 0 ${r} -${r}`} stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" />
          ))}
        </svg>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-6">
            {language === 'sk' ? 'Nasledujúci krok' : 'Next Step'}
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground tracking-tight leading-[1.0] mb-8">
            {language === 'sk' ? (
              <>Znížte náklady.<br /><span className="text-gradient-heat">Dnes.</span></>
            ) : (
              <>Cut your costs.<br /><span className="text-gradient-heat">Today.</span></>
            )}
          </h2>
          <p className="text-brand-muted text-lg mb-12 max-w-xl mx-auto leading-relaxed">
            {language === 'sk'
              ? 'Bezplatná konzultácia. Konkrétne čísla. Žiadne záväzky.'
              : 'Free consultation. Concrete numbers. Zero commitment.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2.5 rounded-full text-white text-sm font-black px-10 py-5 transition-all duration-300 hover:scale-[1.04] active:scale-[0.97] bg-accent hover:bg-accent-dark shadow-heat hover:shadow-heat-lg tracking-wider uppercase"
            >
              {language === 'sk' ? 'Začať konzultáciu' : 'Start a Consultation'}
              <ArrowRight className="w-4 h-4" />
            </a>

            {/* Avatar social proof */}
            <div className="flex items-center gap-3 text-brand-muted text-sm">
              <div className="flex -space-x-2">
                {['JN', 'MK', 'PH', 'RV'].map((initials) => (
                  <div key={initials} className="w-9 h-9 rounded-full bg-primary border-2 border-accent/30 flex items-center justify-center text-[10px] font-black text-accent">
                    {initials}
                  </div>
                ))}
              </div>
              <span>{language === 'sk' ? '20+ spokojných klientov' : '20+ satisfied clients'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT */}
      <section id="contact" className="py-28 border-t border-white/6 relative bg-primary-dark">
        <div className="absolute inset-0 bg-grid-engineering" />
        <div className="absolute right-0 top-0 w-[500px] h-full heat-glow opacity-12 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — info */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent mb-4">
                {language === 'sk' ? 'Kontaktujte nás' : 'Get In Touch'}
              </p>
              <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-tight leading-tight">{t('contact.title')}</h2>
              <p className="text-brand-muted text-lg mb-12 leading-relaxed">{t('contact.subtitle')}</p>

              <div className="space-y-7">
                {[
                  { icon: <MapPin className="w-5 h-5 text-accent" />, label: t('contact.address.label'), content: <div className="text-foreground font-medium leading-relaxed">Tylova 1042/11<br />831 04 Bratislava<br />{t('contact.address.country')}</div> },
                  { icon: <Phone className="w-5 h-5 text-accent" />, label: t('contact.phone.label'), content: <a href="tel:+421918113689" className="text-xl font-bold text-foreground hover:text-accent transition-colors">+421 918 113 689</a> },
                  { icon: <Mail className="w-5 h-5 text-accent" />, label: t('contact.email.label'), content: <a href="mailto:info@heatcontrol.sk" className="text-base font-medium text-foreground hover:text-accent transition-colors">info@heatcontrol.sk</a> },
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

            {/* Right — form */}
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

      {/* 9. FOOTER */}
      <footer className="pt-16 pb-10 border-t border-white/6 bg-primary-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="font-black text-lg tracking-[0.15em] uppercase text-gradient-heat mb-3">Heat Control</div>
              <p className="text-brand-muted text-sm leading-relaxed mb-5">
                {language === 'sk'
                  ? 'Odborné TZB konzultácie, správa tendrov a stavebný dozor na Slovensku.'
                  : 'Expert MEP consultations, tender management and site supervision in Slovakia.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-brand-muted">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                {language === 'sk' ? 'Dostupní pre nové projekty' : 'Available for new projects'}
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Služby' : 'Services'}</h4>
              <ul className="space-y-3">
                {[
                  t('services.consultations'),
                  t('services.tender'),
                  t('services.supervision'),
                ].map((item) => (
                  <li key={item}>
                    <a href="#services" onClick={(e) => { e.preventDefault(); document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm text-brand-muted hover:text-accent transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Spoločnosť' : 'Company'}</h4>
              <ul className="space-y-3">
                {[
                  { label: t('method.card.badge'), href: '#case-study' },
                  { label: language === 'sk' ? 'Štandardy' : 'Standards', href: '#standards' },
                ].map((item) => (
                  <li key={item.href}>
                    <a href={item.href} onClick={(e) => { e.preventDefault(); document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" }); }} className="text-sm text-brand-muted hover:text-accent transition-colors">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground/40 mb-5">{language === 'sk' ? 'Kontakt' : 'Contact'}</h4>
              <ul className="space-y-3 text-sm text-brand-muted">
                <li>Bratislava, {language === 'sk' ? 'Slovensko' : 'Slovakia'}</li>
                <li><a href="tel:+421918113689" className="hover:text-accent transition-colors">+421 918 113 689</a></li>
                <li><a href="mailto:info@heatcontrol.sk" className="hover:text-accent transition-colors">info@heatcontrol.sk</a></li>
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
