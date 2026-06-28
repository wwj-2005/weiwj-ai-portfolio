import { gridItems } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

const Grid = () => {
  return (
    <section id="about" className="w-full py-16 md:py-20">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <h1 className="heading">
          About <span className="text-purple">Wenjie Wei</span>
        </h1>
        <p className="mt-5 text-sm leading-7 text-white-200 md:text-base">
          以 AI 项目实践为主线，把课程、竞赛和工程能力串成可展示的个人作品集。
        </p>
      </div>
      <BentoGrid className="w-full">
        {gridItems.map((item, i) => (
          <BentoGridItem
            id={item.id}
            key={i}
            title={item.title}
            description={item.description}
            // remove icon prop
            // remove original classname condition
            className={item.className}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
      </BentoGrid>
    </section>
  );
};

export default Grid;
