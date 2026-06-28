"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { label: "专业排名", value: "1/91", note: "简历信息", tone: "from-amber-200/25" },
  { label: "国家奖学金", value: "1", note: "简历信息", tone: "from-purple/[0.24]" },
  { label: "国家级/省级奖项", value: "10+", note: "简历信息", tone: "from-cyan-300/22" },
  { label: "软件著作权", value: "2", note: "材料文件", tone: "from-blue-300/20" },
  { label: "论文", value: "1", note: "简历信息", tone: "from-fuchsia-300/20" },
  { label: "国家级立项", value: "1", note: "简历信息", tone: "from-emerald-300/[0.18]" },
];

export default function AchievementStats() {
  return (
    <section className="relative w-full py-12 md:py-16">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent" />
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
            Achievement Dashboard
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-white md:text-5xl">
            Verified <span className="text-purple">milestones</span>
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-white-200">
          数据来自简历、证书与软件著作权材料，用更清晰的仪表盘方式呈现核心成果。
        </p>
      </div>

      <div className="stats-stage grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-6">
        {stats.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 24, rotateX: -14 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -10, rotateX: 9, rotateY: index % 2 ? -6 : 6 }}
            className="kpi-card group relative min-h-44 overflow-hidden rounded-3xl border border-white/[0.12] bg-white/[0.045] p-4 backdrop-blur-xl md:min-h-52 md:p-5"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.tone} via-transparent to-transparent opacity-90`}
            />
            <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/[0.08] blur-2xl transition group-hover:bg-purple/[0.18]" />
            <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white-200 md:text-xs">
                  {item.label}
                </p>
                <AnimatedCounter
                  value={item.value}
                  duration={820 + index * 55}
                  className="mt-5 block text-5xl font-black tracking-tight text-white drop-shadow-[0_0_20px_rgba(203,172,249,0.28)] md:text-6xl"
                />
              </div>
              <p className="mt-5 inline-flex w-fit rounded-full border border-white/[0.1] bg-black/20 px-3 py-1 text-[10px] text-purple md:text-xs">
                {item.note}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
