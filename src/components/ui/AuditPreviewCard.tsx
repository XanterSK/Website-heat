import { useLanguage } from "@/lib/i18n";

const checkItems = {
  en: [
    "Heat consumption baseline established",
    "Distribution network analyzed",
    "URSO regulatory compliance verified",
    "TCO optimization roadmap delivered",
    "ESG alignment confirmed",
  ],
  sk: [
    "Stanovenie základne spotreby tepla",
    "Analýza distribučnej siete",
    "Overenie súladu s ÚRSO",
    "Vypracovanie plánu optimalizácie TCO",
    "Potvrdenie súladu s ESG",
  ],
};

const findings = {
  en: [
    { label: "Est. TCO Reduction", value: "↓ 32%", width: "32%" },
    { label: "Thermal Efficiency", value: "98%", width: "98%" },
  ],
  sk: [
    { label: "Odhadované zníženie TCO", value: "↓ 32%", width: "32%" },
    { label: "Tepelná efektivita", value: "98%", width: "98%" },
  ],
};

export function AuditPreviewCard() {
  const { language } = useLanguage();
  const items = checkItems[language];
  const fnd = findings[language];

  return (
    <div className="relative w-full max-w-[370px]">
      {/* Subtle second card behind for depth */}
      <div className="absolute -bottom-3 left-4 right-4 h-full bg-card border border-card-border rounded-3xl opacity-40" />
      <div className="absolute -bottom-1.5 left-2 right-2 h-full bg-card border border-card-border rounded-3xl opacity-60" />

      {/* Main card */}
      <div className="relative bg-card border border-card-border rounded-3xl overflow-hidden shadow-[0_0_60px_-15px_rgba(249,115,22,0.2)]">

        {/* Header */}
        <div className="px-5 py-4 border-b border-card-border bg-background/40">
          <div className="flex items-center justify-between mb-2">
            <span className="px-2.5 py-1 bg-accent/12 border border-accent/25 rounded-full text-[10px] font-black uppercase tracking-wider text-accent">
              {language === "sk" ? "Technický audit" : "Technical Audit"}
            </span>
            <span className="text-[10px] text-brand-muted/50 font-mono">2024 · BA</span>
          </div>
          <h3 className="text-sm font-black text-foreground leading-snug">
            {language === "sk" ? "Správa o energetickej efektívnosti" : "Energy Efficiency Report"}
          </h3>
          <p className="text-[11px] text-brand-muted mt-0.5">
            {language === "sk" ? "Rezidenčný komplex · Bratislava" : "Residential Complex · Bratislava"}
          </p>
        </div>

        {/* Checklist */}
        <div className="px-5 py-4 space-y-2.5 border-b border-card-border">
          {items.map((item, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-4 h-4 rounded-full bg-accent/15 border border-accent/35 flex items-center justify-center shrink-0 mt-0.5">
                <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                  <path d="M1 3l2 2 4-4" stroke="#f97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-[11.5px] text-brand-muted leading-snug">{item}</span>
            </div>
          ))}
        </div>

        {/* Key findings */}
        <div className="px-5 py-4 border-b border-card-border space-y-3.5">
          <div className="text-[9.5px] font-black uppercase tracking-[0.18em] text-brand-muted/50 mb-1">
            {language === "sk" ? "Kľúčové zistenia" : "Key Findings"}
          </div>
          {fnd.map((f, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-brand-muted">{f.label}</span>
                <span className="text-[13px] font-black text-accent">{f.value}</span>
              </div>
              <div className="h-1.5 bg-primary-light/40 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-blue via-accent-muted to-accent"
                  style={{ width: f.width }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0">
              <span className="text-[9px] font-black text-accent">HC</span>
            </div>
            <span className="text-[10px] font-bold text-brand-muted">Heat Control s.r.o.</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-brand-muted/50">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 1v4l2.5 2.5" stroke="#8aa4be" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="5" cy="5" r="4" stroke="#8aa4be" strokeWidth="1" opacity="0.5" />
            </svg>
            {language === "sk" ? "Overené & podpísané" : "Reviewed & Signed"}
          </div>
        </div>

      </div>
    </div>
  );
}
