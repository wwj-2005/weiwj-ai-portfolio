"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

import { certificates, softwareCopyrights } from "@/data";

type PreviewItem = {
  name: string;
  image: string;
};

function GalleryCard({
  item,
  index,
  onPreview,
  featured,
}: {
  item: {
    name: string;
    level?: string;
    type?: string;
    award: string;
    image: string;
  };
  index: number;
  onPreview: (item: PreviewItem) => void;
  featured?: boolean;
}) {
  const isNational = item.level === "国家级";
  const isGold = item.award.includes("一等奖");

  return (
    <motion.article
      initial={{ opacity: 0, y: 26, rotateX: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.5, delay: index * 0.04 }}
      whileHover={{ y: -14, rotateX: 7, rotateY: index % 2 ? 4 : -4 }}
      className={`gallery-card group relative overflow-hidden rounded-3xl border bg-white/[0.045] backdrop-blur-xl ${
        featured ? "xl:col-span-2" : ""
      } ${
        featured || isNational
          ? "border-amber-300/30 shadow-[0_28px_90px_rgba(251,191,36,0.1)]"
          : "border-white/[0.1] shadow-purple/10"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_12%,rgba(255,214,102,0.18),transparent_30%),radial-gradient(circle_at_70%_0%,rgba(203,172,249,0.16),transparent_34%)] opacity-80" />
      <div className="edge-scan" />
      <div className="absolute left-4 top-4 z-20 flex gap-2">
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-bold ${
            isNational
              ? "border-amber-300/40 bg-amber-300/[0.14] text-amber-100"
              : "border-purple/25 bg-purple/10 text-purple"
          }`}
        >
          {item.level || item.type}
        </span>
        <span
          className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
            isGold
              ? "border-amber-200/35 bg-amber-200/[0.12] text-amber-100"
              : "border-white/[0.12] bg-black/30 text-white-100"
          }`}
        >
          {item.award}
        </span>
      </div>

      <button
        type="button"
        className={`relative block w-full overflow-hidden bg-[#080b22] ${
          featured ? "h-72" : "h-60"
        }`}
        onClick={() => onPreview({ name: item.name, image: item.image })}
        aria-label={`查看${item.name}`}
      >
        <div className="absolute inset-3 rounded-2xl border border-white/[0.08] bg-black/30" />
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes={
            featured
              ? "(max-width: 1280px) 100vw, 50vw"
              : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          }
          className="relative z-10 object-contain p-4 transition duration-300 group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-transparent to-black/25" />
        {isNational && (
          <span className="honor-stamp pointer-events-none">HONOR</span>
        )}
      </button>

      <div className="relative p-5 md:p-6">
        <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-white-200">
          {isNational ? "National Honor" : item.type ? "Software Asset" : "Provincial Honor"}
        </p>
        <h3 className="text-base font-bold leading-6 text-white md:text-lg">
          {item.name}
        </h3>
      </div>
    </motion.article>
  );
}

export default function Certificates() {
  const [preview, setPreview] = useState<PreviewItem | null>(null);

  return (
    <>
      <section id="awards" className="relative w-full py-16 md:py-24">
        <div className="absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-amber-300/30 to-transparent" />
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-amber-200">
            Honor Showroom
          </p>
          <h1 className="heading mt-3">
            Awards <span className="text-purple">exhibition</span>
          </h1>
          <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
            以下获奖信息来自用户提供的证书图片材料。国家级奖项使用更高权重的展柜样式突出展示。
          </p>
        </div>

        <div className="gallery-perspective grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {certificates.map((item, index) => (
            <GalleryCard
              key={item.image}
              item={item}
              index={index}
              featured={index === 0}
              onPreview={setPreview}
            />
          ))}
        </div>
      </section>

      <section id="copyrights" className="relative w-full py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-blue-100">
            Software Assets
          </p>
          <h1 className="heading mt-3">
            Software <span className="text-purple">copyrights</span>
          </h1>
          <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
            以下软著信息来自用户提供的软件著作权图片材料。
          </p>
        </div>

        <div className="gallery-perspective grid grid-cols-1 gap-6 md:grid-cols-2">
          {softwareCopyrights.map((item, index) => (
            <GalleryCard
              key={item.image}
              item={item}
              index={index}
              onPreview={setPreview}
            />
          ))}
        </div>
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-[6000] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotateX: -12 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            className="max-h-[90vh] w-full max-w-5xl rounded-3xl border border-white/[0.14] bg-black-100 p-4 shadow-2xl shadow-purple/20"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-base font-bold text-white md:text-lg">
                {preview.name}
              </h2>
              <button
                type="button"
                className="rounded-full border border-white/[0.15] px-4 py-2 text-sm text-white-200 transition hover:border-purple/40 hover:text-purple"
                onClick={() => setPreview(null)}
              >
                关闭
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto rounded-2xl bg-white/5">
              <Image
                src={preview.image}
                alt={preview.name}
                width={1400}
                height={1000}
                sizes="100vw"
                className="mx-auto h-auto max-h-[78vh] w-auto max-w-full object-contain"
              />
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}
