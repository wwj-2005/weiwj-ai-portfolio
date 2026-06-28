"use client";

import { useState } from "react";
import Image from "next/image";
import { FaEnvelope, FaFileArrowDown } from "react-icons/fa6";

import { profile, socialMedia } from "@/data";

const isExternal = (href: string) =>
  href.startsWith("http") || href.endsWith(".pdf");

const Footer = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
  };

  return (
    <footer className="relative w-full pb-10 pt-16 md:pt-20" id="contact">
      <div className="pointer-events-none absolute left-0 -bottom-72 min-h-96 w-full">
        <div className="h-full w-full bg-[url('/footer-grid.svg')] bg-cover bg-center opacity-45" />
      </div>

      <div className="glow-panel relative z-10 mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/[0.12] bg-white/[0.045] p-6 text-center backdrop-blur-xl md:p-10">
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-purple/70 to-transparent" />
        <div className="absolute -left-20 top-10 h-44 w-44 rounded-full bg-purple/[0.12] blur-3xl" />
        <div className="absolute -right-20 bottom-8 h-44 w-44 rounded-full bg-cyan-300/10 blur-3xl" />

        <div className="relative z-10 flex flex-col items-center">
          <p className="text-xs uppercase tracking-[0.28em] text-blue-100">
            Contact
          </p>
          <h1 className="heading mt-3 max-w-4xl">
            Contact <span className="text-purple">魏文杰</span>
          </h1>
          <p className="my-5 max-w-2xl text-sm leading-7 text-white-200 md:mt-8 md:text-base">
            如需查看完整简历或联系本人，请使用以下入口。
          </p>

          <div className="flex w-full max-w-2xl flex-col items-center gap-4">
            <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={`mailto:${profile.email}`}
                className="hero-action inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-slate-950 px-5 text-sm font-medium text-white transition hover:border-purple/40"
              >
                Email <FaEnvelope />
              </a>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="hero-action inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-purple/30 bg-purple/15 px-5 text-sm font-medium text-white transition hover:bg-purple/25"
              >
                Resume <FaFileArrowDown />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="hero-action inline-flex h-12 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] px-5 text-sm font-medium text-white transition hover:border-purple/40"
              >
                {copied ? "Copied!" : "复制邮箱"}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
              <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-white-200">
                Email: {profile.email}
              </span>
              {socialMedia.map((info) => (
                <a
                  key={info.id}
                  href={info.href}
                  target={isExternal(info.href) ? "_blank" : undefined}
                  rel={isExternal(info.href) ? "noreferrer" : undefined}
                  className="rounded-full border border-white/[0.1] bg-white/[0.04] px-4 py-2 text-white-200 transition hover:border-purple/40 hover:text-purple"
                >
                  {info.name}
                </a>
              ))}
            </div>

            {copied && (
              <div className="copied-glow flex items-center gap-2 rounded-full border border-purple/25 bg-purple/10 px-4 py-1.5 text-sm text-blue-100">
                <span className="h-2 w-2 rounded-full bg-purple" />
                Copied!
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center justify-between gap-5 md:flex-row">
        <p className="text-sm font-light text-white-200 md:text-base md:font-normal">
          Copyright © 2026 Wenjie Wei
        </p>

        <div className="flex items-center gap-4">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.href}
              target={isExternal(info.href) ? "_blank" : undefined}
              rel={isExternal(info.href) ? "noreferrer" : undefined}
              aria-label={info.name}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-black-200 bg-opacity-75 backdrop-blur-lg backdrop-filter transition hover:border-purple/40"
            >
              <Image src={info.img} alt="" width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
