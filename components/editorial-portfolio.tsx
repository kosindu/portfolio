"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { credentials, experiences, profile } from "@/data/portfolio";

const navItems = ["Home", "About", "Experience", "Skills", "Contact"];

const stats = [
  { value: "6+", label: "Years Experience", subtitle: "IT + Operations" },
  { value: "2", label: "Sweden + Sri Lanka", subtitle: "Operational Experience" },
  { value: "Site", label: "Industrial Site Support", subtitle: "Boden + Skellefte\u00e5" },
  { value: "Compliance", label: "Compliance-Aware IT", subtitle: "Records + Access" }
];

const skillGroups = [
  {
    title: "IT Operations & Infrastructure",
    text: "I support users, hardware readiness, site systems, infrastructure coordination, and day-to-day IT operations."
  },
  {
    title: "Cybersecurity, Compliance & Data",
    text: "I work with controlled access, documentation, compliance records, NCR follow-up, and careful handling of operational data."
  },
  {
    title: "Leadership & Coordination",
    text: "I coordinate teams, follow up with stakeholders, support training, and keep work moving across different functions."
  },
  {
    title: "Digital Tools & Reporting",
    text: "I use Excel trackers, KPI reporting, SharePoint, ERP systems, Factory App, and management reports to make work visible."
  },
  {
    title: "IT Systems & Platforms",
    text: "I work with Microsoft 365, Outlook, Word, Excel, PowerPoint, SharePoint, Dynamics 365, ERP systems, and ASYCUDA World."
  },
  {
    title: "Reporting & Documentation",
    text: "I prepare trackers, reports, compliance records, audit-ready documents, backup follow-up, and version-controlled files."
  }
];

const experienceTags = [
  ["Site IT", "Access", "Hardware", "Reporting", "Compliance"],
  ["Leadership", "Quality Systems", "NCR", "KPI", "Factory App"],
  ["IT Admin", "ASYCUDA", "User Rights", "Backups", "Documentation"],
  ["Software", "Support", "Requirements", "Troubleshooting", "Data"]
];

