import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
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
  ArrowLeft,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  Zap,
  Globe,
  ShieldCheck,
  TrendingDown,
  Quote
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <Cpu className="text-primary-foreground w-5 h-5" />
            </div>
            <span className="font-bold text-xl tracking-tight uppercase text-white font-mono">
              JordanAI <span className="text-primary">Auto</span>
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors">الخدمات</a>
            <a href="#why-us" className="hover:text-primary transition-colors">لماذا نحن</a>
            <a href="#industries" className="hover:text-primary transition-colors">القطاعات</a>
            <a href="#process" className="hover:text-primary transition-colors">المنهجية</a>
            <a href="#contact" className="hover:text-primary transition-colors">تواصل معنا</a>
          </div>
          <Button variant="default" className="font-bold bg-primary text-primary-foreground hover:bg-primary/90">
            احجز استشارة
          </Button>
        </div>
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
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                شريك التحول الرقمي للمؤسسات الرائدة
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] text-white mb-6">
                الأتمتة الذكية <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  بمقياس مؤسسي.
                </span>
              </h1>
              
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
                نحن نبني مستقبل العمليات الرقمية في الأردن والمنطقة. 
                من روبوتات المحادثة المتقدمة إلى أتمتة الإجراءات المعقدة.
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-4">
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground">
                  ابدأ التحول الآن
                  <ChevronLeft className="mr-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/10 hover:bg-white/5">
                  اكتشف خدماتنا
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
            {[
              { value: "98%", label: "دقة العمليات المؤتمتة" },
              { value: "10x", label: "مضاعفة سرعة الإنجاز" },
              { value: "-60%", label: "خفض في التكاليف التشغيلية" },
              { value: "24/7", label: "جاهزية تشغيلية مستمرة" }
            ].map((stat, i) => (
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
      <section id="services" className="py-32 relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">قدرات أتمتة <span className="text-primary">لا حدود لها</span></h2>
            <p className="text-lg text-muted-foreground">
              حلول تقنية مصممة خصيصاً لتلبية احتياجات السوق العربي والتعامل مع تعقيدات العمليات المؤسسية.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: MessageSquare, title: "روبوتات واتساب الذكية", desc: "أتمتة خدمة العملاء والمبيعات عبر القناة الأكثر استخداماً في المنطقة باستخدام الذكاء الاصطناعي." },
              { icon: Bot, title: "المساعدون الافتراضيون", desc: "وكلاء ذكاء اصطناعي مدربون على بيانات مؤسستك للرد على استفسارات العملاء والموظفين." },
              { icon: CalendarCheck, title: "أنظمة الحجز الذكية", desc: "أتمتة كاملة لعمليات الجدولة والمواعيد للقطاع الطبي والخدمي بدقة متناهية." },
              { icon: Database, title: "أتمتة CRM", desc: "ربط وتزامن البيانات بين أنظمة إدارة علاقات العملاء بذكاء وسرعة لتقليل الجهد البشري." },
              { icon: Workflow, title: "أتمتة سير العمل", desc: "تحويل العمليات الورقية واليدوية إلى مسارات رقمية سريعة وخالية من الأخطاء." },
              { icon: Cpu, title: "أنظمة المحتوى الذكية", desc: "توليد وتحليل البيانات والنصوص لدعم اتخاذ القرار المؤسسي الفوري والموثوق." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative p-8 rounded-2xl bg-card border border-card-border glow-border hover:bg-white/[0.02] transition-colors overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-32 bg-white/[0.01] border-y border-white/5 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">لماذا <span className="text-primary font-mono tracking-tight uppercase">JordanAI</span>؟</h2>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                نحن لا نقدم مجرد برمجيات، بل نقدم تحولاً جذرياً في كيفية عمل مؤسستك. تم بناء منصتنا لتلبي المتطلبات الصارمة لأكبر الكيانات في المنطقة.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Globe, title: "تركيز على السوق العربي", desc: "أنظمة مصممة لفهم اللهجات العربية والسياق المحلي بدقة فائقة." },
                  { icon: Zap, title: "نشر سريع وآمن", desc: "ننتقل من الفكرة إلى التنفيذ في أسابيع، وليس أشهراً، مع أعلى معايير أمان البيانات." },
                  { icon: ShieldCheck, title: "دعم محلي مخصص", desc: "فريق دعم فني في نفس المنطقة الزمنية يتحدث لغتك ومستعد للتدخل الفوري." },
                  { icon: TrendingDown, title: "عائد استثمار مباشر", desc: "حلولنا مصممة لخفض التكاليف التشغيلية فور إطلاقها في بيئة الإنتاج." }
                ].map((feature, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="mt-1">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <feature.icon className="w-5 h-5" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-1">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-[80px]" />
              <div className="relative bg-card border border-white/10 rounded-3xl p-8 overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
                <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/5 pb-4">مقارنة الأداء</h3>
                
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white">زمن الاستجابة للعملاء</span>
                      <span className="text-primary font-mono">-95%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden flex flex-row-reverse">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "95%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full bg-gradient-to-l from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white">الإنتاجية التشغيلية</span>
                      <span className="text-primary font-mono">+300%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden flex flex-row-reverse">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "85%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="h-full bg-gradient-to-l from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white">دقة معالجة البيانات</span>
                      <span className="text-primary font-mono">99.9%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden flex flex-row-reverse">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: "99.9%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="h-full bg-gradient-to-l from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">قطاعات نخدمها</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              خبرة عميقة في تطبيق الأتمتة الذكية لأكثر القطاعات حيوية وتعقيداً.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-8">
            {[
              { icon: Landmark, name: "القطاع الحكومي" },
              { icon: Building2, name: "البنوك والمالية" },
              { icon: HeartPulse, name: "الرعاية الصحية" },
              { icon: Signal, name: "الاتصالات" },
              { icon: ShoppingCart, name: "التجزئة والتجارة" },
              { icon: Map, name: "العقارات" }
            ].map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group flex flex-col items-center justify-center p-8 lg:p-12 rounded-2xl bg-card border border-white/5 hover:border-primary/30 hover:bg-white/[0.02] transition-all cursor-pointer"
              >
                <industry.icon className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors mb-6" />
                <span className="text-xl font-bold text-white">{industry.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section with Abstract Image */}
      <section id="process" className="py-32 relative overflow-hidden bg-white/[0.01] border-y border-white/5">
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
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">منهجية <span className="text-primary">صارمة</span> للتنفيذ</h2>
              
              <div className="space-y-8">
                {[
                  { step: "01", title: "التحليل والاستشارة", desc: "دراسة دقيقة لعمليات المؤسسة وتحديد فرص الأتمتة ذات العائد الأعلى." },
                  { step: "02", title: "التصميم والهندسة", desc: "هندسة معمارية للحل التقني متوافقة مع معايير الأمان المؤسسية والبيانات المحلية." },
                  { step: "03", title: "التطوير والدمج", desc: "بناء الأنظمة وربطها بسلاسة مع البنية التحتية الحالية (ERPs, CRMs)." },
                  { step: "04", title: "الإطلاق والدعم", desc: "تدشين آمن ومراقب مع دعم فني مستمر وتدريب شامل للموظفين باللغة العربية." }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 relative"
                  >
                    {i !== 3 && (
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
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">الثقة التي تمنحنا إياها القيادات</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                quote: "أتمتة خدمة العملاء عبر واتساب خفضت الضغط على مركز الاتصال بنسبة 60% في أول أسبوع. مستوى الدقة والفهم للسياق العربي استثنائي.",
                author: "مدير الابتكار الرقمي",
                entity: "بنك رائد في الأردن"
              },
              {
                quote: "المنهجية التي تم بها دراسة عملياتنا وتصميم روبوتات المحادثة الداخلية كانت بمستوى شركات الاستشارات العالمية. شريك تقني يمكن الاعتماد عليه.",
                author: "الرئيس التنفيذي للتكنولوجيا",
                entity: "مجموعة اتصالات إقليمية"
              }
            ].map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 lg:p-10 rounded-2xl bg-card border border-white/5 relative"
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
      <section id="contact" className="py-32 relative border-t border-white/5">
        <div className="absolute inset-0 bg-primary/5 data-grid-bg" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">هل مؤسستك مستعدة للمستقبل؟</h2>
              <p className="text-xl text-muted-foreground mb-10">
                تواصل مع خبرائنا اليوم لمناقشة كيف يمكن للأتمتة الذكية أن تحول مسار عملياتك بالكامل، تخفض التكاليف، وتمنحك ميزة تنافسية لا تضاهى.
              </p>
              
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
                  <div className="text-lg">مجمع الملك حسين للأعمال، عمّان</div>
                </div>
              </div>

              <Button size="lg" className="h-16 px-8 w-full sm:w-auto text-xl font-bold bg-[#25D366] hover:bg-[#20bd5a] text-white border-0 shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)] transition-all">
                <MessageSquare className="mr-2 h-6 w-6" />
                تواصل فوراً عبر واتساب
              </Button>
            </div>

            <div className="bg-card border border-white/10 rounded-3xl p-8 lg:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
              <h3 className="text-2xl font-bold text-white mb-8 relative z-10">اطلب استشارة مجانية</h3>
              
              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">الاسم الكامل</label>
                  <Input placeholder="الاسم" className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">البريد الإلكتروني المؤسسي</label>
                  <Input type="email" placeholder="name@company.com" className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary text-left" dir="ltr" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">المؤسسة / الشركة</label>
                  <Input placeholder="اسم المؤسسة" className="h-12 bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">طبيعة الاستفسار</label>
                  <Textarea placeholder="كيف يمكننا مساعدة مؤسستك؟" className="min-h-[120px] bg-background border-white/10 text-white placeholder:text-muted-foreground/50 focus-visible:border-primary resize-none" />
                </div>
                <Button type="submit" className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
                  إرسال الطلب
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
            <a href="#" className="hover:text-primary transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-primary transition-colors">شروط الاستخدام</a>
          </div>
          <div className="text-sm text-muted-foreground font-mono">
            &copy; {new Date().getFullYear()} JordanAI Automation. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

// Simple internal component for the User icon to avoid importing it globally if not strictly needed
function UserIcon(props: any) {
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
  )
}