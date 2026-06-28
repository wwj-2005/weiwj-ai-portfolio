"use client";

import { motion } from "framer-motion";

import { profile, resumeSummary } from "@/data";

const summaryCards = [
  { title: "教育背景", items: resumeSummary.education },
  { title: "实践方向", items: resumeSummary.focus },
  { title: "认证", items: resumeSummary.certifications },
  { title: "奖学金", items: resumeSummary.honors },
];

export default function ResumeSummary() {
  return (
    <section id="resume" className="relative w-full py-16 md:py-20">
      <div className="absolute inset-x-12 top-24 h-px bg-gradient-to-r from-transparent via-purple/40 to-transparent" />
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-blue-100">
          Verified Resume
        </p>
        <h1 className="heading mt-3">
          Resume <span className="text-purple">summary</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
          以下信息来自已复制到网站的简历 PDF，仅保留简历中能明确读取的内容。
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
        {summaryCards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, delay: index * 0.06 }}
            whileHover={{ y: -6, rotateX: 4 }}
            className="portfolio-card rounded-2xl border border-white/[0.1] bg-white/[0.045] p-6 backdrop-blur-xl"
          >
            <h2 className="text-xl font-bold text-white">{card.title}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {card.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-sm text-white-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        className="mt-4 rounded-2xl border border-white/[0.1] bg-white/[0.04] p-6 backdrop-blur-xl"
      >
        <p className="text-sm font-medium text-purple">论文</p>
        <p className="mt-2 text-sm leading-7 text-white-100">
          {resumeSummary.paper}
        </p>
      </motion.div>

      <div className="mt-6 flex justify-center">
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="hero-action rounded-lg border border-purple/30 bg-purple/10 px-5 py-3 text-sm text-white transition hover:bg-purple/20"
        >
          查看完整简历 PDF
        </a>
      </div>
    </section>
  );
}