function Reveal({
  children,
  delay = 0,
  className = ""
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-[#f4f0e8]/90 backdrop-blur-xl">
      <nav className="container-shell flex h-16 items-center justify-between gap-4">
        <a href="#home" className="grid size-10 place-items-center rounded-full bg-black font-display text-sm font-bold text-white">
          KK
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-[#d48a08]">
              {item}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-2 text-sm font-semibold sm:flex">
          <span className="size-2 rounded-full bg-[#f6b73c]" />
          {profile.location}
        </div>
      </nav>
    </header>
  );
}

function EditorialVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yTop = useTransform(scrollYProgress, [0, 1], [-10, 12]);
  const yBottom = useTransform(scrollYProgress, [0, 1], [10, -10]);

  return (
    <motion.div
      ref={ref}
      whileHover={{ rotateX: 0.6, rotateY: -1, y: -3 }}
      transition={{ type: "spring", stiffness: 160, damping: 22 }}
      className="hero-visual-shadow relative min-h-[400px] overflow-hidden rounded-[2rem] border border-black/10 bg-[#f6b73c] p-5 md:min-h-[500px] md:p-8"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.2),transparent_52%)]" />

      <motion.div style={{ y: yTop }} className="paper-panel absolute left-5 right-5 top-7 rotate-[-2deg] rounded-[1.5rem] p-5 md:left-8 md:right-16 md:top-8 md:p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <span className="rounded-full bg-black px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">Site IT</span>
          <span className="hidden text-xs font-semibold text-black/45 sm:inline">Access / Support / Records</span>
        </div>
        <div className="space-y-3">
          <div className="h-3 w-4/5 rounded-full bg-black" />
          <div className="h-3 w-3/5 rounded-full bg-black/28" />
          <div className="h-3 w-2/3 rounded-full bg-black/20" />
        </div>
      </motion.div>

      <motion.div
        style={{ y: yBottom }}
        className="absolute bottom-11 left-5 right-5 rotate-[1.5deg] rounded-[1.5rem] bg-black p-5 text-white shadow-[0_8px_18px_rgba(0,0,0,0.14)] md:bottom-14 md:left-28 md:right-8 md:p-6"
      >
        <div className="mb-5 grid grid-cols-3 gap-2 md:gap-3">
          {["Access", "Reports", "Docs"].map((label) => (
            <div key={label} className="rounded-full border border-white/15 px-3 py-2 text-center text-xs font-semibold">
              {label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-[1fr_auto] items-end gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">Digital</p>
            <p className="mt-2 font-display text-3xl font-black leading-none tracking-[-0.05em]">Reports</p>
          </div>
          <div className="flex h-20 items-end gap-2">
            {[34, 52, 40, 64].map((height, index) => (
              <span key={index} className="w-5 rounded-full bg-[#f6b73c]" style={{ height }} />
            ))}
          </div>
        </div>
      </motion.div>

      <div className="absolute right-5 top-7 grid size-12 place-items-center rounded-full border border-black/10 bg-white text-black shadow-[0_6px_14px_rgba(0,0,0,0.07)] md:right-8 md:top-8 md:size-14">
        <ArrowUpRight size={24} />
      </div>
      <div className="absolute bottom-8 left-5 hidden rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-bold text-black shadow-[0_6px_14px_rgba(0,0,0,0.07)] sm:block md:left-8">
        Compliance
      </div>
      <div className="absolute inset-x-8 top-1/2 h-px bg-black/12" />
    </motion.div>
  );
}

function Hero() {
  return (
    <section id="home" className="container-shell grid max-w-full gap-12 overflow-hidden pb-18 pt-24 md:py-32 lg:min-h-[860px] lg:grid-cols-[0.98fr_1.02fr] lg:items-center xl:gap-16">
      <div className="max-w-3xl">
        <motion.p
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7 inline-flex rounded-full border border-black/15 px-4 py-2 text-sm font-bold md:mb-9"
        >
          Site IT / Infrastructure / Digital Support
        </motion.p>
        <motion.h1
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(4rem,10vw,8.2rem)] font-black leading-[0.9] tracking-[-0.07em] text-black"
        >
          Kosindu
          <br />
          Kasthuri
        </motion.h1>
        <Reveal className="mt-10 max-w-3xl overflow-hidden">
          <p className="text-balance text-[clamp(1.45rem,2.4vw,2.25rem)] font-semibold leading-[1.12] text-black">{profile.title}</p>
          <p className="mt-7 max-w-[22rem] text-[clamp(1.02rem,1.2vw,1.16rem)] leading-[1.78] text-[#4e4942] sm:max-w-2xl">
            I work with IT operations, infrastructure support, access management, hardware coordination, digital reporting, and documentation for
            site-based and compliance-driven teams.
          </p>
        </Reveal>
        <Reveal className="mt-9 flex max-w-[22rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/72 px-4 py-2 text-sm font-bold">
            <MapPin size={16} />
            {profile.location}
          </a>
          <a
            href={`tel:${profile.phone.replaceAll(" ", "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/72 px-4 py-2 text-sm font-bold"
          >
            <Phone size={16} />
            {profile.phone}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-w-0 items-center gap-2 rounded-full border border-black/15 bg-white/72 px-4 py-2 text-sm font-bold"
          >
            <Mail size={16} />
            <span className="truncate">{profile.email}</span>
          </a>
        </Reveal>
        <Reveal className="mt-10 flex max-w-[22rem] flex-col gap-3 sm:max-w-none sm:flex-row">
          <a href="#experience" className="inline-flex items-center justify-center gap-2 rounded-full bg-black px-7 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#211b12]">
            View Experience
            <ArrowDown size={18} />
          </a>
          <a href={profile.cv} className="inline-flex items-center justify-center gap-2 rounded-full border border-black px-7 py-4 font-bold text-black transition hover:-translate-y-0.5 hover:bg-white">
            <Download size={18} />
            Download CV
          </a>
        </Reveal>
      </div>
      <Reveal delay={0.08}>
        <EditorialVisual />
      </Reveal>
    </section>
  );
}

function Marquee() {
  const text = `SITE IT \u2022 INFRASTRUCTURE \u2022 DIGITAL SUPPORT \u2022 COMPLIANCE \u2022 REPORTING \u2022 `;
  return (
    <section className="sticky top-16 z-20 overflow-hidden bg-black py-3 text-white md:py-4">
      <div className="marquee-shell">
        <div className="marquee-track flex w-max whitespace-nowrap pl-10 font-display text-[clamp(2rem,4.5vw,4.15rem)] font-black uppercase leading-none tracking-[-0.04em] md:pl-16">
          <span className="pr-10">{text.repeat(2)}</span>
          <span className="pr-10">{text.repeat(2)}</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="container-shell py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <Reveal>
          <h2 className="max-w-[880px] text-balance font-display text-[clamp(2.55rem,5.8vw,5.4rem)] font-black leading-[0.98] tracking-[-0.055em] text-black">
            IT support built for real site conditions.
          </h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="max-w-2xl text-[clamp(1.02rem,1.2vw,1.16rem)] font-medium leading-[1.78] text-[#3e3933]">
            I have 6+ years of experience across IT administration, industrial site support, production systems, reporting, and compliance-driven digital
            workflows. I have worked in environments where priorities change quickly, documentation matters, and users need reliable support without
            delay.
          </p>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.04}>
            <div className="paper-panel flex min-h-40 flex-col justify-between rounded-[1.5rem] p-6">
              <p className="font-display text-[clamp(2.25rem,3.7vw,3.35rem)] font-black leading-none tracking-[-0.065em]">{stat.value}</p>
              <div className="pt-8">
                <p className="text-[0.77rem] font-black uppercase tracking-[0.13em] text-black">{stat.label}</p>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.12em] text-[#8a8176]">{stat.subtitle}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="bg-[#fffaf0] py-20 md:py-28">
      <div className="container-shell">
        <Reveal>
          <div className="mb-8 grid gap-6 border-b border-black pb-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <h2 className="font-display text-[clamp(3.25rem,7vw,6.5rem)] font-black leading-[0.92] tracking-[-0.07em] text-black">Experience</h2>
            <p className="max-w-2xl text-[clamp(1.02rem,1.2vw,1.16rem)] font-semibold leading-[1.78] text-[#4e4942] lg:justify-self-end">
              My experience covers site IT support, production and quality systems, public-sector IT administration, and software support across
              Sweden and Sri Lanka.
            </p>
          </div>
        </Reveal>
        <div>
          {experiences.map((job, index) => (
            <Reveal key={`${job.role}-${job.period}`} delay={0.03 * index}>
              <article className="group grid gap-6 border-b border-black/15 py-9 transition md:grid-cols-[0.12fr_0.88fr] lg:grid-cols-[0.1fr_0.42fr_0.48fr] lg:gap-8">
                <p className="font-display text-3xl font-black tracking-[-0.06em] text-[#d48a08] md:text-4xl">0{index + 1}</p>
                <div>
                  <h3 className="font-display text-[clamp(2rem,3.8vw,3.35rem)] font-black leading-[0.98] tracking-[-0.055em] text-black">{job.role}</h3>
                  <p className="mt-4 text-[clamp(1rem,1.25vw,1.18rem)] font-bold leading-7 text-[#4e4942]">{job.company}</p>
                  <p className="mt-3 text-[0.77rem] font-bold uppercase tracking-[0.13em] text-[#8a8176]">
                    {job.location} / {job.period}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {experienceTags[index].map((tag) => (
                      <span key={tag} className="rounded-full border border-black/15 px-3 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.08em]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="space-y-4 text-[clamp(1rem,1.1vw,1.08rem)] font-medium leading-8 text-[#3e3933]">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="grid grid-cols-[auto_1fr] gap-3">
                      <span className="mt-2 size-2 rounded-full bg-[#f6b73c]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="container-shell py-20 md:py-28">
      <Reveal>
        <h2 className="mb-12 max-w-4xl font-display text-[clamp(3.25rem,7vw,6.5rem)] font-black leading-[0.92] tracking-[-0.07em] text-black">
          Skills for reliable operations.
        </h2>
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((skill, index) => (
          <Reveal key={skill.title} delay={index * 0.035}>
            <motion.article
              whileHover={{ y: -5, rotate: index % 2 === 0 ? -0.35 : 0.35 }}
              className="paper-panel flex min-h-64 flex-col justify-between rounded-[1.5rem] p-7 transition"
            >
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#d48a08]">0{index + 1}</p>
              <div>
                <h3 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] font-black leading-none tracking-[-0.055em]">{skill.title}</h3>
                <p className="mt-5 leading-7 text-[#4e4942]">{skill.text}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section className="bg-black py-20 text-white md:py-28">
      <div className="container-shell">
        <Reveal>
          <h2 className="mb-12 font-display text-[clamp(3.25rem,7vw,6.5rem)] font-black leading-[0.92] tracking-[-0.07em]">Credentials</h2>
        </Reveal>
        <div className="grid gap-5 lg:grid-cols-3">
          {credentials.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.05}>
              <div className="min-h-80 rounded-[1.75rem] border border-white/16 bg-white/8 p-7">
                <p className="mb-10 inline-flex rounded-full bg-[#f6b73c] px-4 py-2 text-sm font-black text-black">{group.label}</p>
                <div className="space-y-5">
                  {group.items.map((item) => (
                    <p key={item} className="border-t border-white/18 pt-5 text-lg font-semibold leading-7 text-white/82">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="container-shell py-20 md:py-28">
      <Reveal>
        <div className="hero-visual-shadow overflow-hidden rounded-[2rem] border border-black/10 bg-[#f6b73c] p-8 md:p-12">
          <div className="grid gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="mb-6 text-sm font-black uppercase tracking-[0.22em]">Contact</p>
              <h2 className="font-display text-[clamp(3.25rem,7vw,6.5rem)] font-black leading-[0.92] tracking-[-0.07em]">
                Let&apos;s build reliable IT operations.
              </h2>
            </div>
            <div className="space-y-3">
              <a href={`mailto:${profile.email}`} className="flex items-center justify-between gap-3 rounded-full bg-black px-5 py-4 font-bold text-white">
                <span className="truncate">{profile.email}</span>
                <ArrowUpRight size={20} className="shrink-0" />
              </a>
              <a href={`tel:${profile.phone.replaceAll(" ", "")}`} className="flex items-center justify-between gap-3 rounded-full bg-white px-5 py-4 font-bold text-black">
                {profile.phone}
                <ArrowUpRight size={20} className="shrink-0" />
              </a>
              <div className="flex items-center justify-between gap-3 rounded-full border border-black/20 bg-white/45 px-5 py-4 font-bold text-black">
                {profile.location}
                <MapPin size={20} className="shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>
      <footer className="flex flex-col justify-between gap-4 border-t border-black/15 py-8 text-sm font-semibold text-[#6d675f] sm:flex-row">
        <span>{`\u00a9 2026 Kosindu Kasthuri`}</span>
        <span>IT Operations / Infrastructure / Digital Support</span>
      </footer>
    </section>
  );
}

export function EditorialPortfolio() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f0e8] text-black">
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Skills />
      <Credentials />
      <Contact />
    </main>
  );
}
