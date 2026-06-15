import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  MessageSquare,
  Cpu,
  CalendarCheck,
  Database,
  Workflow,
  Building2,
  Landmark,
  HeartPulse,
  Signal,
  ShoppingCart,
  Map,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Zap,
  Globe,
  ShieldCheck,
  TrendingDown,
  Quote,
  Languages,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type Lang = 'ar' | 'en';

const T = {
  ar: {
    dir: 'rtl' as const,
    nav: {
      services: 'الخدمات',
      whyUs: 'لماذا نحن',
      industries: 'القطاعات',
      process: 'المنهجية',
      contact: 'تواصل معنا',
      cta: 'احجز استشارة',
    },
    hero: {
      badge: 'شريك التحول الرقمي للمؤسسات الرائدة',
      title1: 'الأتمتة الذكية',
      title2: 'بمقياس مؤسسي.',
      subtitle: 'نحن نبني مستقبل العمليات الرقمية في الأردن والمنطقة. من روبوتات المحادثة المتقدمة إلى أتمتة الإجراءات المعقدة.',
      cta1: 'ابدأ التحول الآن',
      cta2: 'اكتشف خدماتنا',
    },
    stats: [
      { value: '98%', label: 'دقة العمليات المؤتمتة' },
      { value: '10x', label: 'مضاعفة سرعة الإنجاز' },
      { value: '-60%', label: 'خفض في التكاليف التشغيلية' },
      { value: '24/7', label: 'جاهزية تشغيلية مستمرة' },
    ],
    services: {
      title: 'قدرات أتمتة',
      titleHighlight: 'لا حدود لها',
      subtitle: 'حلول تقنية مصممة خصيصاً لتلبية احتياجات السوق العربي والتعامل مع تعقيدات العمليات المؤسسية.',
      items: [
        { title: 'روبوتات واتساب الذكية', desc: 'أتمتة خدمة العملاء والمبيعات عبر القناة الأكثر استخداماً في المنطقة باستخدام الذكاء الاصطناعي.' },
        { title: 'المساعدون الافتراضيون', desc: 'وكلاء ذكاء اصطناعي مدربون على بيانات مؤسستك للرد على استفسارات العملاء والموظفين.' },
        { title: 'أنظمة الحجز الذكية', desc: 'أتمتة كاملة لعمليات الجدولة والمواعيد للقطاع الطبي والخدمي بدقة متناهية.' },
        { title: 'أتمتة CRM', desc: 'ربط وتزامن البيانات بين أنظمة إدارة علاقات العملاء بذكاء وسرعة لتقليل الجهد البشري.' },
        { title: 'أتمتة سير العمل', desc: 'تحويل العمليات الورقية واليدوية إلى مسارات رقمية سريعة وخالية من الأخطاء.' },
        { title: 'أنظمة المحتوى الذكية', desc: 'توليد وتحليل البيانات والنصوص لدعم اتخاذ القرار المؤسسي الفوري والموثوق.' },
      ],
    },
    whyUs: {
      title: 'لماذا',
      subtitle: 'نحن لا نقدم مجرد برمجيات، بل نقدم تحولاً جذرياً في كيفية عمل مؤسستك. تم بناء منصتنا لتلبي المتطلبات الصارمة لأكبر الكيانات في المنطقة.',
      items: [
        { title: 'تركيز على السوق العربي', desc: 'أنظمة مصممة لفهم اللهجات العربية والسياق المحلي بدقة فائقة.' },
        { title: 'نشر سريع وآمن', desc: 'ننتقل من الفكرة إلى التنفيذ في أسابيع، وليس أشهراً، مع أعلى معايير أمان البيانات.' },
        { title: 'دعم محلي مخصص', desc: 'فريق دعم فني في نفس المنطقة الزمنية يتحدث لغتك ومستعد للتدخل الفوري.' },
        { title: 'عائد استثمار مباشر', desc: 'حلولنا مصممة لخفض التكاليف التشغيلية فور إطلاقها في بيئة الإنتاج.' },
      ],
      perfTitle: 'مقارنة الأداء',
      perfItems: [
        { label: 'زمن الاستجابة للعملاء', value: '-95%', width: '95%' },
        { label: 'الإنتاجية التشغيلية', value: '+300%', width: '85%' },
        { label: 'دقة معالجة البيانات', value: '99.9%', width: '99%' },
      ],
    },
    industries: {
      title: 'قطاعات نخدمها',
      subtitle: 'خبرة عميقة في تطبيق الأتمتة الذكية لأكثر القطاعات حيوية وتعقيداً.',
      items: [
        { name: 'القطاع الحكومي' },
        { name: 'البنوك والمالية' },
        { name: 'الرعاية الصحية' },
        { name: 'الاتصالات' },
        { name: 'التجزئة والتجارة' },
        { name: 'العقارات' },
      ],
    },
    process: {
      title: 'منهجية',
      titleHighlight: 'صارمة',
      titleEnd: 'للتنفيذ',
      steps: [
        { step: '01', title: 'التحليل والاستشارة', desc: 'دراسة دقيقة لعمليات المؤسسة وتحديد فرص الأتمتة ذات العائد الأعلى.' },
        { step: '02', title: 'التصميم والهندسة', desc: 'هندسة معمارية للحل التقني متوافقة مع معايير الأمان المؤسسية والبيانات المحلية.' },
        { step: '03', title: 'التطوير والدمج', desc: 'بناء الأنظمة وربطها بسلاسة مع البنية التحتية الحالية (ERPs, CRMs).' },
        { step: '04', title: 'الإطلاق والدعم', desc: 'تدشين آمن ومراقب مع دعم فني مستمر وتدريب شامل للموظفين باللغة العربية.' },
      ],
    },
    testimonials: {
      title: 'الثقة التي تمنحنا إياها القيادات',
      items: [
        { quote: 'أتمتة خدمة العملاء عبر واتساب خفضت الضغط على مركز الاتصال بنسبة 60% في أول أسبوع. مستوى الدقة والفهم للسياق العربي استثنائي.', author: 'مدير الابتكار الرقمي', entity: 'بنك رائد في الأردن' },
        { quote: 'المنهجية التي تم بها دراسة عملياتنا وتصميم روبوتات المحادثة الداخلية كانت بمستوى شركات الاستشارات العالمية. شريك تقني يمكن الاعتماد عليه.', author: 'الرئيس التنفيذي للتكنولوجيا', entity: 'مجموعة اتصالات إقليمية' },
      ],
    },
    contact: {
      title: 'هل مؤسستك مستعدة للمستقبل؟',
      subtitle: 'تواصل مع خبرائنا اليوم لمناقشة كيف يمكن للأتمتة الذكية أن تحول مسار عملياتك بالكامل، تخفض التكاليف، وتمنحك ميزة تنافسية لا تضاهى.',
      waBtn: 'تواصل فوراً عبر واتساب',
      address: 'مجمع الملك حسين للأعمال، عمّان',
      formTitle: 'اطلب استشارة مجانية',
      name: 'الاسم الكامل',
      namePh: 'الاسم',
      email: 'البريد الإلكتروني المؤسسي',
      company: 'المؤسسة / الشركة',
      companyPh: 'اسم المؤسسة',
      message: 'طبيعة الاستفسار',
      messagePh: 'كيف يمكننا مساعدة مؤسستك؟',
      submit: 'إرسال الطلب',
    },
    footer: {
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الاستخدام',
    },
  },
  en: {
    dir: 'ltr' as const,
    nav: {
      services: 'Services',
      whyUs: 'Why Us',
      industries: 'Industries',
      process: 'Methodology',
      contact: 'Contact',
      cta: 'Book Consultation',
    },
    hero: {
      badge: 'Digital Transformation Partner for Leading Institutions',
      title1: 'Intelligent Automation',
      title2: 'at Institutional Scale.',
      subtitle: 'We build the future of digital operations in Jordan and the region — from advanced conversational AI to full enterprise workflow automation.',
      cta1: 'Start Your Transformation',
      cta2: 'Explore Services',
    },
    stats: [
      { value: '98%', label: 'Automated Process Accuracy' },
      { value: '10x', label: 'Faster Task Completion' },
      { value: '-60%', label: 'Operational Cost Reduction' },
      { value: '24/7', label: 'Continuous Operational Uptime' },
    ],
    services: {
      title: 'Automation Capabilities',
      titleHighlight: 'Without Limits',
      subtitle: 'Technology solutions purpose-built for the Arab market, engineered to handle the complexity of enterprise-grade operations.',
      items: [
        { title: 'WhatsApp AI Bots', desc: 'Automate customer service and sales through the most-used messaging channel in the region, powered by AI.' },
        { title: 'Virtual AI Assistants', desc: 'AI agents trained on your enterprise data to handle employee and customer queries around the clock.' },
        { title: 'Smart Booking Systems', desc: 'Full automation of scheduling and appointment management for healthcare and service sectors with precision.' },
        { title: 'CRM Automation', desc: 'Intelligent data sync across CRM systems to eliminate manual effort and accelerate customer workflows.' },
        { title: 'Workflow Automation', desc: 'Transform paper-based and manual processes into fast, error-free digital pipelines.' },
        { title: 'AI Content Systems', desc: 'Generate and analyze data and text to power instant, reliable institutional decision-making.' },
      ],
    },
    whyUs: {
      title: 'Why',
      subtitle: "We don't deliver software — we deliver a fundamental shift in how your institution operates. Our platform is built to meet the stringent requirements of the region's largest entities.",
      items: [
        { title: 'Arab Market Focus', desc: 'Systems designed to understand Arabic dialects and local context with superior accuracy.' },
        { title: 'Fast & Secure Deployment', desc: 'We move from concept to production in weeks, not months, with the highest data security standards.' },
        { title: 'Dedicated Local Support', desc: 'A technical support team in your timezone, speaking your language, ready to respond instantly.' },
        { title: 'Direct ROI', desc: 'Our solutions are engineered to cut operational costs from the moment they go live.' },
      ],
      perfTitle: 'Performance Benchmarks',
      perfItems: [
        { label: 'Customer Response Time', value: '-95%', width: '95%' },
        { label: 'Operational Productivity', value: '+300%', width: '85%' },
        { label: 'Data Processing Accuracy', value: '99.9%', width: '99%' },
      ],
    },
    industries: {
      title: 'Industries We Serve',
      subtitle: 'Deep expertise in deploying intelligent automation across the most vital and complex sectors.',
      items: [
        { name: 'Government & Public Sector' },
        { name: 'Banking & Finance' },
        { name: 'Healthcare' },
        { name: 'Telecommunications' },
        { name: 'Retail & Commerce' },
        { name: 'Real Estate' },
      ],
    },
    process: {
      title: 'A Rigorous',
      titleHighlight: 'Execution',
      titleEnd: 'Methodology',
      steps: [
        { step: '01', title: 'Analysis & Consulting', desc: 'A precise study of your institution\'s operations to identify the highest-ROI automation opportunities.' },
        { step: '02', title: 'Design & Architecture', desc: 'Technical solution architecture aligned with enterprise security standards and local data requirements.' },
        { step: '03', title: 'Development & Integration', desc: 'Build and seamlessly connect systems with your existing infrastructure (ERPs, CRMs).' },
        { step: '04', title: 'Launch & Support', desc: 'Safe, monitored go-live with continuous technical support and comprehensive Arabic-language staff training.' },
      ],
    },
    testimonials: {
      title: 'Trust Earned from Leadership',
      items: [
        { quote: 'Automating customer service via WhatsApp reduced pressure on our call center by 60% in the first week. The accuracy and understanding of Arabic context is exceptional.', author: 'Director of Digital Innovation', entity: 'Leading Bank in Jordan' },
        { quote: "The methodology used to study our operations and design internal chatbots was on par with global consulting firms. A technical partner you can truly rely on.", author: 'Chief Technology Officer', entity: 'Regional Telecom Group' },
      ],
    },
    contact: {
      title: 'Is Your Institution Ready for the Future?',
      subtitle: 'Connect with our experts today to discuss how intelligent automation can transform your operations, reduce costs, and give you an unmatched competitive advantage.',
      waBtn: 'Contact Us via WhatsApp',
      address: 'King Hussein Business Park, Amman',
      formTitle: 'Request a Free Consultation',
      name: 'Full Name',
      namePh: 'Your Name',
      email: 'Corporate Email',
      company: 'Institution / Company',
      companyPh: 'Company Name',
      message: 'Nature of Inquiry',
      messagePh: 'How can we help your institution?',
      submit: 'Send Request',
    },
    footer: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
  },
};

