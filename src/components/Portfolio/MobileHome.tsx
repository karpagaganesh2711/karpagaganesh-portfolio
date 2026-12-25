
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Cpu,
  GraduationCap,
  BriefcaseBusiness,
  Terminal,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const MobileHome: React.FC = () => {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const navigation = [
    { label: "Home", href: "#mobile-home" },
    { label: "Projects", href: "#mobile-projects" },
    { label: "Skills", href: "#mobile-skills" },
    { label: "Journey", href: "#mobile-journey" },
    { label: "Contact", href: "#mobile-contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <main
      id="mobile-home"
      className="min-h-screen overflow-hidden bg-[#050505] text-white"
    >
      {/* MOBILE NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/90 px-5 py-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <a href="#mobile-home" className="font-mono text-lg font-black">
            KG<span className="text-[#ff4d00]">.</span>
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="rounded-lg border border-white/10 p-2"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="absolute left-0 right-0 top-full border-b border-white/10 bg-[#090909] px-5 py-5">
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="font-mono text-sm uppercase tracking-widest text-neutral-300"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[88svh] flex-col justify-center px-6 py-16">
        <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#ff4d00]/10 blur-[100px]" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#ff4d00]/30 bg-[#ff4d00]/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d00]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff914d]">
              {PORTFOLIO_DATA.hero.status}
            </span>
          </div>

          <p className="mb-4 font-mono text-xs uppercase tracking-[0.35em] text-neutral-500">
            Hello, I'm
          </p>

          <h1 className="text-[clamp(3rem,13vw,5rem)] font-black leading-[0.92] tracking-tighter">
            KARPAGA
            <br />
            <span className="text-gradient-orange">GANESH.</span>
          </h1>

          <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ff9100]" />

          <h2 className="mt-7 text-xl font-semibold text-neutral-200">
            {PORTFOLIO_DATA.hero.title}
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-400">
            {PORTFOLIO_DATA.hero.subtagline}
          </p>

          <div className="mt-9 flex flex-col gap-3">
            <a
              href="#mobile-projects"
              className="flex items-center justify-center gap-3 rounded-xl bg-[#ff4d00] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white"
            >
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="#mobile-contact"
              className="flex items-center justify-center gap-3 rounded-xl border border-white/15 px-6 py-4 text-sm font-semibold text-white"
            >
              Get In Touch <Mail size={17} />
            </a>
          </div>

          <div className="mt-12 flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
            <ArrowDown size={14} className="text-[#ff4d00]" />
            Scroll to explore
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="grid grid-cols-2 gap-3 px-5 pb-20">
        {PORTFOLIO_DATA.stats.map((stat, index) => (
          <div
            key={index}
            className="rounded-2xl border border-white/10 bg-white/[0.025] p-4"
          >
            <p className="text-2xl font-black text-[#ff6a29]">
              {stat.value}
            </p>
            <p className="mt-2 text-xs font-semibold text-white">
              {stat.label}
            </p>
            <p className="mt-1 text-[10px] leading-5 text-neutral-500">
              {stat.detail}
            </p>
          </div>
        ))}
      </section>

      {/* PROJECTS */}
      <section id="mobile-projects" className="scroll-mt-20 px-5 py-16">
        <SectionHeading number="01" title="Selected Projects" />

        <div className="mt-9 flex flex-col gap-4">
          {PORTFOLIO_DATA.projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff6a29]">
                  PROJECT / {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-neutral-500">
                  {project.year}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold leading-snug">
                {project.title}
              </h3>

              <p className="mt-2 text-xs text-neutral-500">
                {project.category}
              </p>

              <p className="mt-4 text-sm leading-7 text-neutral-400">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.slice(0, 5).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[10px] text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="mb-3 text-[10px] uppercase tracking-widest text-neutral-500">
                  Highlights
                </p>

                {project.metrics.map((metric) => (
                  <p key={metric} className="mb-2 text-xs text-neutral-300">
                    <span className="mr-2 text-[#ff4d00]">✦</span>
                    {metric}
                  </p>
                ))}
              </div>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#ff6a29]"
                >
                  View Live Project <ArrowUpRight size={15} />
                </a>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="mobile-skills" className="scroll-mt-20 px-5 py-16">
        <SectionHeading number="02" title="Technical Skills" />

        <div className="mt-9 flex flex-col gap-4">
          {PORTFOLIO_DATA.capabilities.map((category, index) => {
            const Icon = index === 0 ? Cpu : index === 1 ? Database : Code2;

            return (
              <div
                key={category.title}
                className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-5"
              >
                <Icon className="mb-4 text-[#ff4d00]" size={25} />

                <h3 className="text-lg font-bold">{category.title}</h3>

                <p className="mt-2 text-xs leading-6 text-neutral-500">
                  {category.subtitle}
                </p>

                <div className="mt-6 space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex justify-between gap-3 text-xs">
                        <span className="text-neutral-200">
                          {skill.name}
                        </span>
                        <span className="text-[#ff6a29]">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#ff4d00] to-[#ff9100]"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* JOURNEY */}
      <section id="mobile-journey" className="scroll-mt-20 px-5 py-16">
        <SectionHeading number="03" title="My Journey" />

        <div className="mt-10 ml-2 border-l border-[#ff4d00]/40 pl-6">
          {PORTFOLIO_DATA.experience.map((item, index) => (
            <div key={index} className="relative mb-10 last:mb-0">
              <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-[#ff4d00] bg-[#050505]" />

              <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff6a29]">
                {item.period}
              </span>

              <h3 className="mt-3 text-lg font-bold">{item.role}</h3>

              <p className="mt-1 text-xs text-neutral-500">
                {item.studio}
              </p>

              <p className="mt-3 text-sm leading-7 text-neutral-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="mobile-contact" className="scroll-mt-20 px-5 py-20">
        <div className="relative overflow-hidden rounded-3xl border border-[#ff4d00]/25 bg-[#0b0b0b] p-6">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ff4d00]/10 blur-[80px]" />

          <div className="relative">
            <Sparkles className="mb-6 text-[#ff6a29]" size={28} />

            <SectionHeading number="04" title="Let's Connect" />

            <p className="mt-5 text-sm leading-7 text-neutral-400">
              Have an opportunity, project idea or collaboration in mind?
              Let's connect and build something meaningful.
            </p>

            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="mt-8 flex items-center justify-center gap-3 rounded-xl bg-[#ff4d00] px-5 py-4 text-sm font-bold text-white"
            >
              <Mail size={18} /> Send Me an Email
            </a>

            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-3 rounded-xl border border-white/15 px-5 py-4 text-sm font-semibold text-white"
              >
                <Github size={18} /> Visit My GitHub
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-8 text-center">
        <p className="font-mono text-sm font-bold">
          KARPAGA GANESH<span className="text-[#ff4d00]">.</span>
        </p>
        <p className="mt-3 text-[10px] tracking-widest text-neutral-600">
          LEARN. BUILD. INNOVATE.
        </p>
        <p className="mt-3 text-xs text-neutral-600">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </footer>
    </main>
  );
};

const SectionHeading = ({
  number,
  title,
}: {
  number: string;
  title: string;
}) => (
  <div>
    <p className="mb-3 font-mono text-[10px] tracking-[0.3em] text-[#ff6a29]">
      {number} / PORTFOLIO
    </p>
    <h2 className="text-3xl font-black tracking-tight">
      {title}
      <span className="text-[#ff4d00]">.</span>
    </h2>
    <div className="mt-4 h-1 w-12 rounded-full bg-[#ff4d00]" />
  </div>
);
