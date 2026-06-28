/* eslint-disable @next/next/no-img-element */

import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

const Experience = () => {
  return (
    <section id="experience" className="w-full py-16 md:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="heading">
          Learning & <span className="text-purple">project timeline</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
          从计算机基础到 AI 工程实践，逐步把课程积累转化为可展示的系统项目。
        </p>
      </div>

      <div className="mt-12 grid w-full grid-cols-1 gap-6 lg:grid-cols-2">
        {workExperience.map((card, index) => (
          <Button
            key={card.id}
            duration={12000 + index * 1600}
            borderRadius="1.25rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.25rem * 0.96)`,
            }}
            className="min-h-52 flex-1 border-neutral-200 text-black dark:border-slate-800 dark:text-white"
          >
            <div className="flex h-full flex-col gap-5 p-5 md:flex-row md:items-start md:p-7">
              <div className="flex shrink-0 items-center gap-4 md:flex-col md:items-start">
                <span className="rounded-full border border-purple/25 bg-purple/10 px-4 py-1.5 text-lg font-bold text-purple">
                  {card.year}
                </span>
                <img
                  src={card.thumbnail}
                  alt=""
                  className="h-14 w-14 md:h-16 md:w-16"
                />
              </div>

              <div>
                <h2 className="text-start text-xl font-bold md:text-2xl">
                  {card.title}
                </h2>
                <p className="mt-3 text-start text-sm leading-7 text-white-100 md:text-base">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
