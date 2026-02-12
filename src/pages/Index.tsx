import { motion } from "framer-motion";
import { Leaf, Brain, Heart, FlaskConical, ClipboardList, CalendarCheck, Activity, MapPin, Phone, Star, BookOpen, Award } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import WhatsAppIcon from "@/components/WhatsAppIcon";

import erikaHero from "@/assets/erika-hero.jpeg";
import erikaConsultorio from "@/assets/erika-consultorio.jpeg";
import erikaBiorressonancia from "@/assets/erika-biorressonancia.jpeg";
import erikaPortrait from "@/assets/erika-portrait.jpeg";
import erikaCertificado from "@/assets/erika-certificado.jpeg";
import erikaLivro from "@/assets/erika-livro.jpeg";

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
                Nutrição Clínica Integrativa Funcional
              </motion.p>
              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground leading-tight mb-6">
                Nutrição de Precisão com Humanização em São Paulo
              </motion.h1>
              <motion.p variants={fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
                Estratégias de saúde desenhadas para a sua individualidade, respeitando sua história, seu metabolismo único e sua integridade física e emocional.
              </motion.p>
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                <a
                  href={waLink("consulta de nutrição integrativa")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-base hover:opacity-90 transition-opacity shadow-lg">
                  <WhatsAppIcon className="w-5 h-5" />
                  Agende sua Consulta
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
                  <img src={erikaHero} alt="Erika Gonçalves — Nutricionista Integrativa" className="w-full h-full object-cover" />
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
              <img src={erikaConsultorio} alt="Erika Gonçalves em seu consultório de nutrição integrativa" className="w-full h-auto object-cover" />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-3">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Quem é Erika Gonçalves
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Especialista em <strong className="text-foreground">saúde da mulher, emagrecimento, fertilidade, doenças crônicas e saúde mental</strong>, com formação em Nutrição Clínica Integrativa Funcional, Homeopatia e Neuronutrição.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Meu foco não é prescrever dietas para doenças. É desenhar estratégias de saúde para <em>pessoas</em>. Cuido da mente e do corpo como uma unidade indissociável, investigando a fundo cada sintoma para encontrar a verdadeira origem do desequilíbrio.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Ao receber seu planejamento nutricional, você recebe também um <strong className="text-foreground">relatório integrativo</strong> com a análise detalhada dos seus exames, para que você tenha clareza total sobre o que acontece no seu organismo.
              </p>
              <a
                href={waLink("atendimento com a Erika Gonçalves")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors">
                <WhatsAppIcon className="w-4 h-4" />
                Converse comigo pelo WhatsApp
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
            {/* Heading alinhado à esquerda para assimetria */}
            <div className="md:max-w-xl mb-14 md:mb-16">
              <motion.h2 variants={fadeUp} className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">
                Diferenciais da Nutrição Integrativa
              </motion.h2>
              <motion.p variants={fadeUp} className="text-muted-foreground">
                Uma abordagem que vai além da contagem de calorias, investiga a causa raiz e trata o ser humano por inteiro.
              </motion.p>
            </div>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Imagem no lado esquerdo — proporção 5/12 */}
            <motion.div variants={fadeUp} className="lg:col-span-5 rounded-[2rem] overflow-hidden shadow-xl order-2 lg:order-1">
              <img src={erikaBiorressonancia} alt="Atendimento com biorressonância magnética" className="w-full h-auto object-cover" />
            </motion.div>

            {/* Features no lado direito — proporção 7/12 */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="grid sm:grid-cols-2 gap-8 md:gap-10">
                {[
                  { icon: FlaskConical, title: "Biorressonância Magnética", desc: "Identificação de desequilíbrios orgânicos sutis para direcionar o tratamento com precisão." },
                  { icon: Brain, title: "Neuronutrição", desc: "Cuidado integrado da saúde mental através da nutrição, tratando mente e corpo como unidade." },
                  { icon: Leaf, title: "Homeopatia Integrativa", desc: "Prescrição de compostos bioativos e homeopatia quando necessário ao seu caso." },
                  { icon: Activity, title: "Exames Detalhados", desc: "Análise bioquímica completa com exames de sangue, bioimpedância e avaliação corporal." }
                ].map((item, i) =>
                  <motion.div key={i} variants={fadeUp} className="flex gap-4 items-start">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1.5">{item.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                )}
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
              Serviços Especializados
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground max-w-2xl mx-auto">
              Cada serviço é personalizado para atender suas necessidades individuais.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Consulta Individual",
                desc: "Avaliação completa com análise clínica, exames laboratoriais, bioimpedância e biorressonância. Atendimento humanizado focado nos seus objetivos.",
                cta: "consulta individual"
              },
              {
                icon: CalendarCheck,
                title: "Planos Trimestral e Semestral",
                desc: "Acompanhamento contínuo com suporte ativo, ajustes no plano alimentar e monitoramento da sua evolução ao longo do tempo.",
                cta: "planos de acompanhamento"
              },
              {
                icon: ClipboardList,
                title: "Análise de Exames",
                desc: "Bioimpedância, exames laboratoriais detalhados e Biorressonância Magnética para compreender a origem dos seus sintomas.",
                cta: "análise de exames"
              }
            ].map((item, i) =>
              <motion.div key={i} variants={fadeUp} className="bg-background rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">{item.desc}</p>
                <a
                  href={waLink(item.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent-foreground bg-accent/20 hover:bg-accent/30 px-5 py-2.5 rounded-full transition-colors self-start">
                  <WhatsAppIcon className="w-4 h-4" />
                  Saiba Mais
                </a>
              </motion.div>
            )}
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
              Como Funciona o Atendimento
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground text-center max-w-2xl mx-auto mb-14 md:mb-18">
              Do primeiro contato até o acompanhamento contínuo, cada etapa é pensada para cuidar de você com profundidade.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="relative">
            <div className="absolute left-5 md:left-7 top-6 bottom-6 w-px bg-border" />

            <div className="space-y-10 md:space-y-12">
              {[
                {
                  step: "01",
                  title: "Questionário pré-consulta",
                  desc: "Antes do nosso encontro, você preenche um questionário detalhado por e-mail. Analiso cada resposta com antecedência para que a consulta seja 100% focada em você."
                },
                {
                  step: "02",
                  title: "Consulta com investigação completa",
                  desc: "Realizamos a análise bioquímica dos seus exames de sangue, avaliação corporal com adipômetro e bioimpedância, além da Biorressonância Magnética para identificar desequilíbrios que exames tradicionais não captam."
                },
                {
                  step: "03",
                  title: "Seu plano personalizado",
                  desc: "Em até 5 dias úteis você recebe: relatório detalhado sobre o seu organismo, plano alimentar adaptado à sua rotina e metas, e prescrição integrativa com suplementação e homeopatia quando necessário."
                },
                {
                  step: "04",
                  title: "Suporte contínuo por 45 dias",
                  desc: "Você não fica sozinha depois da consulta. Ofereço acompanhamento ativo para tirar dúvidas, manter a motivação e garantir que a mudança de hábitos aconteça de verdade."
                },
                {
                  step: "05",
                  title: "Ajustes e evolução",
                  desc: "O plano evolui junto com você. Fazemos adaptações sempre que necessário, buscando um caminho sustentável, prazeroso e eficiente para sua saúde física e mental."
                }
              ].map((item, i) =>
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
              <img src={erikaPortrait} alt="Erika Gonçalves, Nutricionista Integrativa em São Paulo" className="w-full h-auto object-cover" />
            </motion.div>
            <motion.div variants={fadeUp} className="md:col-span-3 order-1 md:order-2">
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-8">
                Para Quem É Este Atendimento
              </h2>
              <ul className="space-y-5">
                {[
                  "Mulheres que buscam equilíbrio hormonal e saúde integral",
                  "Quem deseja emagrecer com estratégia e sem restrições radicais",
                  "Pessoas com doenças crônicas que querem investigar a causa raiz",
                  "Quem enfrenta desafios com fertilidade e quer suporte nutricional",
                  "Pessoas que sentem que a saúde mental afeta o corpo, e vice-versa",
                  "Famílias inteiras que querem transformar sua relação com a alimentação"
                ].map((item, i) =>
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
              Formação e Reconhecimento
            </motion.h2>
            <motion.p variants={fadeUp} className="text-muted-foreground">
              Conhecimento técnico profundo aliado a uma prática clínica humanizada e em constante evolução.
            </motion.p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-10 md:gap-14">
            <motion.div variants={fadeUp} className="relative">
              <div className="flex gap-4 items-center mb-5">
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">Especialização Contínua</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Formação especializada em Nutrição Clínica Integrativa Funcional, Homeopatia e Neuronutrição, com certificações que garantem um atendimento seguro, atualizado e baseado em evidências.
              </p>
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/30 transform hover:scale-[1.02] transition-transform duration-500">
                <img src={erikaCertificado} alt="Certificado de especialização de Erika Gonçalves" className="w-full h-auto object-cover" />
              </div>
              <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-2xl bg-accent/15 -z-10" />
              <div className="absolute -top-3 -left-3 w-16 h-16 rounded-full bg-primary/10 -z-10" />
            </motion.div>
            <motion.div variants={fadeUp} className="relative">
              <div className="flex gap-4 items-center mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground">Conhecimento Compartilhado</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Além do consultório, compartilho conhecimento para que mais pessoas tenham acesso a uma nutrição de qualidade, consciente e transformadora.
              </p>
              <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border/30 transform hover:scale-[1.02] transition-transform duration-500">
                <img src={erikaLivro} alt="Erika Gonçalves e seu trabalho com nutrição integrativa" className="w-full h-auto object-cover" />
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
              O Que Dizem Meus Pacientes
            </motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {[
              {
                name: "Mauricio Telles",
                text: "Excelente profissional, está sempre acompanhando seus pacientes de perto. Demonstra um grande cuidado e responsabilidade com a rotina e a saúde dos seus pacientes. Tem me ajudado a criar um estilo de vida saudável, tenho sentido uma grande diferença em tão pouco tempo. Gratidão."
              },
              {
                name: "Fatima Lão",
                text: "Profissional extremamente séria. Sou diabética e estava descompensada há mais de 2 anos. Os médicos só aumentando as doses dos remédios. Com o controle alimentar proposto pela Erika e as homeopatias, em 22 dias já emagreci 4 kg e minha glicemia baixou muito a ponto de reduzir os medicamentos."
              },
              {
                name: "Heloisa Castro",
                text: "Erika me surpreendeu muito positivamente. Sua calma e segurança traz a certeza de que fiz a melhor escolha. Ela explica com muito cuidado e clareza todas as dúvidas que temos e tem muito conhecimento e propriedade no que diz. Super recomendo!"
              },
              {
                name: "Cristiane Betti",
                text: "Erika me ensinou muito sobre reposição de vitaminas, reeducação alimentar e tudo com muita leveza. Ela trouxe um equilíbrio saudável pra mim que espelhou no marido e já segue pro filho, todos atendidos por ela e buscando o melhor. Muita gratidão 🙏"
              }
            ].map((dep, i) =>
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
              Perguntas Frequentes
            </motion.h2>
            <motion.div variants={fadeUp}>
              <Accordion type="single" collapsible className="space-y-3">
                <AccordionItem value="1" className="bg-card rounded-xl border border-border px-6">
                  <AccordionTrigger className="font-display text-base md:text-lg font-semibold text-foreground hover:no-underline py-5">
                    Qual a diferença entre a nutrição comum e a integrativa?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    A principal diferença está no foco. A nutrição tradicional muitas vezes trata o sintoma ou conta calorias. Já a nutrição integrativa investiga a <strong className="text-foreground">causa raiz</strong> e enxerga o ser humano por trás do diagnóstico. Não basta tratar a doença: o objetivo é devolver saúde e equilíbrio para a pessoa como um todo.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="2" className="bg-card rounded-xl border border-border px-6">
                  <AccordionTrigger className="font-display text-base md:text-lg font-semibold text-foreground hover:no-underline py-5">
                    Vou ter que cortar tudo o que eu gosto de comer?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    De forma alguma. Nutrição Integrativa não é sobre dieta restritiva. Através da Biorressonância e da análise da sua individualidade bioquímica, identifico o que é compatível com o seu organismo. Às vezes, um alimento considerado "saudável" pode estar inflamando o seu corpo. O foco é <strong className="text-foreground">substituir o que te agride por aquilo que te nutre e te dá energia</strong>.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="3" className="bg-card rounded-xl border border-border px-6">
                  <AccordionTrigger className="font-display text-base md:text-lg font-semibold text-foreground hover:no-underline py-5">
                    Quais problemas de saúde a nutrição integrativa trata?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                    <p className="mb-3">
                      Nosso organismo funciona como uma verdadeira orquestra, por isso com o meu acompanhamento você pode ser cuidado tanto para o tratamento quanto para a prevenção:
                    </p>
                    <p className="mb-3">
                      Desequilíbrios hormonais, transtornos emocionais, problemas intestinais e inflamatórios, doenças metabólicas como obesidade, diabetes e câncer, alterações da tireoide, doenças autoimunes, disfunções cardiovasculares, baixa imunidade, fadiga crônica, dificuldades de fertilidade, impotência sexual, saúde da mulher, alterações de pele, cabelo e envelhecimento precoce.
                    </p>
                    <p>
                      A nutrição integrativa estimula sua <strong className="text-foreground">energia vital</strong> para que seu organismo volte ao equilíbrio e permaneça saudável em todas as fases da vida.
                    </p>
                  </AccordionContent>
                </AccordionItem>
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
              Local de Atendimento
            </motion.h2>
            <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-10 text-left max-w-2xl mx-auto">
              <div className="flex gap-4 items-start">
                <MapPin className="w-7 h-7 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1.5">Presencial</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Diversos pontos de atendimento em São Paulo (Zona Leste, Sul e Oeste), além de Santo André, Santos e Campinas.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <Phone className="w-7 h-7 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-1.5">Online</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Atendimento remoto para todo o Brasil. A mesma qualidade e dedicação, onde quer que você esteja.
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
              Comece Sua Transformação Hoje
            </motion.h2>
            <motion.p variants={fadeUp} className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Dê o primeiro passo para uma saúde verdadeiramente integral. Entre em contato e descubra como a nutrição de precisão pode transformar a sua vida.
            </motion.p>
            <motion.a
              variants={fadeUp}
              href={waLink("iniciar minha transformação com nutrição integrativa")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-primary-foreground text-foreground px-10 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity shadow-xl">
              <WhatsAppIcon className="w-6 h-6" />
              Fale Comigo no WhatsApp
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
