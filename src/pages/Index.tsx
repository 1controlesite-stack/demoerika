import { motion } from "framer-motion";
import { Leaf, Brain, Heart, FlaskConical, ClipboardList, CalendarCheck, Activity, MapPin, Phone, Star, BookOpen, Award } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// Static JSON imports from content/
import heroData from "@content/hero.json";
import resumoData from "@content/resumo.json";
import diferenciaisData from "@content/diferenciais.json";
import servicosData from "@content/servicos.json";
import processoData from "@content/processo.json";
import publicoData from "@content/publico.json";
import credenciaisData from "@content/credenciais.json";
import depoimentosData from "@content/depoimentos.json";
import faqData from "@content/faq.json";
import localData from "@content/local.json";
import ctaData from "@content/cta.json";

const WA_NUMBER = "5511953675307";
const waLink = (assunto: string) =>
`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Olá, gostaria de mais informações sobre ${assunto}.`)}`;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } }
};

const diferenciaisIcons = [FlaskConical, Brain, Leaf, Activity];
const servicosIcons = [Heart, CalendarCheck, ClipboardList];
const servicosCta = ["consulta individual", "planos de acompanhamento", "análise de exames"];

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-display text-xl md:text-2xl font-semibold text-foreground tracking-wide">
            Erika <span className="text-primary">Gonçalves</span>
          </div>
          <a
            href={waLink("consulta de nutrição integrativa")}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition-opacity">
            <WhatsAppIcon className="w-4 h-4" />
            Agendar Consulta
          </a>
        </div>
      </nav>

      {/* ═══════════ HERO ═══════════ */}
      <section className="pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="order-2 md:order-1">
              <motion.p variants={fadeUp} className="text-accent font-medium text-sm tracking-[0.2em] uppercase mb-4">
                {heroData.subtitle}
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-6">
                {heroData.title}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                {heroData.description}
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <a
                  href={waLink("consulta de nutrição integrativa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-base hover:opacity-90 transition-opacity shadow-lg">
                  <WhatsAppIcon className="w-5 h-5" />
                  {heroData.cta_text}
                </a>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <div className="w-72 h-96 md:w-80 md:h-[28rem] lg:w-96 lg:h-[32rem] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img src={heroData.image} alt="Erika Gonçalves — Nutricionista Integrativa" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl bg-accent/20 -z-10" />
                <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-primary/10 -z-10" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── divisor: curva suave ── */}
      <div className="relative h-12 md:h-20 -mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M0,0 C360,70 1080,70 1440,0 L1440,80 L0,80 Z" className="fill-card opacity-60" />
        </svg>
      </div>

      {/* ═══════════ RESUMO PROFISSIONAL ═══════════ */}
      <section className="bg-card py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
            <motion.div variants={fadeUp} className="md:col-span-2 rounded-[2rem] overflow-hidden shadow-xl">
              <img src={resumoData.image} alt="Erika Gonçalves em seu consultório de nutrição integrativa" className="w-full h-auto object-cover" />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-3">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                {resumoData.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {resumoData.paragraph_1}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                {resumoData.paragraph_2}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {resumoData.paragraph_3}
              </p>
              <a
                href={waLink("atendimento com a Erika Gonçalves")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
                {resumoData.cta_text}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: diagonal sutil ── */}
      <div className="relative h-10 md:h-16 bg-card -mb-px">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path d="M0,60 L1440,8 L1440,60 Z" className="fill-background opacity-80" />
        </svg>
      </div>

      {/* ═══════════ DIFERENCIAIS ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <div className="md:max-w-xl mb-14 md:mb-16">
              <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
                {diferenciaisData.title}
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground">
                {diferenciaisData.description}
              </motion.p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div variants={fadeUp} className="lg:col-span-5 rounded-[2rem] overflow-hidden shadow-xl order-2 lg:order-1">
              <img src={diferenciaisData.image} alt="Atendimento com biorressonância magnética" className="w-full h-auto object-cover" />
            </motion.div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="grid sm:grid-cols-2 gap-8 md:gap-10">
                {diferenciaisData.items.map((item, i) => {
                  const Icon = diferenciaisIcons[i] || Leaf;
                  return (
                    <motion.div key={i} variants={fadeUp} className="flex gap-4 items-start">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-foreground mb-1.5">{item.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: onda assimétrica suave ── */}
      <div className="relative h-12 md:h-20 -mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M0,50 C400,80 800,10 1440,40 L1440,80 L0,80 Z" className="fill-card opacity-50" />
        </svg>
      </div>

      {/* ═══════════ SERVIÇOS ═══════════ */}
      <section className="bg-card py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              {servicosData.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-2xl mx-auto">
              {servicosData.description}
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {servicosData.items.map((item, i) => {
              const Icon = servicosIcons[i] || Heart;
              return (
                <motion.div key={i} variants={fadeUp} className="bg-background rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">{item.desc}</p>
                  <a
                    href={waLink(servicosCta[i] || item.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-accent-foreground bg-accent/20 hover:bg-accent/30 px-5 py-2.5 rounded-full transition-colors self-start">
                    <WhatsAppIcon className="w-4 h-4" />
                    Saiba Mais
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── divisor: curva invertida ── */}
      <div className="relative h-12 md:h-20 bg-card -mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path d="M0,10 C480,80 960,80 1440,10 L1440,80 L0,80 Z" className="fill-background opacity-70" />
        </svg>
      </div>

      {/* ═══════════ PROCESSO DE ATENDIMENTO ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4 text-center">
              {processoData.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-center max-w-2xl mx-auto mb-14 md:mb-18">
              {processoData.description}
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="relative">
            <div className="absolute left-5 md:left-7 top-6 bottom-6 w-px bg-border" />

            <div className="space-y-10 md:space-y-12">
              {processoData.steps.map((item, i) =>
                <motion.div key={i} variants={fadeUp} className="flex gap-5 md:gap-7 items-start relative pl-1">
                  <div className="flex-shrink-0 w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center z-10">
                    <span className="font-display text-sm md:text-lg font-bold">{item.step}</span>
                  </div>
                  <div className="flex-1 pt-1 md:pt-2">
                    <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mb-1.5">{item.title}</h3>
                    <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: diagonal oposta ── */}
      <div className="relative h-10 md:h-16 -mb-px">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M0,8 L1440,52 L1440,60 L0,60 Z" className="fill-card opacity-50" />
        </svg>
      </div>

      {/* ═══════════ PARA QUEM É — grid 2/3 invertido ═══════════ */}
      <section className="bg-card py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-5 gap-12 md:gap-16 items-center">
            <motion.div variants={fadeUp} className="md:col-span-2 rounded-[2rem] overflow-hidden shadow-xl order-2 md:order-1">
              <img src={publicoData.image} alt="Erika Gonçalves, Nutricionista Integrativa em São Paulo" className="w-full h-auto object-cover" />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-3 order-1 md:order-2">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-8">
                {publicoData.title}
              </h2>
              <ul className="space-y-5">
                {publicoData.items.map((item, i) =>
                  <li key={i} className="flex items-start gap-3">
                    <Leaf className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground leading-relaxed">{item}</span>
                  </li>
                )}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: onda suave ── */}
      <div className="relative h-12 md:h-20 bg-card -mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path d="M0,30 C600,80 900,10 1440,50 L1440,80 L0,80 Z" className="fill-background opacity-60" />
        </svg>
      </div>

      {/* ═══════════ CREDENCIAIS — grid 3/2 ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="md:text-right md:max-w-xl md:ml-auto mb-14">
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              {credenciaisData.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground">
              {credenciaisData.description}
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-10 md:gap-14">
            <motion.div variants={fadeUp} className="relative">
              <div className="flex gap-4 items-center mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">{credenciaisData.card1_title}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {credenciaisData.card1_text}
              </p>
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/30 transform hover:scale-[1.02] transition-transform duration-500">
                <img src={credenciaisData.card1_image} alt="Certificado de especialização de Erika Gonçalves" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-2xl bg-accent/15 -z-10" />
              <div className="absolute -top-3 -left-3 w-16 h-16 rounded-full bg-primary/10 -z-10" />
            </motion.div>
            <motion.div variants={fadeUp} className="relative">
              <div className="flex gap-4 items-center mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">{credenciaisData.card2_title}</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {credenciaisData.card2_text}
              </p>
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/30 transform hover:scale-[1.02] transition-transform duration-500">
                <img src={credenciaisData.card2_image} alt="Erika Gonçalves e seu trabalho com nutrição integrativa" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-3 -left-3 w-24 h-24 rounded-full bg-secondary/10 -z-10" />
              <div className="absolute -top-3 -right-3 w-14 h-14 rounded-2xl bg-accent/10 -z-10" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: curva suave ── */}
      <div className="relative h-10 md:h-16 -mb-px">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M0,50 C720,5 1440,50 1440,50 L1440,60 L0,60 Z" className="fill-card opacity-40" />
        </svg>
      </div>

      {/* ═══════════ DEPOIMENTOS ═══════════ */}
      <section className="bg-card py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
              {depoimentosData.title}
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {depoimentosData.items.map((dep, i) =>
              <motion.div key={i} variants={fadeUp} className="relative pl-6 border-l-2 border-accent/40">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) =>
                    <Star key={j} className="w-3.5 h-3.5 fill-accent text-accent" />
                  )}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 italic">"{dep.text}"</p>
                <p className="font-medium text-foreground text-sm">{dep.name}</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── divisor: diagonal para FAQ ── */}
      <div className="relative h-10 md:h-14 bg-card -mb-px">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path d="M0,52 L1440,8 L1440,60 Z" className="fill-background opacity-70" />
        </svg>
      </div>

      {/* ═══════════ FAQ ═══════════ */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-12 text-center">
              {faqData.title}
            </motion.h2>
            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible className="space-y-3">
                {faqData.items.map((item, i) =>
                  <AccordionItem key={i} value={String(i + 1)} className="bg-card rounded-xl border border-border px-6">
                    <AccordionTrigger className="font-display text-base md:text-lg font-semibold text-foreground hover:no-underline py-5">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                )}
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: onda suave antes do local ── */}
      <div className="relative h-12 md:h-20 -mb-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path d="M0,70 C480,10 960,10 1440,70 L1440,80 L0,80 Z" className="fill-card opacity-50" />
        </svg>
      </div>

      {/* ═══════════ LOCAL DE ATENDIMENTO ═══════════ */}
      <section className="bg-card py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center">
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-10">
              {localData.title}
            </motion.h2>
            <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-10 text-left max-w-2xl mx-auto">
              <div className="flex gap-4 items-start">
                <MapPin className="w-7 h-7 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1.5">{localData.presencial_title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {localData.presencial_text}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Phone className="w-7 h-7 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1.5">{localData.online_title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {localData.online_text}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── divisor: diagonal para CTA ── */}
      <div className="relative h-10 md:h-14 bg-card -mb-px">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
          <path d="M0,8 L1440,52 L1440,60 L0,60 Z" className="fill-primary opacity-90" />
        </svg>
      </div>

      {/* ═══════════ CTA FINAL ═══════════ */}
      <section className="bg-primary py-20 md:py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-primary-foreground mb-6">
              {ctaData.title}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              {ctaData.description}
            </motion.p>
            <motion.a
              variants={fadeUp}
              href={waLink("iniciar minha transformação com nutrição integrativa")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary-foreground text-foreground px-10 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-xl">
              <WhatsAppIcon className="w-6 h-6" />
              {ctaData.cta_text}
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* ═══════════ FOOTER ═══════════ */}
      <footer className="py-12 bg-foreground">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-semibold text-background mb-1">
                Erika <span className="text-accent">Gonçalves</span>
              </p>
              <p className="text-background/60 text-sm">Nutrição Clínica Integrativa Funcional</p>
              <p className="text-background/60 text-sm">São Paulo, SP</p>
            </div>
            <a
              href={waLink("nutrição integrativa")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-background/80 hover:text-background text-sm transition-colors">
              <WhatsAppIcon className="w-4 h-4" />
              (11) 95367-5307
            </a>
          </div>
          <div className="border-t border-background/10 mt-8 pt-6 text-center space-y-1">
            <p className="text-background/40 text-xs">
              © {new Date().getFullYear()} Erika Gonçalves Nutrição Integrativa. Todos os direitos reservados.
            </p>
            <p className="text-background/40 text-xs">
              Feito por{" "}
              <a href="https://kenkya.com.br" target="_blank" rel="noopener noreferrer" className="text-accent hover:text-accent/80 transition-colors font-medium">
                Kenkya
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={waLink("nutrição integrativa")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[hsl(142,70%,45%)] hover:bg-[hsl(142,70%,40%)] text-white rounded-full flex items-center justify-center shadow-xl transition-colors"
        aria-label="Conversar pelo WhatsApp">
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
};

export default Index;
