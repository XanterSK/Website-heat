import { ShimmerButton } from "./components/ui/ShimmerButton";
import { Marquee } from "./components/ui/Marquee";
import { Accordion } from "./components/ui/Accordion";
import { Navbar } from "./components/ui/Navbar";
import { AnimatedIntroHero } from "./components/ui/animated-intro-hero";
import { Download, CheckCircle2, Mail, MapPin, Phone, FileText, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

function App() {
  const { t } = useLanguage();

  return (
    <main className="min-h-[100svh] relative bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary/20">
      
      <Navbar />

      {/* 1. HERO SECTION (GSAP Animated) */}
      <AnimatedIntroHero 
        heroHeading={`${t('hero.title.1')} ${t('hero.title.2')}`} 
        heroDescription={t('hero.subtitle')} 
      />

      {/* 2. TRUST & SOCIAL PROOF */}
      <section className="relative py-12 border-y border-warm-200 bg-warm-50">
        <div className="max-w-7xl mx-auto mb-6 px-6 text-center">
          <p className="text-sm font-semibold tracking-widest text-zinc-400 uppercase">{t('trust.label')}</p>
        </div>
        <Marquee className="py-4" pauseOnHover>
          {[
            t('trust.esg'),
            t('trust.tco'),
            t('trust.audits'),
            t('trust.urso'),
            t('trust.operation'),
            t('trust.optimization'),
          ].map((text, i) => (
            <div key={i} className="flex items-center space-x-3 mx-8 opacity-70 hover:opacity-100 transition-opacity duration-300">
              <CheckCircle2 className="text-primary w-5 h-5" />
              <span className="text-xl font-semibold text-zinc-700 tracking-wide">{text}</span>
            </div>
          ))}
        </Marquee>
      </section>

      {/* 3. OUR SERVICES — Clean border-separated rows */}
      <section id="services" className="py-32 w-full relative bg-grid-engineering">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-4">What We Do</p>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-900">{t('services.title')}</h2>
          </div>

          {/* Service Row 1 — Consultations */}
          <div className="service-row border-t border-zinc-300 py-10 md:py-14 pr-10 flex flex-col md:flex-row gap-6 md:gap-0 cursor-pointer group">
            <div className="md:w-1/3 flex items-start gap-4">
              <span className="text-xs font-mono text-zinc-400 mt-1">01</span>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 group-hover:text-primary transition-colors duration-300">{t('services.consultations')}</h3>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-zinc-500 leading-relaxed text-lg mb-6 max-w-xl">
                {t('services.consultations.desc')}
              </p>
              <div className="flex gap-3 flex-wrap">
                <span className="px-3 py-1.5 border border-zinc-300 text-xs font-medium uppercase tracking-wider text-zinc-600">{t('services.consultations.audit')}</span>
                <span className="px-3 py-1.5 border border-zinc-300 text-xs font-medium uppercase tracking-wider text-zinc-600">{t('services.consultations.esg')}</span>
              </div>
            </div>
          </div>

          {/* Service Row 2 — Tender Management */}
          <div className="service-row border-t border-zinc-300 py-10 md:py-14 pr-10 flex flex-col md:flex-row gap-6 md:gap-0 cursor-pointer group">
            <div className="md:w-1/3 flex items-start gap-4">
              <span className="text-xs font-mono text-zinc-400 mt-1">02</span>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 group-hover:text-primary transition-colors duration-300">{t('services.tender')}</h3>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-zinc-500 leading-relaxed text-lg max-w-xl">
                {t('services.tender.desc')}
              </p>
            </div>
          </div>

          {/* Service Row 3 — Supervision */}
          <div className="service-row border-t border-b border-zinc-300 py-10 md:py-14 pr-10 flex flex-col md:flex-row gap-6 md:gap-0 cursor-pointer group">
            <div className="md:w-1/3 flex items-start gap-4">
              <span className="text-xs font-mono text-zinc-400 mt-1">03</span>
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-900 group-hover:text-primary transition-colors duration-300">{t('services.supervision')}</h3>
            </div>
            <div className="md:w-2/3 md:pl-12">
              <p className="text-zinc-500 leading-relaxed text-lg max-w-xl">
                {t('services.supervision.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DARK CASE STUDY — Massive Stats */}
      <section id="case-study" className="py-28 md:py-36 bg-zinc-950 relative overflow-hidden">
        {/* Subtle grid overlay on dark */}
        <div 
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Section header */}
          <div className="mb-20">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-4">{t('method.card.badge')}</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
              {t('method.title.1')}<br />
              <span className="text-primary">{t('method.title.2')}</span>
            </h2>
            <p className="text-xl text-zinc-500 mt-6 max-w-xl leading-relaxed">
              {t('method.subtitle')}
            </p>
          </div>

          {/* Massive Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-zinc-800">
            {/* Stat 1 */}
            <div className="py-12 md:py-16 md:pr-12 border-b md:border-b-0 md:border-r border-zinc-800">
              <div className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary tracking-tight leading-none mb-4">
                {t('method.stat1.number')}
              </div>
              <div className="text-sm font-medium uppercase tracking-widest text-zinc-500 mb-1">{t('method.stat1.label')}</div>
              <div className="text-lg text-zinc-300">{t('method.stat1.unit')}</div>
            </div>

            {/* Stat 2 */}
            <div className="py-12 md:py-16 md:px-12 border-b md:border-b-0 md:border-r border-zinc-800">
              <div className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary tracking-tight leading-none mb-4">
                {t('method.stat2.number')}
              </div>
              <div className="text-sm font-medium uppercase tracking-widest text-zinc-500 mb-1">{t('method.stat2.label')}</div>
              <div className="text-lg text-zinc-300">{t('method.stat2.unit')}</div>
            </div>

            {/* Stat 3 */}
            <div className="py-12 md:py-16 md:pl-12">
              <div className="text-6xl md:text-7xl lg:text-8xl font-bold text-primary tracking-tight leading-none mb-4">
                {t('method.stat3.number')}
              </div>
              <div className="text-sm font-medium uppercase tracking-widest text-zinc-500 mb-1">{t('method.stat3.label')}</div>
              <div className="text-lg text-zinc-300">{t('method.stat3.unit')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COMPLIANCE & CLIENT RESOURCES */}
      <section id="standards" className="py-32 w-full max-w-4xl mx-auto px-6 bg-grid-engineering">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-zinc-900">{t('compliance.title')}</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">{t('compliance.subtitle')}</p>
        </div>

        <Accordion 
          items={[
            {
              id: "item-1",
              title: "Cenové rozhodnutie 2024",
              content: (
                <div className="flex items-center justify-between p-4 border border-zinc-300">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-zinc-900 font-medium">{t('compliance.file1')}</div>
                      <div className="text-xs text-zinc-400">2.4 MB • {t('compliance.file1.date')}</div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-warm-100 transition-colors group">
                    <Download className="w-5 h-5 text-zinc-400 group-hover:text-primary" />
                  </button>
                </div>
              )
            },
            {
              id: "item-2",
              title: "Štandardy kvality 2023",
              content: (
                <div className="flex items-center justify-between p-4 border border-zinc-300">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-primary" />
                    <div>
                      <div className="text-zinc-900 font-medium">{t('compliance.file2')}</div>
                      <div className="text-xs text-zinc-400">1.8 MB • {t('compliance.file2.date')}</div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-warm-100 transition-colors group">
                    <Download className="w-5 h-5 text-zinc-400 group-hover:text-primary" />
                  </button>
                </div>
              )
            }
          ]}
        />
      </section>

      {/* 6. CONTACT — Brutalist Form */}
      <section id="contact" className="py-24 border-t border-zinc-300 relative bg-warm-200/40 bg-grid-engineering">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              <div>
                 <p className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-4">Get In Touch</p>
                 <h2 className="text-4xl font-bold text-zinc-900 mb-6">{t('contact.title')}</h2>
                 <p className="text-zinc-500 text-lg mb-12">
                   {t('contact.subtitle')}
                 </p>

                 <div className="space-y-8">
                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 border border-zinc-300 flex items-center justify-center shrink-0 text-primary">
                          <MapPin className="w-5 h-5" />
                       </div>
                       <div>
                          <div className="text-sm text-zinc-400 font-medium mb-1">{t('contact.address.label')}</div>
                          <div className="text-zinc-800">Tylova 1042/11<br/>831 04 Bratislava<br/>{t('contact.address.country')}</div>
                       </div>
                    </div>

                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 border border-zinc-300 flex items-center justify-center shrink-0 text-primary">
                          <Phone className="w-5 h-5" />
                       </div>
                       <div>
                          <div className="text-sm text-zinc-400 font-medium mb-1">{t('contact.phone.label')}</div>
                          <a href="tel:+421918113689" className="text-xl font-semibold text-zinc-800 hover:text-primary transition-colors">+421 918 113 689</a>
                       </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                       <div className="w-10 h-10 border border-zinc-300 flex items-center justify-center shrink-0 text-primary">
                          <Mail className="w-5 h-5" />
                       </div>
                       <div>
                          <div className="text-sm text-zinc-400 font-medium mb-1">{t('contact.email.label')}</div>
                          <a href="mailto:info@heatcontrol.sk" className="text-lg text-zinc-800 hover:text-primary transition-colors">info@heatcontrol.sk</a>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Brutalist Form — no card wrapper */}
              <div>
                 <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('contact.form.name')}</label>
                          <input type="text" placeholder={t('contact.form.name.placeholder')} className="w-full bg-transparent border border-zinc-400 rounded-sm px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-primary transition-colors" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('contact.form.email')}</label>
                          <input type="email" placeholder={t('contact.form.email.placeholder')} className="w-full bg-transparent border border-zinc-400 rounded-sm px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-primary transition-colors" />
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('contact.form.type')}</label>
                       <select defaultValue="" className="w-full bg-transparent border border-zinc-400 rounded-sm px-4 py-3 text-zinc-900 focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                          <option value="" disabled className="text-zinc-400">{t('contact.form.type.placeholder')}</option>
                          <option value="audit">{t('contact.form.type.audit')}</option>
                          <option value="tender">{t('contact.form.type.tender')}</option>
                          <option value="supervision">{t('contact.form.type.supervision')}</option>
                          <option value="other">{t('contact.form.type.other')}</option>
                       </select>
                    </div>

                    <div className="space-y-2">
                       <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">{t('contact.form.message')}</label>
                       <textarea rows={4} placeholder={t('contact.form.message.placeholder')} className="w-full bg-transparent border border-zinc-400 rounded-sm px-4 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-primary transition-colors resize-none" />
                    </div>

                    <ShimmerButton className="w-full mt-2" type="submit">
                       {t('contact.form.submit')} <ArrowRight className="w-4 h-4 inline ml-2" />
                    </ShimmerButton>
                 </form>
              </div>

           </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-zinc-300 text-center text-sm text-zinc-400 bg-zinc-950">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-bold text-zinc-300 tracking-widest uppercase">Heat Control</div>
            <p className="text-zinc-500">&copy; {new Date().getFullYear()} Heat Control s.r.o. {t('footer.rights')}</p>
         </div>
      </footer>
    </main>
  );
}

export default App;
