import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'en' | 'sk';

export const translations = {
  en: {
    // Hero
    'hero.badge': 'Modern MEP Engineering & Consulting',
    'hero.title.1': 'Optimizing Building Energy & ',
    'hero.title.2': 'Thermal Efficiency.',
    'hero.subtitle': 'We protect your investments. Expert MEP consultations, tender management, and site supervision for large-scale real estate.',
    'hero.cta': 'Discuss Your Project',

    // Trust
    'trust.label': 'Trusted Expertise',
    'trust.esg': 'ESG Compliance',
    'trust.tco': 'TCO Reduction',
    'trust.audits': 'Technical Audits',
    'trust.urso': 'URSO Price Decisions',
    'trust.operation': '4+ Years Continuous Operation',
    'trust.optimization': 'Energy Optimization',

    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive solutions ensuring peak efficiency and cost-protection at every stage of your building\'s lifecycle.',
    'services.consultations': 'Technical Consultations',
    'services.consultations.desc': 'Strategic advice evaluating energy efficiency, navigating complex legal standards, and engineering sustainable, long-term operational strategies.',
    'services.consultations.audit': 'Energy Audits',
    'services.consultations.esg': 'ESG Alignment',
    'services.tender': 'Tender Management',
    'services.tender.desc': 'Transparent contractor selection and strict budget protection to guarantee you get the best value without compromising on quality or deadlines.',
    'services.supervision': 'Site Supervision',
    'services.supervision.desc': 'Rigorous quality assurance during all phases of HVAC and MEP installations. We are your eyes on the ground.',
    'services.supervision.badge': 'Quality Assurance',

    // Methodology
    'method.title.1': 'Data-Driven.',
    'method.title.2': 'Proven Excellence.',
    'method.subtitle': 'We prioritize deep expertise to deliver bespoke engineering methodologies. The numbers speak for themselves.',
    'method.card.badge': 'Featured Case Study',
    'method.card.title': 'Pilot Project Excellence',
    'method.stat1.label': 'Operation Status',
    'method.stat1.value': '4 Years Continuous Operation',
    'method.stat1.number': '4+',
    'method.stat1.unit': 'Years Continuous Operation',
    'method.stat2.label': 'Scale',
    'method.stat2.value': 'Large Residential Complex (300+ units)',
    'method.stat2.number': '300+',
    'method.stat2.unit': 'Managed Residential Units',
    'method.stat3.label': 'Result',
    'method.stat3.value': 'Maximized Thermal Efficiency',
    'method.stat3.number': '98%',
    'method.stat3.unit': 'Thermal Efficiency Achieved',

    // Compliance
    'compliance.title': 'Legislative & Quality Standards',
    'compliance.subtitle': 'Access essential documentation, updated compliance guidelines, and our formal quality assurances.',
    'compliance.file1': 'URSO_Rozhodnutie_2024.pdf',
    'compliance.file1.date': 'Updated Jan 2024',
    'compliance.file2': 'Standardy_Kvality_Teplo_2023.pdf',
    'compliance.file2.date': 'Updated Dec 2023',

    // Contact
    'contact.title': 'Let\'s discuss your facility needs.',
    'contact.subtitle': 'Contact us today for a robust technical audit or to secure reliable oversight for your upcoming MEP tender.',
    'contact.address.label': 'Office Address',
    'contact.address.country': 'Slovakia',
    'contact.phone.label': 'Phone Inquiry',
    'contact.email.label': 'Email Details',
    'contact.form.name': 'Full Name',
    'contact.form.name.placeholder': 'John Doe',
    'contact.form.email': 'Work Email',
    'contact.form.email.placeholder': 'john@company.com',
    'contact.form.type': 'Project Type',
    'contact.form.type.placeholder': 'Select consultation type...',
    'contact.form.type.audit': 'Technical Energy Audit',
    'contact.form.type.tender': 'Tender Management',
    'contact.form.type.supervision': 'Site Supervision',
    'contact.form.type.other': 'Other Inquiry',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell us about your facility or required optimizations...',
    'contact.form.submit': 'Submit Inquiry',

    // Footer
    'footer.rights': 'All rights reserved.'
  },
  sk: {
    // Hero
    'hero.badge': 'Moderné TZB inžinierstvo a poradenstvo',
    'hero.title.1': 'Optimalizácia energetickej a ',
    'hero.title.2': 'tepelnej efektívnosti.',
    'hero.subtitle': 'Chránime vaše investície. Odborné TZB konzultácie, správa tendrov a stavebný dozor pre rozsiahle projekty nehnuteľností.',
    'hero.cta': 'Prekonzultovať projekt',

    // Trust
    'trust.label': 'Overená odbornosť',
    'trust.esg': 'Súlad s ESG',
    'trust.tco': 'Zníženie TCO',
    'trust.audits': 'Technické audity',
    'trust.urso': 'Cenové rozhodnutia ÚRSO',
    'trust.operation': '4+ roky nepretržitej prevádzky',
    'trust.optimization': 'Energetická optimalizácia',

    // Services
    'services.title': 'Naše služby',
    'services.subtitle': 'Komplexné riešenia zabezpečujúce maximálnu efektivitu a ochranu nákladov v každej fáze životného cyklu vašej budovy.',
    'services.consultations': 'Technické konzultácie',
    'services.consultations.desc': 'Strategické poradenstvo pri hodnotení energetickej náročnosti, zorientovaní sa v zložitých právnych normách a návrhu udržateľných, dlhodobých prevádzkových stratégií.',
    'services.consultations.audit': 'Energetické audity',
    'services.consultations.esg': 'Zosúladenie s ESG',
    'services.tender': 'Správa tendrov',
    'services.tender.desc': 'Transparentný výber dodávateľov a prísna ochrana rozpočtu. Získajte najlepšiu hodnotu bez kompromisov v kvalite alebo termínoch.',
    'services.supervision': 'Stavebný dozor',
    'services.supervision.desc': 'Prísne sledovanie a manažment kvality počas všetkých fáz inštalácií HVAC a TZB. Sme vašimi očami na stavbe.',
    'services.supervision.badge': 'Dohľad nad kvalitou',

    // Methodology
    'method.title.1': 'Založené na dátach.',
    'method.title.2': 'Overená dokonalosť.',
    'method.subtitle': 'Využívame naše hlboké odborné znalosti pre návrh technických stratégií na mieru. Zabezpečené výsledky.',
    'method.card.badge': 'Prípadová štúdia',
    'method.card.title': 'Výsledky pilotného projektu',
    'method.stat1.label': 'Stav prevádzky',
    'method.stat1.value': '4 roky nepretržitej prevádzky',
    'method.stat1.number': '4+',
    'method.stat1.unit': 'Roky nepretržitej prevádzky',
    'method.stat2.label': 'Rozsah',
    'method.stat2.value': 'Rozsiahly rezidenčný komplex (300+ bytov)',
    'method.stat2.number': '300+',
    'method.stat2.unit': 'Spravovaných bytových jednotiek',
    'method.stat3.label': 'Výsledok',
    'method.stat3.value': 'Maximalizovaná tepelná efektívnosť',
    'method.stat3.number': '98%',
    'method.stat3.unit': 'Dosiahnutá tepelná efektívnosť',

    // Compliance
    'compliance.title': 'Legislatívne normy a štandardy kvality',
    'compliance.subtitle': 'Získajte prístup k dokumentácii, aktualizovaným usmerneniam a našim formálnym osvedčeniam kvality.',
    'compliance.file1': 'URSO_Rozhodnutie_2024.pdf',
    'compliance.file1.date': 'Aktualizované Jan. 2024',
    'compliance.file2': 'Standardy_Kvality_Teplo_2023.pdf',
    'compliance.file2.date': 'Aktualizované Dec. 2023',

    // Contact
    'contact.title': 'Prediskutujme potreby vášho projektu.',
    'contact.subtitle': 'Kontaktujte nás pre zabezpečenie technického auditu alebo spoľahlivého dohľadu nad vaším nadchádzajúcim TZB výberovým konaním.',
    'contact.address.label': 'Sídlo spoločnosti',
    'contact.address.country': 'Slovensko',
    'contact.phone.label': 'Telefonický dopyt',
    'contact.email.label': 'E-mail',
    'contact.form.name': 'Meno a priezvisko',
    'contact.form.name.placeholder': 'Jozef Novák',
    'contact.form.email': 'Pracovný e-mail',
    'contact.form.email.placeholder': 'jozef@firma.sk',
    'contact.form.type': 'Typ projektu',
    'contact.form.type.placeholder': 'Vyberte typ konzultácie...',
    'contact.form.type.audit': 'Technický energetický audit',
    'contact.form.type.tender': 'Správa tendrov / Výberové konanie',
    'contact.form.type.supervision': 'Stavebný dozor',
    'contact.form.type.other': 'Iná požiadavka',
    'contact.form.message': 'Správa',
    'contact.form.message.placeholder': 'Popíšte váš projekt alebo požadované služby...',
    'contact.form.submit': 'Odoslať dopyt',

    // Footer
    'footer.rights': 'Všetky práva vyhradené.'
  }
};

type TranslationKey = keyof typeof translations.en;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('sk');

  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