const serviceIcons = [MessageSquare, Bot, CalendarCheck, Database, Workflow, Cpu];
const whyIcons = [Globe, Zap, ShieldCheck, TrendingDown];
const industryIcons = [Landmark, Building2, HeartPulse, Signal, ShoppingCart, Map];

function smoothScroll(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Home() {
  const [lang, setLang] = useState<Lang>('ar');
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = T[lang];
  const isRtl = lang === 'ar';

  const toggleLang = useCallback(() => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  }, []);

  const handleNavClick = useCallback((id: string) => {
    smoothScroll(id);
    setMobileOpen(false);
  }, []);

  return (
    <div
      className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans"
      dir={t.dir}
    >
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Cpu className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight uppercase text-white font-mono">
              JordanAI <span className="text-primary">Auto</span>
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <button onClick={() => handleNavClick('services')} className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
              {t.nav.services}
            </button>
            <button onClick={() => handleNavClick('why-us')} className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
              {t.nav.whyUs}
            </button>
            <button onClick={() => handleNavClick('industries')} className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
              {t.nav.industries}
            </button>
            <button onClick={() => handleNavClick('process')} className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
              {t.nav.process}
            </button>
            <button onClick={() => handleNavClick('contact')} className="hover:text-primary transition-colors cursor-pointer bg-transparent border-none">
              {t.nav.contact}
            </button>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleLang}
              data-testid="button-toggle-lang"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-sm font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all bg-transparent cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <Button
              variant="default"
              className="font-bold bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={() => handleNavClick('contact')}
              data-testid="button-nav-cta"
            >
              {t.nav.cta}
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleLang}
              data-testid="button-toggle-lang-mobile"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/10 text-xs font-medium text-muted-foreground hover:text-primary hover:border-primary/40 transition-all bg-transparent cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setMobileOpen(prev => !prev)}
              data-testid="button-hamburger"
              className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center text-white hover:border-primary/40 hover:text-primary transition-all bg-transparent cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-white/5 bg-background/95 backdrop-blur-xl"
              data-testid="mobile-menu"
            >
              <div className="container mx-auto px-6 py-4 flex flex-col gap-1">
                {[
                  { id: 'services', label: t.nav.services },
                  { id: 'why-us', label: t.nav.whyUs },
                  { id: 'industries', label: t.nav.industries },
                  { id: 'process', label: t.nav.process },
                  { id: 'contact', label: t.nav.contact },
                ].map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: isRtl ? 16 : -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(item.id)}
                    className="w-full text-start px-4 py-3 rounded-xl text-base font-medium text-muted-foreground hover:text-primary hover:bg-white/[0.04] transition-all bg-transparent border-none cursor-pointer"
                    data-testid={`mobile-nav-${item.id}`}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <div className="pt-2 border-t border-white/5 mt-2">
                  <Button
                    className="w-full h-12 font-bold bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => handleNavClick('contact')}
                    data-testid="button-mobile-cta"
                  >
                    {t.nav.cta}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-bg.png"
            alt="Amman Cityscape"
            className="w-full h-full object-cover opacity-30 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 data-grid-bg opacity-20" />
        </div>

        <div className="container relative z-10 mx-auto px-6">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                {t.hero.badge}
              </div>

              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] text-white mb-6">
                {t.hero.title1} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {t.hero.title2}
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button
                  size="lg"
                  className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={() => smoothScroll('contact')}
                  data-testid="button-hero-cta1"
                >
                  {t.hero.cta1}
                  {isRtl ? <ChevronLeft className="mr-2 h-5 w-5" /> : <ChevronRight className="ml-2 h-5 w-5" />}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-14 px-8 text-lg border-white/10 hover:bg-white/5"
                  onClick={() => smoothScroll('services')}
                  data-testid="button-hero-cta2"
                >
                  {t.hero.cta2}
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-y border-white/5 bg-white/[0.02] relative z-10 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-x-reverse divide-white/5">
            {t.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-5xl font-mono font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 relative scroll-mt-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              {t.services.title} <span className="text-primary">{t.services.titleHighlight}</span>
            </h2>
            <p className="text-lg text-muted-foreground">{t.services.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.services.items.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative p-8 rounded-2xl bg-card border border-card-border glow-border hover:bg-white/[0.02] transition-colors overflow-hidden"
                  data-testid={`card-service-${i}`}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-32 bg-white/[0.01] border-y border-white/5 relative scroll-mt-20">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                {t.whyUs.title} <span className="text-primary font-mono tracking-tight uppercase">JordanAI</span>?
              </h2>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">{t.whyUs.subtitle}</p>

              <div className="space-y-6">
                {t.whyUs.items.map((feature, i) => {
                  const Icon = whyIcons[i];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="mt-1">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                        <p className="text-muted-foreground">{feature.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-[80px]" />
              <div className="relative bg-card border border-white/10 rounded-3xl p-8 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
                <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/5 pb-4">{t.whyUs.perfTitle}</h3>

                <div className="space-y-6">
                  {t.whyUs.perfItems.map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white">{item.label}</span>
                        <span className="text-primary font-mono">{item.value}</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: item.width }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 + i * 0.2 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-32 scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t.industries.title}</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.industries.subtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
            {t.industries.items.map((industry, i) => {
              const Icon = industryIcons[i];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="group flex flex-col items-center justify-center p-8 lg:p-12 rounded-2xl bg-card border border-white/5 hover:border-primary/30 hover:bg-white/[0.02] transition-all cursor-pointer"
                  data-testid={`card-industry-${i}`}
                >
                  <Icon className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors mb-6" />
                  <span className="text-xl font-bold text-white text-center">{industry.name}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-32 relative overflow-hidden bg-white/[0.01] border-y border-white/5 scroll-mt-20">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 data-grid-bg opacity-10 pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden border border-white/10 glow-border group">
              <img
                src="/abstract-data.png"
                alt="Data Visualization"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/80 via-transparent to-transparent" />
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
                {t.process.title} <span className="text-primary">{t.process.titleHighlight}</span> {t.process.titleEnd}
              </h2>

              <div className="space-y-8">
                {t.process.steps.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 relative"
                  >
                    {i !== t.process.steps.length - 1 && (
                      <div className="absolute top-10 bottom-[-20px] right-[21px] w-[2px] bg-white/5" />
                    )}
                    <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-card border border-primary/30 flex items-center justify-center font-mono text-xl font-bold text-primary">
                      {item.step}
                    </div>
                    <div className="pb-8">
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">{t.testimonials.title}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {t.testimonials.items.map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 lg:p-10 rounded-2xl bg-card border border-white/5 relative"
                data-testid={`card-testimonial-${i}`}
              >
                <Quote className="absolute top-8 left-8 w-12 h-12 text-white/5 rotate-180" />
                <p className="text-xl text-white leading-relaxed mb-8 relative z-10">"{test.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <UserIcon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-white">{test.author}</div>
                    <div className="text-sm text-primary">{test.entity}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / CTA Section */}
      <section id="contact" className="py-32 relative border-t border-white/5 scroll-mt-20">
        <div className="absolute inset-0 bg-primary/5 data-grid-bg" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.contact.title}</h2>
              <p className="text-xl text-muted-foreground mb-10">{t.contact.subtitle}</p>

              <div className="space-y-6 mb-12">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div className="font-mono text-xl" dir="ltr">+962 7 9000 0000</div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div className="font-mono text-xl" dir="ltr">enterprise@jordanai.com</div>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 rounded-full bg-card border border-white/10 flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-lg">{t.contact.address}</div>
                </div>
              </div>

              <Button
                size="lg"
                className="h-16 px-8 w-full sm:w-auto text-xl font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white border-0 shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)] transition-all"
                data-testid="button-whatsapp"
              >
                <MessageSquare className="mr-2 h-6 w-6" />
                {t.contact.waBtn}
              </Button>
            </div>

            <div className="bg-card border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
              <h3 className="text-2xl font-bold text-white mb-8 relative z-10">{t.contact.formTitle}</h3>

              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">{t.contact.name}</label>
                  <Input
                    placeholder={t.contact.namePh}
                    className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary"
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">{t.contact.email}</label>
                  <Input
                    type="email"
                    placeholder="name@company.com"
                    className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary"
                    dir="ltr"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">{t.contact.company}</label>
                  <Input
                    placeholder={t.contact.companyPh}
                    className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary"
                    data-testid="input-company"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">{t.contact.message}</label>
                  <Textarea
                    placeholder={t.contact.messagePh}
                    className="min-h-[120px] bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary resize-none"
                    data-testid="textarea-message"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground"
                  data-testid="button-submit"
                >
                  {t.contact.submit}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-white/5 py-12 relative z-10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Cpu className="text-primary w-6 h-6" />
            <span className="font-bold text-lg text-white font-mono uppercase tracking-tight">JordanAI Auto</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-primary transition-colors">{t.footer.terms}</a>
          </div>
          <div className="text-sm text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} JordanAI Automation. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

function UserIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
