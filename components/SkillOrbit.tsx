import type { CSSProperties } from "react";

const skills = [
  { name: "Python", x: "50%", y: "8%" },
  { name: "PyTorch", x: "73%", y: "16%" },
  { name: "OpenCV", x: "88%", y: "36%" },
  { name: "YOLOv8", x: "83%", y: "64%" },
  { name: "NLP", x: "68%", y: "82%" },
  { name: "BGE-M3", x: "48%", y: "88%" },
  { name: "Django", x: "29%", y: "82%" },
  { name: "MySQL", x: "13%", y: "64%" },
  { name: "Next.js", x: "10%", y: "38%" },
  { name: "Tailwind", x: "25%", y: "16%" },
  { name: "Three.js", x: "38%", y: "28%" },
  { name: "Framer Motion", x: "61%", y: "29%" },
];

export default function SkillOrbit() {
  return (
    <section id="skills" className="w-full py-16 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="heading">
          AI <span className="text-purple">skill stack</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
          从模型训练、视觉算法、知识图谱到 Web 工程化展示，围绕可运行的 AI
          项目搭建工具链。
        </p>
      </div>

      <div className="relative mx-auto mt-12 hidden h-[30rem] max-w-5xl items-center justify-center rounded-2xl border border-white/[0.08] bg-black-200/30 md:flex">
        <div className="absolute h-56 w-56 rounded-full border border-purple/25" />
        <div className="absolute h-80 w-80 rounded-full border border-cyan-300/15" />
        <div className="absolute h-[26rem] w-[26rem] rounded-full border border-white/[0.06]" />
        <div className="skill-orbit-center">
          <span className="text-sm text-white-200">Core</span>
          <strong className="text-xl text-white">AI System</strong>
        </div>

        {skills.map((skill, index) => (
          <span
            key={skill.name}
            className="skill-orbit-item"
            style={
              {
                "--orbit-x": skill.x,
                "--orbit-y": skill.y,
                "--delay": `${index * 0.22}s`,
              } as CSSProperties
            }
          >
            {skill.name}
          </span>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:hidden">
        {skills.map((skill) => (
          <span
            key={skill.name}
            className="rounded-lg border border-white/[0.1] bg-[#10132E] px-4 py-3 text-center text-sm text-white-100"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </section>
  );
}
