import type { LangCode } from '@/config/languages';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalPageContent {
  title: string;
  description: string;
  sections: LegalSection[];
}

export interface LegalLocalePack {
  about: LegalPageContent;
  editorial: LegalPageContent;
  privacy: LegalPageContent;
  terms: LegalPageContent;
  contact: LegalPageContent;
}

export const LEGAL_CONTENT: Record<LangCode, LegalLocalePack> = {
  en: {
    about: {
      title: 'About YallaCalc',
      description: 'Learn how YallaCalc delivers multilingual calculators, live FX rates, and instant smart financial & health analysis.',
      sections: [
        {
          heading: 'Our Mission',
          body: 'YallaCalc is an independent, zero-clutter global calculator encyclopedia built to help individuals, creators, remote workers, and businesses make clearer everyday decisions across 8 languages.',
        },
        {
          heading: 'Live Verified Data & Privacy-First Compute',
          body: 'All interactive math runs locally inside your browser with zero server tracking of your personal numbers. Daily exchange rates are refreshed automatically via open.er-api.com and bundled directly into static edge pages.',
        },
        {
          heading: 'Built for MENA & Global Users',
          body: 'Alongside USD, EUR, GBP, BRL, INR, and JPY, YallaCalc natively models Egypt (EGP), Saudi Arabia (SAR), UAE (AED), and GCC regional scenarios.',
        },
      ],
    },
    editorial: {
      title: 'Editorial Policy & Calculation Methodology',
      description: 'Transparency on how YallaCalc formulas, FX sources, AI trend summaries, and smart insights are verified.',
      sections: [
        {
          heading: 'Standardized Mathematical Formulas',
          body: 'Financial calculators apply standard reducing-balance amortization and discrete/continuous compounding formulas. Health calculators implement WHO BMI thresholds and the Mifflin-St Jeor TDEE equation.',
        },
        {
          heading: 'Official Exchange Rates & Daily AI Briefs',
          body: 'Currency values are pulled daily from open.er-api.com. Economic trend briefs are structured using automated Gemini models grounded strictly in public market feeds and verified daily rates.',
        },
        {
          heading: 'No Paid Placement Bias',
          body: 'Calculator formulas, smart analysis verdicts, and AI token pricing comparisons are completely independent from advertising partners.',
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      description: 'YallaCalc privacy practices, local browser preferences, and third-party advertising cookies.',
      sections: [
        {
          heading: 'Zero Personal Calculation Storage',
          body: 'Numbers you type into YallaCalc (salaries, loan amounts, savings, health stats) never leave your device. Only your chosen light/dark theme and preferred language are stored locally in browser localStorage.',
        },
        {
          heading: 'Third-Party Advertising & Analytics',
          body: 'We may display ads through Google AdSense, Adsterra, or Monetag. Third-party vendors may use cookies to serve relevant ads based on prior visits. You can manage or disable cookies through your browser settings or Google Ads Settings.',
        },
        {
          heading: 'Static Edge Hosting',
          body: 'YallaCalc is served statically over Cloudflare Pages edge infrastructure for speed and security.',
        },
      ],
    },
    terms: {
      title: 'Terms of Service',
      description: 'Terms and educational disclaimer for using YallaCalc calculators and economic summaries.',
      sections: [
        {
          heading: 'Educational & Informational Use Only',
          body: 'All calculations, smart insights, FX conversions, and economic trends on YallaCalc are provided strictly for informational and educational planning purposes. They do not constitute licensed financial, tax, legal, or medical advice.',
        },
        {
          heading: 'Verify Before Transacting',
          body: 'Actual bank loan terms, remittance spreads, tax liabilities, and API provider pricing can vary by institution and jurisdiction. Always verify final quotes directly with your bank, tax advisor, or healthcare professional.',
        },
      ],
    },
    contact: {
      title: 'Contact YallaCalc',
      description: 'Reach the YallaCalc editorial and engineering team for feedback, partnerships, or corrections.',
      sections: [
        {
          heading: 'Direct Support & Corrections',
          body: 'Spotted an edge case, regional tax update, or translation refinement? Email our editorial team anytime at contact@yallacalc.com.',
        },
        {
          heading: 'Partnerships & Media',
          body: 'For API data collaborations or sponsored media inquiries, please write to contact@yallacalc.com with the subject line "YallaCalc Partnership".',
        },
      ],
    },
  },
  ar: {
    about: {
      title: 'عن يلا كالك (YallaCalc)',
      description: 'تعرف على موسوعة الحاسبات الذكية العالمية بـ 8 لغات وأسعار الصرف الحية والتحليل الذكي.',
      sections: [
        {
          heading: 'رسالتنا',
          body: 'يلا كالك (YallaCalc) موسوعة مستقلة وسريعة للحاسبات الذكية مصممة بأسلوب هادئ ومريح للعين، تساعد الأفراد والمستقلين وصناع المحتوى والشركات في اتخاذ قرارات مالية وصحية وتقنية أدق بـ 8 لغات عالمية.',
        },
        {
          heading: 'خصوصية كاملة وحسابات محلية فورية',
          body: 'جميع العمليات الحسابية تُنفذ فورياً داخل متصفحك دون إرسال بياناتك المالية أو أرقامك الشخصية لأي خادم. كما تُحدّث أسعار الصرف يومياً من المصدر الرسمي open.er-api.com.',
        },
        {
          heading: 'دعم أصيل لمصر والسعودية والخليج',
          body: 'صممنا قوالب مخصصة للجنيه المصري (EGP) والريال السعودي (SAR) والدرهم الإماراتي (AED) والدينار الكويتي (KWD) لتناسب ضرائب القيمة المضافة وشهادات الادخار والرواتب في المنطقة العربية إلى جانب العملات العالمية.',
        },
      ],
    },
    editorial: {
      title: 'سياسة التحرير ومنهجية الحساب',
      description: 'شفافية كاملة حول المعادلات المالية والصحية ومصادر أسعار الصرف والتحليل الذكي في YallaCalc.',
      sections: [
        {
          heading: 'معادلات علمية ومصرفية معتمدة',
          body: 'تعتمد حاسبات التمويل والقروض على معادلات الإطفاء المتناقص والفائدة المركبة القياسية، بينما تستخدم حاسبات الصحة معايير منظمة الصحة العالمية (WHO) ومعادلة Mifflin-St Jeor المعتمدة سريرياً.',
        },
        {
          heading: 'أسعار الصرف والاتجاهات اليومية',
          body: 'تُسحب أسعار الصرف آلياً كل يوم من واجهة open.er-api.com، وتُصاغ الملخصات الاقتصادية اليومية عبر نماذج Gemini بالاعتماد على البيانات الحية فقط دون أرقام وهمية.',
        },
        {
          heading: 'استقلالية تامة عن المعلنين',
          body: 'نتائج الحاسبات والتحليلات الذكية ومقارنات أسعار نماذج الذكاء الاصطناعي مستقلة تماماً ولا تتأثر بأي شبكات إعلانية.',
        },
      ],
    },
    privacy: {
      title: 'سياسة الخصوصية',
      description: 'كيف تحترم YallaCalc خصوصيتك، تخزين التفضيلات محلياً، واستخدام ملفات تعريف الارتباط للإعلانات.',
      sections: [
        {
          heading: 'عدم حفظ أرقامك المالية أو الصحية',
          body: 'كل الأرقام التي تدخلها (الراتب، قيمة القرض، السعرات، الأرباح) تبقى داخل جهازك فقط ولا يتم تخزينها على خوادمنا. يُحفظ اختيار اللغة والمظهر الليلي/النهاري فقط في localStorage.',
        },
        {
          heading: 'الإعلانات وملفات تعريف الارتباط',
          body: 'قد يستخدم شركاء الإعلان مثل Google AdSense أو Adsterra أو Monetag ملفات تعريف الارتباط لعرض إعلانات ملائمة. يمكنك تعطيل الكوكيز في أي وقت من إعدادات متصفحك.',
        },
        {
          heading: 'استضافة سريعة وآمنة',
          body: 'يتم تقديم الموقع كصفحات ثابتة فائقة السرعة عبر شبكة Cloudflare Pages العالمية.',
        },
      ],
    },
    terms: {
      title: 'الشروط والأحكام',
      description: 'شروط استخدام حاسبات YallaCalc وإخلاء المسؤولية التعليمية والمالية.',
      sections: [
        {
          heading: 'لأغراض التخطيط والتوعية فقط',
          body: 'تُقدّم جميع الحسابات والتحليلات الذكية وأسعار الصرف لأغراض التخطيط الشخصي والتثقيف فقط، ولا تُعد بديلاً عن الاستشارة المالية أو الضريبية أو الطبية المتخصصة.',
        },
        {
          heading: 'التحقق قبل التنفيذ البنكي أو التجاري',
          body: 'قد تختلف رسوم التحويل الفعلي أو شروط التمويل البنكي أو الضرائب المحلية من مؤسسة لأخرى؛ يرجى مراجعة الجهة المختصة قبل إبرام أي التزام مالي.',
        },
      ],
    },
    contact: {
      title: 'تواصل معنا',
      description: 'تواصل مع فريق تحرير وتطوير YallaCalc للملاحظات أو الاقتراحات أو الشراكات.',
      sections: [
        {
          heading: 'الدعم والملاحظات',
          body: 'لأي اقتراح لحاسبة جديدة أو تحديث ضريبي أو تحسين ترجمة، راسلنا مباشرة عبر البريد الإلكتروني: contact@yallacalc.com.',
        },
        {
          heading: 'الشراكات والإعلانات',
          body: 'للتعاون الإعلامي أو الرعايات المباشرة يرجى المراسلة على contact@yallacalc.com.',
        },
      ],
    },
  },
  es: {
    about: {
      title: 'Acerca de YallaCalc',
      description: 'Conoce cómo YallaCalc ofrece calculadoras inteligentes en 8 idiomas con tasas de cambio en vivo.',
      sections: [
        { heading: 'Nuestra Misión', body: 'YallaCalc es una enciclopedia global de calculadoras rápidas y claras para ayudar a tomar mejores decisiones en finanzas, divisas, economía de creadores, salud e IA.' },
        { heading: 'Privacidad Primero', body: 'Todos los cálculos se ejecutan en tu navegador sin enviar datos personales a servidores. Las tasas de cambio provienen diariamente de open.er-api.com.' },
      ],
    },
    editorial: {
      title: 'Política Editorial y Metodología',
      description: 'Transparencia sobre nuestras fórmulas financieras, sanitarias y fuentes de datos.',
      sections: [
        { heading: 'Fórmulas Estándar', body: 'Usamos amortización estándar, interés compuesto, criterios OMS de IMC y ecuación Mifflin-St Jeor para TDEE.' },
        { heading: 'Independencia Editorial', body: 'Nuestros análisis inteligentes son independientes de cualquier socio publicitario.' },
      ],
    },
    privacy: {
      title: 'Política de Privacidad',
      description: 'Cómo protege YallaCalc tu privacidad y gestiona cookies publicitarias.',
      sections: [
        { heading: 'Sin Almacenamiento de Datos Personales', body: 'Tus cálculos permanecen únicamente en tu dispositivo. Solo guardamos tema e idioma en localStorage.' },
        { heading: 'Publicidad de Terceros', body: 'Socios como Google AdSense, Adsterra o Monetag pueden usar cookies según tus preferencias del navegador.' },
      ],
    },
    terms: {
      title: 'Términos de Uso',
      description: 'Condiciones de uso y aviso educativo de YallaCalc.',
      sections: [
        { heading: 'Uso Informativo', body: 'Los resultados son estimaciones educativas y no sustituyen asesoría financiera, fiscal o médica profesional.' },
      ],
    },
    contact: {
      title: 'Contacto',
      description: 'Contacta al equipo editorial de YallaCalc.',
      sections: [
        { heading: 'Correo Directo', body: 'Escríbenos para sugerencias o correcciones a contact@yallacalc.com.' },
      ],
    },
  },
  fr: {
    about: {
      title: 'À propos de YallaCalc',
      description: 'Découvrez l’encyclopédie multilingue de calculateurs YallaCalc et ses taux de change quotidiens.',
      sections: [
        { heading: 'Notre Mission', body: 'YallaCalc propose 12 calculateurs haute précision en 8 langues pour la finance, les devises, les créateurs, la santé et les coûts IA.' },
        { heading: 'Calculs 100 % Locaux', body: 'Vos chiffres restent dans votre navigateur. Les taux quotidiens proviennent de open.er-api.com.' },
      ],
    },
    editorial: {
      title: 'Politique Éditoriale & Méthodologie',
      description: 'Méthodologie mathématique et sources officielles de YallaCalc.',
      sections: [
        { heading: 'Formules Vérifiées', body: 'Amortissement constant, intérêts composés, seuils OMS et équation Mifflin-St Jeor.' },
        { heading: 'Indépendance', body: 'Les diagnostics intelligents ne sont influencés par aucun annonceur.' },
      ],
    },
    privacy: {
      title: 'Politique de Confidentialité',
      description: 'Protection des données et gestion des cookies sur YallaCalc.',
      sections: [
        { heading: 'Zéro Collecte de Données Saisies', body: 'Aucune donnée financière ou de santé saisie n’est transmise à un serveur.' },
        { heading: 'Partenaires Publicitaires', body: 'Google AdSense, Adsterra ou Monetag peuvent utiliser des cookies conformément aux réglages de votre navigateur.' },
      ],
    },
    terms: {
      title: 'Conditions d’Utilisation',
      description: 'Cadre d’utilisation des outils de simulation YallaCalc.',
      sections: [
        { heading: 'Outils à Titre Informatif', body: 'Les résultats ne constituent pas un conseil financier, fiscal ou médical.' },
      ],
    },
    contact: {
      title: 'Contact',
      description: 'Contacter l’équipe YallaCalc.',
      sections: [
        { heading: 'Support Éditorial', body: 'Pour toute question ou suggestion : contact@yallacalc.com.' },
      ],
    },
  },
  de: {
    about: {
      title: 'Über YallaCalc',
      description: 'Erfahren Sie mehr über YallaCalc, tägliche Wechselkurse und unsere 8-sprachigen Präzisionsrechner.',
      sections: [
        { heading: 'Unsere Mission', body: 'YallaCalc bietet ruhige, werbefreundliche und hochpräzise Online-Rechner für Finanzen, Währungen, Creator, Gesundheit und KI-FinOps.' },
        { heading: 'Datenschutz durch Lokalberechnung', body: 'Alle Eingaben werden ausschließlich lokal im Browser berechnet; Wechselkurse kommen täglich von open.er-api.com.' },
      ],
    },
    editorial: {
      title: 'Redaktionsrichtlinien & Methodik',
      description: 'Transparenz zu Rechenformeln, Wechselkursdaten und KI-Analysen.',
      sections: [
        { heading: 'Anerkannte Formeln', body: 'Standardisierte Annuitäten-, Zinseszins-, WHO-BMI- und Mifflin-St-Jeor-Formeln.' },
        { heading: 'Unabhängigkeit', body: 'Alle Analysen bleiben strikt unabhängig von Werbepartnern.' },
      ],
    },
    privacy: {
      title: 'Datenschutzerklärung',
      description: 'Datenschutz und Cookie-Hinweise für YallaCalc.',
      sections: [
        { heading: 'Keine Speicherung von Eingaben', body: 'Eingegebene Beträge oder Gesundheitswerte verlassen Ihr Gerät nicht.' },
        { heading: 'Werbenetzwerke', body: 'Partner wie Google AdSense, Adsterra oder Monetag nutzen ggf. Cookies; Sie können dies im Browser steuern.' },
      ],
    },
    terms: {
      title: 'Nutzungsbedingungen',
      description: 'Haftungsausschluss und Nutzungsbedingungen von YallaCalc.',
      sections: [
        { heading: 'Nur zu Informationszwecken', body: 'Berechnungen ersetzen keine zugelassene Finanz-, Steuer- oder medizinische Beratung.' },
      ],
    },
    contact: {
      title: 'Kontakt',
      description: 'Kontaktieren Sie das YallaCalc-Team.',
      sections: [
        { heading: 'E-Mail-Kontakt', body: 'Schreiben Sie uns jederzeit an contact@yallacalc.com.' },
      ],
    },
  },
  pt: {
    about: {
      title: 'Sobre o YallaCalc',
      description: 'Conheça a enciclopédia multilíngue de calculadoras YallaCalc com câmbio atualizado diariamente.',
      sections: [
        { heading: 'Nossa Missão', body: 'O YallaCalc reúne 12 calculadoras precisas em 8 idiomas para finanças, câmbio, criadores, saúde e custos de IA.' },
        { heading: 'Cálculo Local e Privado', body: 'Seus valores são processados direto no navegador sem envio ao servidor. Cotações vêm de open.er-api.com.' },
      ],
    },
    editorial: {
      title: 'Política Editorial e Metodologia',
      description: 'Transparência sobre fórmulas e fontes oficiais do YallaCalc.',
      sections: [
        { heading: 'Fórmulas Padronizadas', body: 'Tabela Price, juros compostos, referências da OMS e fórmula Mifflin-St Jeor.' },
        { heading: 'Independência', body: 'Análises contextuais são totalmente independentes de anunciantes.' },
      ],
    },
    privacy: {
      title: 'Política de Privacidade',
      description: 'Práticas de privacidade e cookies de anúncios no YallaCalc.',
      sections: [
        { heading: 'Sem Coleta de Dados Pessoais', body: 'Salários, valores e medidas não são armazenados em nossos servidores.' },
        { heading: 'Publicidade', body: 'Redes como Google AdSense, Adsterra ou Monetag podem utilizar cookies controláveis no seu navegador.' },
      ],
    },
    terms: {
      title: 'Termos de Uso',
      description: 'Termos e aviso educativo do YallaCalc.',
      sections: [
        { heading: 'Caráter Informativo', body: 'Os resultados têm fins educativos e não substituem consultoria financeira, contábil ou médica.' },
      ],
    },
    contact: {
      title: 'Contato',
      description: 'Fale com a equipe do YallaCalc.',
      sections: [
        { heading: 'Atendimento Direto', body: 'Dúvidas, correções ou parcerias: contact@yallacalc.com.' },
      ],
    },
  },
  hi: {
    about: {
      title: 'YallaCalc के बारे में',
      description: 'जानें कि YallaCalc 8 भाषाओं में सटीक कैलकुलेटर और दैनिक FX दरें कैसे प्रदान करता है।',
      sections: [
        { heading: 'हमारा उद्देश्य', body: 'YallaCalc वित्त, मुद्रा, क्रिएटर आय, स्वास्थ्य और AI लागत के लिए 12 स्मार्ट कैलकुलेटर एक शांत और तेज़ इंटरफ़ेस में प्रदान करता है।' },
        { heading: 'गोपनीयता-प्रथम गणना', body: 'आपके सभी नंबर सीधे आपके ब्राउज़र में प्रोसेस होते हैं और विनिमय दरें प्रतिदिन open.er-api.com से अपडेट होती हैं।' },
      ],
    },
    editorial: {
      title: 'संपादकीय नीति और पद्धति',
      description: 'YallaCalc के फॉर्मूले और डेटा स्रोतों की पारदर्शिता।',
      sections: [
        { heading: 'मानक गणितीय सूत्र', body: 'ऋण EMI, चक्रवृद्धि ब्याज, WHO BMI और Mifflin-St Jeor समीकरण का उपयोग।' },
        { heading: 'स्वतंत्र विश्लेषण', body: 'हमारे स्मार्ट सुझाव किसी भी विज्ञापनदाता से प्रभावित नहीं होते।' },
      ],
    },
    privacy: {
      title: 'गोपनीयता नीति',
      description: 'YallaCalc की गोपनीयता और कुकी नीति।',
      sections: [
        { heading: 'कोई व्यक्तिगत डेटा संग्रह नहीं', body: 'आपका वेतन या स्वास्थ्य डेटा हमारे सर्वर पर नहीं जाता।' },
        { heading: 'विज्ञापन कुकीज़', body: 'Google AdSense, Adsterra या Monetag जैसी सेवाएँ कुकीज़ का उपयोग कर सकती हैं जिन्हें आप ब्राउज़र से नियंत्रित कर सकते हैं।' },
      ],
    },
    terms: {
      title: 'सेवा की शर्तें',
      description: 'YallaCalc उपयोग की शर्तें और अस्वीकरण।',
      sections: [
        { heading: 'केवल शैक्षिक और योजना उद्देश्य', body: 'सभी परिणाम अनुमान हैं और पेशेवर वित्तीय या चिकित्सीय सलाह का विकल्प नहीं हैं।' },
      ],
    },
    contact: {
      title: 'संपर्क करें',
      description: 'YallaCalc टीम से जुड़ें।',
      sections: [
        { heading: 'ईमेल सहायता', body: 'सुझाव या सुधार के लिए contact@yallacalc.com पर लिखें।' },
      ],
    },
  },
  ja: {
    about: {
      title: 'YallaCalcについて',
      description: '8言語対応のスマート計算ツールと日次為替インサイトを提供するYallaCalcの概要。',
      sections: [
        { heading: 'ミッション', body: 'YallaCalcは金融・為替・クリエイター収益・健康・AIコストの意思決定を静かで正確なUIで支援する多言語計算プラットフォームです。' },
        { heading: 'プライバシー重視のローカル処理', body: '入力された数値はすべてブラウザ内で完結しサーバーへ送信されません。為替レートはopen.er-api.comから毎日更新されます。' },
      ],
    },
    editorial: {
      title: '編集方針・計算ロジック',
      description: '数式基準・データソース・スマート解説の透明性について。',
      sections: [
        { heading: '国際標準の数式', body: '元利均等返済、複利公式、WHO BMI基準、Mifflin-St Jeor式を採用しています。' },
        { heading: '編集の独立性', body: '試算ロジックおよび分析コメントは広告主の影響を受けません。' },
      ],
    },
    privacy: {
      title: 'プライバシーポリシー',
      description: 'YallaCalcの個人情報保護および広告Cookieに関する方針。',
      sections: [
        { heading: '入力データの非保存', body: '年収や体格データ等の入力値が当社サーバーに保存されることはありません。言語・テーマ設定のみlocalStorageに保持されます。' },
        { heading: '第三者配信広告', body: 'Google AdSense・Adsterra・Monetag等の広告配信事業者がCookieを使用する場合があります。ブラウザ設定でいつでも管理可能です。' },
      ],
    },
    terms: {
      title: '利用規約',
      description: 'YallaCalcのご利用条件および免責事項。',
      sections: [
        { heading: '情報提供・試算目的', body: '計算結果は一般的な目安であり、専門的な投資助言・税務相談・医療診断に代わるものではありません。' },
      ],
    },
    contact: {
      title: 'お問い合わせ',
      description: 'YallaCalc編集部へのお問い合わせ窓口。',
      sections: [
        { heading: 'サポート・ご要望', body: '計算ロジックの要望や翻訳改善は contact@yallacalc.com までご連絡ください。' },
      ],
    },
  },
};
