import type { ElementType } from "react";
import { motion, useScroll } from "motion/react";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";

import logo from "./assets/logo-lunko.png";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  icon: ElementType;
};

type Service = {
  title: string;
  description: string;
  icon: ElementType;
};

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

const services: Service[] = [
  {
    title: "Desenvolvimento Web",
    description:
      "Interfaces modernas, rápidas e responsivas para empresas que precisam de presença digital forte.",
    icon: Code2,
  },
  {
    title: "Sistemas Administrativos",
    description:
      "Plataformas internas para organizar processos, cadastros, relatórios e fluxos de trabalho.",
    icon: Layers3,
  },
  {
    title: "Automação de Processos",
    description:
      "Soluções para reduzir tarefas manuais, conectar ferramentas e ganhar produtividade.",
    icon: Workflow,
  },
  {
    title: "Banco de Dados",
    description:
      "Estruturação, consultas, relatórios e organização de dados para decisões melhores.",
    icon: Database,
  },
];

const projects: Project[] = [
  {
    title: "Sistema Administrativo",
    description:
      "Plataforma completa para gestão de usuários, relatórios, cadastros e processos internos.",
    technologies: ["React", "TypeScript", "PHP", "MySQL"],
    icon: Database,
  },
  {
    title: "Automação de Processos",
    description:
      "Robôs e integrações para reduzir trabalho manual e melhorar produtividade.",
    technologies: ["Python", "APIs", "Excel", "Banco de Dados"],
    icon: Bot,
  },
  {
    title: "Landing Pages Premium",
    description:
      "Páginas rápidas, elegantes e focadas em conversão para marcas modernas.",
    technologies: ["React", "Tailwind CSS", "Vite"],
    icon: Globe2,
  },
  {
    title: "Sistemas Web Sob Medida",
    description:
      "Aplicações personalizadas com arquitetura simples, segura e escalável.",
    technologies: ["React", "Laravel", "Node.js", "MySQL"],
    icon: Code2,
  },
];

