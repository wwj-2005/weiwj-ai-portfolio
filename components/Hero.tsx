"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  FaAward,
  FaCertificate,
  FaEnvelope,
  FaFileArrowDown,
  FaGithub,
  FaMedal,
  FaStar,
} from "react-icons/fa6";

import { profile } from "@/data";
import TechBackground from "./TechBackground";
import AnimatedCounter from "./AnimatedCounter";
import InteractiveGlowCard from "./InteractiveGlowCard";
import MagneticButton from "./MagneticButton";
import MascotBot from "./MascotBot";

const heroBadges = [
  "人工智能专业",
  "专业排名 1/91",
  "国家奖学金",
  "国家级/省级奖项 10+",
];

const heroMetrics = [
  { label: "Ranking", value: "1/91" },
  { label: "Awards", value: "10+" },
  { label: "Copyrights", value: "2" },
];

const heroHighlights = [
  { label: "专业排名", value: "1/91" },
  { label: "国家奖学金", value: "1" },
  { label: "国家级立项", value: "1" },
];

const actions = [
  {
    label: "查看简历 PDF",
    href: profile.resume,
    icon: <FaFileArrowDown />,
    external: true,
  },
  { label: "查看获奖证书", href: "#awards", icon: <FaMedal /> },
  { label: "查看软著成果", href: "#copyrights", icon: <FaCertificate /> },
  { label: "GitHub", href: profile.github, icon: <FaGithub />, external: true },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden pb-12 pt-24 md:pb-16 md:pt-28 lg:min-h-screen lg:pt-32"
    >
      <TechBackground />

      <div className="hero-constellation pointer-events-none absolute inset-x-4 top-28 hidden h-[62vh] lg:block" />

      <div className="relative z-10 grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="relative order-1 lg:order-2"
        >
          <InteractiveGlowCard className="glow-panel relative overflow-hidden rounded-[1.75rem] border border-white/[0.12] bg-black/30 p-5 backdrop-blur-xl md:rounded-[2rem] md:p-8">
            <MascotBot />
            <div className="scanline pointer-events-none absolute inset-x-0 top-0 h-32 opacity-50" />
            <div className="absolute -right-10 -top-10 hidden h-36 w-36 rounded-full border border-purple/25 md:block" />
            <div className="absolute right-8 top-8 hidden h-2 w-2 rounded-full bg-amber-200 shadow-[0_0_32px_rgba(251,191,36,0.8)] lg:block" />

            <p className="inline-flex items-center gap-2 rounded-full border border-purple/30 bg-purple/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-purple shadow-[0_0_36px_rgba(203,172,249,0.12)] md:text-xs">
              <FaAward /> National Competition Resume
            </p>

            <h1 className="mt-5 text-[3.1rem] font-black leading-none tracking-tight text-white drop-shadow-[0_0_26px_rgba(203,172,249,0.28)] sm:text-6xl md:text-7xl lg:text-8xl">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-3xl text-lg font-bold leading-snug text-blue-100 md:text-2xl">
              人工智能专业｜专业排名 1/91｜国家奖学金
            </p>
            <p className="mt-3 text-sm font-semibold leading-6 text-amber-100 md:text-lg">
              国家级项目负责人｜国家级/省级竞赛奖项 10+
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2 md:max-w-2xl md:gap-3">
              {heroHighlights.map((item) => (
                <div
                  key={item.label}
                  className="hero-mini-stat rounded-2xl border border-white/[0.12] bg-white/[0.055] px-3 py-3 text-center backdrop-blur"
                >
                  <AnimatedCounter
                    value={item.value}
                    className="text-2xl font-black text-white md:text-4xl"
                    duration={760}
                  />
                  <p className="mt-1 text-[10px] font-medium text-white-200 md:text-xs">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-7 text-white-200 md:text-base">
              {profile.intro}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {heroBadges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/[0.12] bg-white/[0.055] px-3 py-1.5 text-xs text-white-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {actions.map((action, index) => (
                <MagneticButton
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer" : undefined}
                  className={`hero-action inline-flex h-12 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold text-white backdrop-blur transition ${
                    index === 0
                      ? "border-amber-200/35 bg-amber-200/[0.12] shadow-[0_0_34px_rgba(251,191,36,0.14)] hover:border-amber-200/60"
                      : "border-white/[0.12] bg-white/[0.06] hover:border-purple/45"
                  }`}
                >
                  {action.label}
                  {action.icon}
                </MagneticButton>
              ))}
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white-200 transition hover:text-purple"
            >
              <FaEnvelope /> {profile.email}
            </a>
          </InteractiveGlowCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -34, rotateY: -22 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="hero-perspective order-2 mx-auto w-full max-w-[310px] sm:max-w-sm lg:order-1 lg:max-w-md"
        >
          <motion.div
            animate={{ y: [0, -12, 0], rotateZ: [-1.2, 1.2, -1.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ rotateY: -8, rotateX: 5, scale: 1.02 }}
            className="identity-card relative overflow-hidden rounded-[1.75rem] border border-white/[0.14] bg-white/[0.055] p-3 shadow-2xl shadow-purple/20 backdrop-blur-xl md:rounded-[2rem] md:p-4"
          >
            <div className="orbital-ring absolute left-1/2 top-1/2 h-[126%] w-[126%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <div className="absolute -left-16 top-10 h-32 w-32 rounded-full bg-cyan-300/[0.12] blur-2xl" />
            <div className="absolute -right-20 bottom-14 h-44 w-44 rounded-full bg-purple/[0.16] blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.2),transparent_28%),linear-gradient(135deg,rgba(203,172,249,0.18),rgba(34,211,238,0.07),transparent)]" />
            <div className="relative overflow-hidden rounded-[1.35rem] border border-white/[0.12]">
              <div className="relative aspect-[4/5] w-full">
                <Image
                src={profile.avatar}
                alt="魏文杰头像"
                  fill
                  priority
                  sizes="(max-width: 768px) 310px, 430px"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/38 to-transparent p-4 md:p-5">
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-blue-100">
                  <FaStar className="text-amber-200" /> Resume ID
                </p>
                <h2 className="mt-1 text-3xl font-black text-white md:text-4xl">
                  {profile.name}
                </h2>
              </div>
            </div>
            <div className="relative mt-3 grid grid-cols-3 gap-2 md:mt-4">
              {heroMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.1] bg-black/28 p-2.5 text-center md:p-3"
                >
                  <p className="text-lg font-black text-white md:text-xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white-200 md:text-[10px]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="relative mt-3 rounded-2xl border border-amber-200/20 bg-amber-200/10 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.22em] text-amber-100">
              National Award Profile
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
