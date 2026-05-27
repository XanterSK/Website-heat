import { createContext, useContext, useState, type ReactNode } from 'react';

export type Language = 'en' | 'sk';

export const translations = {
  en: {
    // Hero
    'hero.badge': 'CZT to Renewable Energy Transition',
    'hero.title.1': 'Take Control',
    'hero.title.2': 'of Your Heating.',
    'hero.subtitle': 'Transition from district heating to your own renewable energy system. Zero upfront investment. Guaranteed savings for 20 years.',
    'hero.cta': 'Free Consultation',

    // Trust marquee
    'trust.label': 'What We Deliver',
    'trust.esg': 'Up to 40% Heating Savings',
    'trust.tco': '€0 Upfront Investment (PPA)',
    'trust.audits': '75–95% Renewable Energy Share',
    'trust.urso': 'Fixed Price for 20 Years',
    'trust.operation': '98.5% Guaranteed Uptime',
    'trust.optimization': '4 Financing Models',

    // Why Now (Slide 2)
    'why.label': 'Why Act Now?',
    'why.title': 'The case for switching is stronger than ever.',
    'why.1.title': 'CZT Heating Price Surge',
    'why.1.desc': 'Average +35% over the last 5 years. Suppliers are signaling further increases.',
    'why.2.title': 'Regulation & Carbon Credits',
    'why.2.desc': 'EPBD 2024/1275 and ETS2 from 2027 will significantly increase operating costs for coal and gas heating plants.',
    'why.3.title': '2026 Grant Programs',
    'why.3.desc': 'Zelená domácnostiam for apartment buildings, Recovery Plan, EIB loans — the highest available volume in 10 years.',
    'why.4.title': 'Improved Renewable Technology',
    'why.4.desc': 'Heat pump COP 3.5+, photovoltaics below €1/Wp. Payback period has dropped below 7 years.',

    // Services (Slide 3)
    'services.title': 'Our Services',
    'services.subtitle': 'You disconnect from CZT and get your own renewable energy source. Without upfront investment. With guaranteed savings. For 20 years.',
    'services.tech': 'Technology & Disconnection',
    'services.tech.desc': 'Heat pump cascade, rooftop photovoltaics, BMS intelligent control, and backup boiler. We handle the full CZT disconnection including all permits and handover.',
    'services.tech.tag1': 'Heat Pump Cascade',
    'services.tech.tag2': 'PV + BMS',
    'services.legal': 'Legal Framework',
    'services.legal.desc': 'ÚRSO certification, owner vote facilitation, and municipal approval. We handle every legal step under §20 of Act 657/2004 — so you don\'t have to.',
    'services.legal.tag1': '§20 / Act 657/2004',
    'services.legal.tag2': 'ÚRSO Certificate',
    'services.finance': '4 Financing Models',
    'services.finance.desc': 'From classic CAPEX to PPA with zero upfront investment. Pay only for delivered heat — like your current CZT supplier, but 15–30% less.',
    'services.finance.tag1': 'CAPEX / EPC',
    'services.finance.tag2': 'Leasing / PPA',
    'services.operations': '20-Year Operation',
    'services.operations.desc': '24/7 BMS monitoring, preventive service twice a year, emergency response within 8 hours. Guaranteed uptime 98.5%. Your system — our full responsibility.',
    'services.operations.tag1': '24/7 Monitoring',
    'services.operations.tag2': '98.5% Uptime',

    // Financing models (Slide 4)
    'financing.label': 'Financing',
    'financing.title': '4 Financing Models',
    'financing.subtitle': 'We present all 4 models in the initial study — you choose based on your cashflow. Never one-size-fits-all.',
    'financing.invest': 'Investment',
    'financing.saving': 'Savings',
    'financing.period': 'Duration',
    'financing.model1': 'CAPEX',
    'financing.model1.label': 'Own Investment',
    'financing.model1.invest': '100%',
    'financing.model1.saving': '40–60%',
    'financing.model1.period': '—',
    'financing.model1.desc': 'Classic investment. Highest total savings. You own the equipment from day one.',
    'financing.model2': 'EPC / GES',
    'financing.model2.label': 'Guaranteed Savings',
    'financing.model2.invest': '€0',
    'financing.model2.saving': '20–30%',
    'financing.model2.period': '8–15 yr',
    'financing.model2.desc': 'We finance the investment. You pay only from actual savings. If we miss the guarantee, we cover the difference.',
    'financing.model3': 'Leasing',
    'financing.model3.label': 'Monthly Installment',
    'financing.model3.invest': '€0',
    'financing.model3.saving': '10–25%',
    'financing.model3.period': '5–15 yr',
    'financing.model3.desc': 'Equipment via leasing. Payments are 100% tax-deductible. After the term, the equipment is yours.',
    'financing.model4': 'PPA / HaaS',
    'financing.model4.label': 'Pay for Heat',
    'financing.model4.invest': '€0',
    'financing.model4.saving': '10–25%',
    'financing.model4.period': '15–20 yr',
    'financing.model4.desc': 'Pay only for delivered heat in €/MWh. Like your current district supplier — just less and with renewable energy.',

    // Process (Slide 7)
    'process.label': 'How It Works',
    'process.title': '4 Phases of Your Transition',

    // Stats (Slide 1 headline numbers)
    'stats.label': 'In Numbers',
    'stats.title': 'Three numbers.',
    'stats.title2': 'Our guarantee.',
    'stats.subtitle': 'The headline numbers from our offer — directly from the presentation we give every client.',
    'stats.1.suffix': '%',
    'stats.1.label': 'Annual Heating Savings',
    'stats.1.unit': 'CAPEX model — from €95/MWh CZT to significantly less',
    'stats.2.suffix': '€',
    'stats.2.label': 'Upfront Investment',
    'stats.2.unit': 'PPA model — you pay only for delivered heat',
    'stats.3.suffix': ' yr',
    'stats.3.label': 'Fixed Price & Service',
    'stats.3.unit': 'Guaranteed contractual heat price for the full term',

    // Savings example (Slide 9)
    'savings.badge': 'Savings Example',
    'savings.title': 'Apartment Building, 48 Units — Bratislava',
    'savings.desc': 'Annual consumption 600 MWh · Current CZT price €95/MWh. Savings over 15 years by financing model.',
    'savings.note': 'Figures are illustrative — exact values delivered in a paid study based on your building audit.',
    'savings.period': 'over 15 years',

    // Why HEAT CONTROL (Slide 10)
    'whyus.label': 'Why HEAT CONTROL',
    'whyus.title': 'Complete package. Single responsibility.',
    'whyus.subtitle': 'We are the only company in Slovakia offering a complete package — from legal analysis through CZT disconnection to 20-year operation under the PPA model.',
    'whyus.1.title': 'In-House Technical Expertise',
    'whyus.1.desc': 'HEAT CONTROL + sister company HVAC & BMS s.r.o. Complete MEP + intelligent building management under one roof.',
    'whyus.2.title': 'NACE 35300 License',
    'whyus.2.desc': 'Heat and cold supply — license for central systems. Unique among installation companies in Slovakia.',
    'whyus.3.title': 'Legal & Regulatory Support',
    'whyus.3.desc': 'We handle everything — ÚRSO certification, building permits, negotiations with the municipality and current CZT supplier.',
    'whyus.4.title': '4 Financing Models',
    'whyus.4.desc': 'From CAPEX to PPA with zero investment. You choose what fits your cashflow. Never one-size-fits-all.',
    'whyus.5.title': 'Renewable Energy Focus (75–95%)',
    'whyus.5.desc': 'We do not build gas boiler rooms where heat pumps and photovoltaics are viable.',
    'whyus.6.title': '20-Year Partnership',
    'whyus.6.desc': 'Our money is in the operation. Our financial motivation to keep the system in top shape is direct and aligned with yours.',

    // FAQ (Slide 11)
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'The most common questions from building managers and apartment owners considering the transition.',
    'faq.q1': 'This seems like too large an investment for us.',
    'faq.a1': 'With the PPA model, you invest nothing. You pay only for delivered heat — just like your current district heating supplier, but 15–30% less. No upfront capital required.',
    'faq.q2': 'What if the equipment fails?',
    'faq.a2': 'We guarantee 98.5% system availability with emergency service within 8 hours. A backup electric boiler ensures uninterrupted heating at all times — even during servicing.',
    'faq.q3': 'How do we obtain approval from apartment owners?',
    'faq.a3': 'We help prepare the owner meeting, provide per-apartment cost calculations, and present the business case. We achieve the required majority in 78% of cases.',
    'faq.q4': 'Can\'t a small company like yours fail?',
    'faq.a4': 'We carry €2M liability insurance, a bank performance guarantee, and a leasing partner agreement. The contract guarantees service continuity regardless of what happens to us.',
    'faq.q5': 'We received a cheaper offer from a competitor.',
    'faq.a5': 'Let\'s compare like-for-like. Typically the competitor\'s offer excludes 20-year operation, BMS, and legal services — a very different scope. We\'ll break it down together.',
    'faq.q6': 'What if we want to leave after 10 years?',
    'faq.a6': 'With PPA, you have a buyout option after 8 years at market price. With CAPEX or Leasing, the equipment is yours from day one — choose any provider you like.',

    // Contact (Slide 12)
    'contact.title': 'Start with a free consultation.',
    'contact.subtitle': 'We verify your disconnection eligibility and present first indicative figures. No commitment required.',
    'contact.address.label': 'Office Address',
    'contact.address.country': 'Slovakia',
    'contact.phone.label': 'Phone',
    'contact.email.label': 'Email',
    'contact.form.name': 'Full Name',
    'contact.form.name.placeholder': 'John Doe',
    'contact.form.email': 'Work Email',
    'contact.form.email.placeholder': 'john@company.com',
    'contact.form.type': 'Inquiry Type',
    'contact.form.type.placeholder': 'Select inquiry type...',
    'contact.form.type.audit': 'Technical-Economic Study (€1,500–4,500)',
    'contact.form.type.tender': 'PPA – Heating as a Service (€0 entry)',
    'contact.form.type.supervision': 'CZT Disconnection – CAPEX / EPC / Leasing',
    'contact.form.type.other': 'Other Inquiry',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell us about your building — size, current CZT supplier, annual consumption...',
    'contact.form.submit': 'Submit Inquiry',

    // Footer
    'footer.rights': 'All rights reserved.'
  },
  sk: {
    // Hero
    'hero.badge': 'Prechod z CZT na OZE',
    'hero.title.1': 'Slobodu vo vykurovaní',
    'hero.title.2': 'vašej budovy.',
    'hero.subtitle': 'Prechod z centrálneho zásobovania teplom na vlastný zdroj tepla s obnoviteľnými zdrojmi energie. Bez vstupnej investície. S garantovanou úsporou na 20 rokov.',
    'hero.cta': 'Bezplatná konzultácia',

    // Trust marquee
    'trust.label': 'Čo dodávame',
    'trust.esg': 'Až 40% úspora na teple',
    'trust.tco': '0€ vstupná investícia (PPA)',
    'trust.audits': '75–95% podiel OZE',
    'trust.urso': 'Pevná cena na 20 rokov',
    'trust.operation': '98,5% garantovaný uptime',
    'trust.optimization': '4 modely financovania',

    // Why Now (Slide 2)
    'why.label': 'Prečo riešiť vykurovanie teraz?',
    'why.title': 'Dôvody na prechod sú dnes silnejšie ako kedykoľvek predtým.',
    'why.1.title': 'Rast cien tepla z CZT',
    'why.1.desc': 'Priemerne +35% za posledných 5 rokov. Dodávatelia ďalší nárast avizujú.',
    'why.2.title': 'Regulácia a emisné povolky',
    'why.2.desc': 'EPBD 2024/1275 a ETS2 od roku 2027 výrazne zvýšia prevádzkové náklady uhoľných a plynových teplárení.',
    'why.3.title': 'Dotačné programy 2026',
    'why.3.desc': 'Zelená domácnostiam pre BD, Plán obnovy, EIB úvery — najvyšší objem za posledných 10 rokov.',
    'why.4.title': 'Zlepšená technológia OZE',
    'why.4.desc': 'COP tepelných čerpadiel 3,5+, FV za < 1€/Wp. Návratnosť klesla pod 7 rokov.',

    // Services (Slide 3)
    'services.title': 'Naše služby',
    'services.subtitle': 'Odpojíte sa od CZT a získate vlastný zdroj tepla s obnoviteľnými zdrojmi energie. Bez vstupnej investície. S garantovanou úsporou. Na 20 rokov.',
    'services.tech': 'Technológia a odpojenie',
    'services.tech.desc': 'Kaskáda tepelných čerpadiel, fotovoltika na streche, BMS inteligentné riadenie a záložný elektrokotol. Celé odpojenie od CZT zastrešíme vrátane stavebného povolenia a kolaudácie.',
    'services.tech.tag1': 'Kaskáda TČ',
    'services.tech.tag2': 'FV + BMS',
    'services.legal': 'Právne zastrešenie',
    'services.legal.desc': 'Osvedčenie ÚRSO, hlasovanie vlastníkov a záväzné stanovisko obce. Každý právny krok podľa §20 zák. 657/2004 zastrešíme sami — vy sa nemusíte o nič starať.',
    'services.legal.tag1': '§20 / Zák. 657/2004',
    'services.legal.tag2': 'Osvedčenie ÚRSO',
    'services.finance': '4 modely financovania',
    'services.finance.desc': 'Od klasického CAPEX až po PPA bez akejkoľvek vstupnej investície. Platíte iba za dodané teplo — tak ako dnes CZT, len o 15–30 % menej.',
    'services.finance.tag1': 'CAPEX / EPC',
    'services.finance.tag2': 'Leasing / PPA',
    'services.operations': '20 rokov prevádzky',
    'services.operations.desc': 'Monitoring 24/7 cez BMS, preventívny servis 2× ročne, havarijný zásah do 8 hodín. Garantovaný uptime 98,5 %. Váš systém — naša plná zodpovednosť.',
    'services.operations.tag1': '24/7 Monitoring',
    'services.operations.tag2': '98,5% Uptime',

    // Financing models (Slide 4)
    'financing.label': 'Financovanie',
    'financing.title': '4 modely financovania',
    'financing.subtitle': 'Pri úvodnej štúdii vám rozpracujeme VŠETKY 4 modely — vyberiete ten, ktorý najlepšie sedí vášmu cashflow. Nikdy nie one-size-fits-all.',
    'financing.invest': 'Investícia',
    'financing.saving': 'Úspora',
    'financing.period': 'Doba',
    'financing.model1': 'CAPEX',
    'financing.model1.label': 'Vlastná investícia',
    'financing.model1.invest': '100%',
    'financing.model1.saving': '40–60%',
    'financing.model1.period': '—',
    'financing.model1.desc': 'Klasická investícia. Najvyššia celková úspora, vy vlastníte zariadenie od prvého dňa.',
    'financing.model2': 'EPC / GES',
    'financing.model2.label': 'Garantovaná úspora',
    'financing.model2.invest': '0€',
    'financing.model2.saving': '20–30%',
    'financing.model2.period': '8–15 r.',
    'financing.model2.desc': 'Investíciu financujeme my. Platíte iba zo skutočných úspor. Ak nedosiahneme garantovanú úsporu, doplácame rozdiel.',
    'financing.model3': 'Leasing',
    'financing.model3.label': 'Mesačná splátka',
    'financing.model3.invest': '0€',
    'financing.model3.saving': '10–25%',
    'financing.model3.period': '5–15 r.',
    'financing.model3.desc': 'Zariadenie cez leasing. Splátky 100% daňovo uznateľný náklad. Po uplynutí je zariadenie vaše.',
    'financing.model4': 'PPA / HaaS',
    'financing.model4.label': 'Platba za teplo',
    'financing.model4.invest': '0€',
    'financing.model4.saving': '10–25%',
    'financing.model4.period': '15–20 r.',
    'financing.model4.desc': 'Platíte iba za dodané teplo v €/MWh. Ako u dodávateľa tepla — len za menej a s OZE.',

    // Process (Slide 7)
    'process.label': 'Ako to funguje',
    'process.title': '4 fázy prechodu na OZE',

    // Stats (Slide 1 headline numbers)
    'stats.label': 'V číslach',
    'stats.title': 'Tri čísla.',
    'stats.title2': 'Naše záruky.',
    'stats.subtitle': 'Kľúčové čísla z prezentácie, ktorú dávame každému klientovi — bez marketingového nafúknutia.',
    'stats.1.suffix': '%',
    'stats.1.label': 'Ročná úspora na teple',
    'stats.1.unit': 'Model CAPEX — z 95€/MWh CZT na výrazne menej',
    'stats.2.suffix': '€',
    'stats.2.label': 'Vstupná investícia',
    'stats.2.unit': 'Model PPA — platíte iba za dodané teplo',
    'stats.3.suffix': ' r.',
    'stats.3.label': 'Pevná cena a servis',
    'stats.3.unit': 'Garantovaná zmluvná cena tepla počas celej doby zmluvy',

    // Savings example (Slide 9)
    'savings.badge': 'Príkladová kalkulácia',
    'savings.title': 'Bytový dom, 48 bytov — Bratislava',
    'savings.desc': 'Ročná spotreba 600 MWh · Súčasná cena CZT 95 €/MWh. Úspora za 15 rokov podľa modelu financovania.',
    'savings.note': 'Čísla sú ilustračné — presné hodnoty dodáme v platenej štúdii podľa auditu vašej budovy.',
    'savings.period': 'za 15 rokov',

    // Why HEAT CONTROL (Slide 10)
    'whyus.label': 'Prečo HEAT CONTROL',
    'whyus.title': 'Kompletný balík. Jediná zodpovednosť.',
    'whyus.subtitle': 'Sme jediná firma v SR, ktorá ponúka kompletný balík od právnej analýzy cez odpojenie od CZT až po 20-ročnú prevádzku v modeli PPA.',
    'whyus.1.title': 'Vlastná technická expertíza',
    'whyus.1.desc': 'HEAT CONTROL + sesterská HVAC & BMS s.r.o. Kompletné TZB + inteligentné riadenie budovy pod jednou strechou.',
    'whyus.2.title': 'Licencia NACE 35300',
    'whyus.2.desc': 'Dodávka tepla a chladu — povolenie na centrálne systémy. Unikátna medzi montážnymi firmami.',
    'whyus.3.title': 'Právna a regulačná podpora',
    'whyus.3.desc': 'Zabezpečíme všetko — osvedčenie ÚRSO, stavebné povolenie, rokovanie s obcou aj dodávateľom CZT.',
    'whyus.4.title': '4 modely financovania',
    'whyus.4.desc': 'Od CAPEX po PPA bez investície. Vyberte si, čo sedí vášmu cashflow. Nikdy nie one-size-fits-all.',
    'whyus.5.title': 'Fokus na OZE (75–95%)',
    'whyus.5.desc': 'Nebudujeme plynové kotolne tam, kde sa dá inštalovať tepelné čerpadlo a fotovoltika.',
    'whyus.6.title': 'Dlhodobý vzťah 20 rokov',
    'whyus.6.desc': 'Naše peniaze sú v prevádzke. Motivácia držať systém v top kondícii je nám priamo finančná.',

    // FAQ (Slide 11)
    'faq.title': 'Najčastejšie otázky',
    'faq.subtitle': 'Najčastejšie otázky správcov budov a vlastníkov bytov pred rozhodnutím o odpojení od CZT.',
    'faq.q1': 'Je to príliš veľká investícia pre nás.',
    'faq.a1': 'V modeli PPA neinvestujete nič. Platíte iba za dodané teplo, tak ako dnes CZT – len o 15–30 % menej. Žiadny vstupný kapitál nie je potrebný.',
    'faq.q2': 'Čo ak zariadenie zlyhá?',
    'faq.a2': 'Garantujeme dostupnosť 98,5 % s havarijným servisom do 8 hodín. Záložný elektrokotol zabezpečí nepretržitú prevádzku — aj počas servisu.',
    'faq.q3': 'Ako dostaneme súhlas vlastníkov bytov?',
    'faq.a3': 'Pomôžeme s prípravou schôdze, kalkuláciou pre každý byt a prezentáciou. V 78 % prípadov dosiahneme potrebnú väčšinu.',
    'faq.q4': 'Nemôžete ako malá firma zlyhať?',
    'faq.a4': 'Máme poistenie zodpovednosti 2 mil. €, bankovú záruku plnenia a partnerstvo s leasingovkou. Zmluva zaručuje kontinuitu služieb bez ohľadu na to, čo sa stane.',
    'faq.q5': 'Dostali sme lacnejšiu ponuku od konkurencie.',
    'faq.a5': 'Porovnajme like-for-like. Väčšinou sa ukáže, že konkurencia ponúka iný obsah — bez 20-ročnej prevádzky, bez BMS, bez právneho zastrešenia. Spoločne to rozoberieme.',
    'faq.q6': 'Čo keď sa chceme po 10 rokoch odpojiť od vás?',
    'faq.a6': 'Pri PPA máte po 8 rokoch opciu odkupu za trhovú cenu. Pri CAPEX / Leasing je zariadenie vaše od prvého dňa — môžete si vybrať kohokoľvek iného.',

    // Contact (Slide 12)
    'contact.title': 'Začnite s bezplatným stretnutím.',
    'contact.subtitle': 'Bezplatne overíme možnosť odpojenia a predložíme prvé orientačné čísla. Bez záväzkov.',
    'contact.address.label': 'Sídlo spoločnosti',
    'contact.address.country': 'Slovensko',
    'contact.phone.label': 'Telefón',
    'contact.email.label': 'E-mail',
    'contact.form.name': 'Meno a priezvisko',
    'contact.form.name.placeholder': 'Jozef Novák',
    'contact.form.email': 'Pracovný e-mail',
    'contact.form.email.placeholder': 'jozef@firma.sk',
    'contact.form.type': 'Typ dopytu',
    'contact.form.type.placeholder': 'Vyberte typ dopytu...',
    'contact.form.type.audit': 'Technicko-ekonomická štúdia (1 500 – 4 500 €)',
    'contact.form.type.tender': 'PPA – Teplo ako služba (0€ vstup)',
    'contact.form.type.supervision': 'Odpojenie od CZT – CAPEX / EPC / Leasing',
    'contact.form.type.other': 'Iná požiadavka',
    'contact.form.message': 'Správa',
    'contact.form.message.placeholder': 'Popíšte vašu budovu — veľkosť, súčasný dodávateľ CZT, ročná spotreba...',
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