const techStack = [
  "React",
  "TypeScript",
  "Tailwind",
  "Python",
  "PHP",
  "Laravel",
  "MySQL",
  "APIs",
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -32,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const fadeRight = {
  hidden: {
    opacity: 0,
    x: 32,
  },
  visible: {
    opacity: 1,
    x: 0,
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function Header() {
  const { scrollYProgress } = useScroll();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#070912]/80 backdrop-blur-2xl">
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#B941FE] to-[#2F53FB]"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#inicio" className="group flex items-center">
          <img
            src={logo}
            alt="somoslynko"
            className="h-14 w-auto object-contain transition duration-300 group-hover:scale-105 md:h-16"
          />
        </a>

        <nav className="hidden items-center gap-7 rounded-full border border-white/10 bg-white/[0.035] px-6 py-3 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-zinc-400 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contato"
          className="hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#070912] transition hover:bg-zinc-200 md:inline-flex"
        >
          Fale conosco
        </a>
      </div>
    </header>
  );
}

function HeroPanel() {
  return (
    <motion.div
      variants={fadeRight}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="relative"
    >
      <motion.div
        animate={{
          opacity: [0.35, 0.65, 0.35],
          scale: [1, 1.04, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-[#B941FE]/35 to-[#2F53FB]/35 blur-3xl"
      />

      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        <div className="rounded-[1.5rem] border border-white/10 bg-[#0B0E18] p-5">
          <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#B941FE]" />
              <span className="h-3 w-3 rounded-full bg-[#2F53FB]" />
              <span className="h-3 w-3 rounded-full bg-white/20" />
            </div>

            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-500">
              lynko workspace
            </span>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-zinc-400">Produto digital</p>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  em evolução
                </span>
              </div>

              <h3 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-white">
                Design, sistema e automação em uma única entrega.
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#090B12] p-5">
                <Rocket className="text-[#B941FE]" size={22} />
                <p className="mt-8 text-sm text-zinc-500">Velocidade</p>
                <p className="mt-1 text-xl font-semibold text-white">
                  entrega ágil
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#090B12] p-5">
                <ShieldCheck className="text-[#2F53FB]" size={22} />
                <p className="mt-8 text-sm text-zinc-500">Estrutura</p>
                <p className="mt-1 text-xl font-semibold text-white">
                  base sólida
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#B941FE]/10 to-[#2F53FB]/10 p-5">
              <div className="space-y-3">
                {["Diagnóstico técnico", "Interface premium", "Código limpo"].map(
                  (item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.5 + index * 0.12,
                        ease: "easeOut",
                      }}
                      className="flex items-center gap-3 text-sm text-zinc-300"
                    >
                      <CheckCircle2 size={17} className="text-[#B941FE]" />
                      {item}
                    </motion.div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#070912] px-5 pb-24 pt-40 text-white md:px-8 md:pb-32 md:pt-48"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(185,65,254,0.20),transparent_30%),radial-gradient(circle_at_90%_20%,rgba(47,83,251,0.18),transparent_32%)]" />

      <motion.div
        animate={{ y: [0, -22, 0], x: [0, 12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-10 top-36 h-72 w-72 rounded-full bg-[#B941FE]/10 blur-3xl"
      />

      <motion.div
        animate={{ y: [0, 22, 0], x: [0, -12, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-[#2F53FB]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div
            variants={fadeLeft}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-zinc-300 backdrop-blur"
          >
            <Sparkles size={16} className="text-[#B941FE]" />
            Estúdio de tecnologia, design e automação
          </motion.div>

          <motion.h1
            variants={fadeLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white md:text-7xl"
          >
            Tecnologia com cara de{" "}
            <span className="bg-gradient-to-r from-[#B941FE] via-[#8B5CFF] to-[#2F53FB] bg-clip-text text-transparent">
              empresa grande.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-7 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg"
          >
            A somoslynko cria sites, sistemas, automações e bancos de dados para
            empresas que querem operar melhor, vender melhor e parecer mais
            profissionais no digital.
          </motion.p>

          <motion.div
            variants={fadeLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#projetos"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B941FE] to-[#2F53FB] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#2F53FB]/25"
            >
              Ver projetos
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contato"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/5"
            >
              Falar com a somoslynko
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-3"
          >
            {[
              ["Web", "interfaces"],
              ["Auto", "processos"],
              ["Data", "relatórios"],
            ].map(([title, label]) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="bg-gradient-to-r from-[#B941FE] to-[#2F53FB] bg-clip-text text-2xl font-semibold text-transparent">
                  {title}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <HeroPanel />
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B941FE]">
      {children}
    </span>
  );
}

function About() {
  return (
    <section id="sobre" className="bg-[#070912] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 md:p-10"
          >
            <SectionLabel>Sobre</SectionLabel>

            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
              Menos aparência genérica. Mais presença digital.
            </h2>

            <p className="mt-6 text-base leading-8 text-zinc-400">
              A somoslynko combina design minimalista, desenvolvimento web e
              automação para entregar produtos digitais com visual limpo,
              funcionamento estável e experiência profissional.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
              className="rounded-[2rem] border border-white/10 bg-[#0B0E18] p-8"
            >
              <Rocket className="text-[#B941FE]" size={26} />
              <h3 className="mt-10 text-xl font-semibold text-white">
                Produto com impacto
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-500">
                Layout, texto e sistema trabalhando juntos para transmitir
                confiança logo no primeiro acesso.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.16, ease: "easeOut" }}
              className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#B941FE]/15 to-[#2F53FB]/10 p-8"
            >
              <ShieldCheck className="text-[#2F53FB]" size={26} />
              <h3 className="mt-10 text-xl font-semibold text-white">
                Base profissional
              </h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Código organizado, componentes reutilizáveis e estrutura pronta
                para evoluir.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.24, ease: "easeOut" }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:col-span-2"
            >
              <div className="flex flex-wrap gap-3">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#070912] px-4 py-2 text-sm text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicos" className="bg-[#070912] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionLabel>Serviços</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
              Soluções que deixam a operação mais simples.
            </h2>
          </div>

          <p className="max-w-md text-base leading-8 text-zinc-400">
            Do visual ao sistema, criamos tecnologia para resolver problemas
            reais sem complicar a experiência.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-5 lg:grid-cols-4"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            const isLarge = index === 0;

            return (
              <motion.article
                key={service.title}
                variants={fadeUp}
                transition={{ duration: 0.65, ease: "easeOut" }}
                whileHover={{ y: -8 }}
                className={`group rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 transition hover:border-[#B941FE]/40 hover:bg-white/[0.055] ${
                  isLarge ? "lg:col-span-2" : ""
                }`}
              >
                <div className="mb-12 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                  <Icon size={22} />
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-zinc-500">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    "Diagnóstico",
    "Interface",
    "Desenvolvimento",
    "Entrega",
  ];

  return (
    <section className="bg-[#070912] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-[2rem] border border-white/10 bg-[#0B0E18] p-8 md:p-12">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <SectionLabel>Processo</SectionLabel>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
                Uma entrega guiada por clareza.
              </h2>

              <p className="mt-6 text-base leading-8 text-zinc-400">
                Cada etapa tem objetivo claro: entender, desenhar, desenvolver e
                entregar com qualidade.
              </p>
            </div>

            <div className="space-y-4">
              {steps.map((step, index) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-[#B941FE] to-[#2F53FB] text-sm font-semibold text-white">
                    0{index + 1}
                  </span>

                  <div>
                    <h3 className="font-semibold text-white">{step}</h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      {index === 0 &&
                        "Entendemos o problema e definimos o melhor caminho."}
                      {index === 1 &&
                        "Criamos uma experiência visual limpa e profissional."}
                      {index === 2 &&
                        "Construímos com código organizado e estrutura sólida."}
                      {index === 3 &&
                        "Validamos, ajustamos e deixamos pronto para uso."}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const featured = projects[0];
  const FeaturedIcon = featured.icon;
  const sideProjects = projects.slice(1);

  return (
    <section id="projetos" className="bg-[#070912] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <SectionLabel>Portfólio</SectionLabel>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
            Projetos com visual premium e função real.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#B941FE]/15 to-[#2F53FB]/10 p-8 md:p-10"
          >
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B941FE]/20 blur-3xl" />

            <div className="relative">
              <div className="mb-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-white">
                <FeaturedIcon size={24} />
              </div>

              <span className="text-sm text-zinc-400">Projeto em destaque</span>

              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white md:text-4xl">
                {featured.title}
              </h3>

              <p className="mt-5 max-w-xl text-base leading-8 text-zinc-400">
                {featured.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {featured.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#070912]/60 px-4 py-2 text-sm text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          <div className="grid gap-6">
            {sideProjects.map((project, index) => {
              const Icon = project.icon;

              return (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.08,
                    ease: "easeOut",
                  }}
                  whileHover={{ x: 6 }}
                  className="group rounded-[1.5rem] border border-white/10 bg-white/[0.035] p-6 transition hover:border-[#B941FE]/40"
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-white">
                        <Icon size={20} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-white">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-500">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <ExternalLink
                      size={17}
                      className="text-zinc-600 transition group-hover:text-white"
                    />
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="bg-[#070912] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-8 md:p-12"
        >
          <div className="absolute left-0 top-0 h-72 w-72 -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#B941FE]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 translate-y-1/3 rounded-full bg-[#2F53FB]/20 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <SectionLabel>Contato</SectionLabel>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white md:text-5xl">
                Vamos criar algo com aparência forte e funcionamento simples.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-400">
                Conte o que sua empresa precisa. A somoslynko pode transformar
                sua ideia em site, sistema, automação ou produto digital.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-[#070912]/70 p-6">
              <div className="space-y-3">
                <motion.a
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  href="mailto:contato@somoslynko.com"
                  className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#B941FE] to-[#2F53FB] px-5 py-4 text-sm font-semibold text-white"
                >
                  <span className="flex items-center gap-2">
                    <Mail size={18} />
                    Enviar e-mail
                  </span>
                  <ArrowRight size={18} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  href="#"
                  className="flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4 text-sm font-semibold text-white transition hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-2">
                    <MessageCircle size={18} />
                    Falar agora
                  </span>
                  <ArrowRight size={18} />
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070912] px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <img
            src={logo}
            alt="somoslynko"
            className="h-12 w-auto object-contain md:h-14"
          />

          <p className="mt-4 text-sm text-zinc-600">
            © {new Date().getFullYear()} somoslynko. Todos os direitos
            reservados.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:contato@somoslynko.com"
            aria-label="E-mail"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-[#B941FE]/60 hover:text-white"
          >
            <Mail size={18} />
          </a>

          <a
            href="#"
            aria-label="Mensagem"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-[#B941FE]/60 hover:text-white"
          >
            <MessageCircle size={18} />
          </a>

          <a
            href="#"
            aria-label="Site"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-[#2F53FB]/60 hover:text-white"
          >
            <Globe2 size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#070912] font-sans antialiased selection:bg-[#B941FE] selection:text-white">
      <Header />
      <Hero />
      <About />
      <Services />
      <Process />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}