"use client";

import { motion } from "framer-motion";
import {
  FaCircleNodes,
  FaMicrochip,
  FaRobot,
  FaShieldHalved,
  FaWaveSquare,
} from "react-icons/fa6";

import { resumeExperiences } from "@/data";

const mainProject = resumeExperiences[0];
const secondaryProjects = resumeExperiences.slice(1, 3);
const competitionExperiences = resumeExperiences.slice(3);

const mainBadges = [
  "国家级大学生创新训练计划项目",
  "项目负责人",
  "语音交互",
  "数据处理",
  "系统监控",
  "设备管理",
  "用户管理",
  "软著 2 项",
  "论文 1 篇",
];

const systemModules = [
  ["语音交互", "Voice Interaction"],
  ["数据处理", "Data Processing"],
  ["系统监控", "System Monitor"],
  ["设备管理", "Device Management"],
  ["用户管理", "User Management"],
];

const icons = [<FaRobot key="robot" />, <FaMicrochip key="chip" />];

const RecentProjects = () => {
  return (
    <section id="experience" className="relative py-16 md:py-24">
      <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-purple/10 blur-3xl" />
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-blue-100">
          Featured Projects
        </p>
        <h1 className="heading mt-3">
          Projects & <span className="text-purple">experience</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
          以下内容来自简历中的实践经历和项目经历，重点展示国家级立项、机器人控制与视觉识别相关实践。
        </p>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.24 }}
        transition={{ duration: 0.55 }}
        whileHover={{ y: -10, rotateX: 3 }}
        className="featured-project relative mt-12 overflow-hidden rounded-[2rem] border border-white/[0.14] bg-white/[0.045] p-5 backdrop-blur-xl md:p-8"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(203,172,249,0.22),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(34,211,238,0.16),transparent_32%)]" />
        <div className="absolute inset-y-8 right-1/2 hidden w-px bg-gradient-to-b from-transparent via-white/20 to-transparent lg:block" />
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="inline-flex rounded-full border border-amber-300/30 bg-amber-300/[0.12] px-4 py-1.5 text-xs font-bold text-amber-100 shadow-[0_0_32px_rgba(251,191,36,0.12)]">
                {mainProject.type}
              </span>
              <span className="inline-flex rounded-full border border-purple/30 bg-purple/10 px-4 py-1.5 text-xs font-semibold text-purple">
                项目负责人
              </span>
            </div>

            <h2 className="max-w-4xl text-3xl font-black leading-tight text-white md:text-5xl">
              {mainProject.title}
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-white-100 md:text-base">
              {mainProject.description}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3">
              {[
                ["2", "软著"],
                ["1", "论文"],
                ["1", "国家级立项"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="result-chip rounded-2xl border border-white/[0.12] bg-black/25 p-4 text-center"
                >
                  <p className="text-3xl font-black text-white">{value}</p>
                  <p className="mt-1 text-[11px] text-white-200">{label}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {mainBadges.map((badge) => (
                <span
                  key={badge}
                  className="project-badge rounded-full border border-white/[0.12] bg-black/25 px-3 py-1.5 text-xs text-white-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-80 overflow-hidden rounded-3xl border border-white/[0.1] bg-black/25 p-5">
            <div className="cyber-grid absolute inset-0 rounded-3xl opacity-35" />
            <div className="neural-thread neural-thread-one" />
            <div className="neural-thread neural-thread-two" />
            <div className="neural-node neural-node-a" />
            <div className="neural-node neural-node-b" />
            <div className="neural-node neural-node-c" />
            <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple/20 shadow-[0_0_70px_rgba(203,172,249,0.16)]" />
            <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/20" />
            <FaWaveSquare className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-5xl text-purple/75 drop-shadow-[0_0_24px_rgba(203,172,249,0.5)]" />

            <div className="relative z-20 grid h-full content-center gap-4">
              {systemModules.map(([cn, en], index) => (
                <motion.div
                  key={cn}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ x: 6, scale: 1.015 }}
                  className="module-chip flex items-center justify-between rounded-2xl border border-white/[0.1] bg-white/[0.06] px-4 py-3 backdrop-blur"
                >
                  <span className="font-semibold text-white">{cn}</span>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-purple md:text-xs">
                    {en}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.article>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {secondaryProjects.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24, rotateX: -8 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            whileHover={{ y: -10, rotateY: index === 0 ? -4 : 4 }}
            className="project-3d-card relative overflow-hidden rounded-3xl border border-white/[0.12] bg-white/[0.045] p-6 backdrop-blur-xl"
          >
            <div className="absolute right-5 top-5 text-5xl text-purple/20">
              {icons[index]}
            </div>
            <span className="rounded-full border border-purple/25 bg-purple/10 px-3 py-1 text-xs text-purple">
              {item.type}
            </span>
            <h3 className="mt-5 max-w-xl text-2xl font-black leading-snug text-white">
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-white-100">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {competitionExperiences.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="portfolio-card rounded-2xl border border-white/[0.1] bg-black/25 p-5 backdrop-blur"
          >
            <FaShieldHalved className="text-xl text-amber-200" />
            <p className="mt-4 text-xs text-purple">{item.type}</p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white-100">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
