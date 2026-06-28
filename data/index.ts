export const navItems = [
  { name: "首页", link: "#home" },
  { name: "简历", link: "#resume" },
  { name: "获奖", link: "#awards" },
  { name: "软著", link: "#copyrights" },
  { name: "经历", link: "#experience" },
  { name: "联系", link: "#contact" },
];

export const profile = {
  name: "魏文杰",
  school: "桂林理工大学",
  major: "人工智能专业本科生",
  avatar: "/profile/wenjie-wei-avatar.jpg",
  resume: "/resume/wenjie-wei-resume.pdf",
  email: "mariamaddyoc688@gmail.com",
  github: "https://github.com/wwj-2005",
  location: "开封市",
  intro:
    "桂林理工大学人工智能专业本科生。简历材料显示专业排名 1/91，获国家奖学金，具备机器人控制、计算机视觉、数据建模与嵌入式开发实践经验。",
};

export const resumeSummary = {
  education: [
    "桂林理工大学",
    "人工智能专业本科生",
    "专业排名 1/91",
  ],
  focus: [
    "机器人控制",
    "计算机视觉",
    "数据建模",
    "嵌入式开发",
  ],
  certifications: [
    "大学英语四级（CET-4）",
    "普通话二级甲等",
    "计算机四级",
    "网络安全工程师四级",
    "信息安全工程师四级",
  ],
  honors: ["国家奖学金", "校一等奖学金", "卓越工程师奖金"],
  paper:
    "第一作者论文（已录用，知网收录）：《深度学习在钢结构腐蚀检测领域的研究现状》",
};

export const resumeExperiences = [
  {
    title: "慧声银龄—适老化多模态交互中枢",
    type: "国家级大学生创新计划项目",
    description:
      "负责项目需求分析、功能框架设计与软件系统原型开发，完成语音交互、数据处理、系统监控、设备管理、用户管理等模块的阶段性开发与测试。",
  },
  {
    title: "基于多传感融合的机器人感知与控制系统",
    type: "项目经历",
    description:
      "对旧版控制代码进行分模块重构与核心参数调优，简历记录路径规划延迟降低约 550 毫秒，任务执行成功率提升 20%。",
  },
  {
    title: "基于机器狗的视觉识别与动态追踪射击系统",
    type: "项目经历",
    description:
      "实现从目标捕捉、动态对齐到击发的自动化流程，简历记录端到端响应时间控制在 2 秒内，目标识别准确率达 80%。",
  },
  {
    title: "睿抗机器人开发者大赛",
    type: "国家级竞赛，全国一等奖",
    description:
      "负责机器人感知系统与运动控制模块联调，完成传感器数据采集、路径识别与动作执行闭环控制。",
  },
  {
    title: "全国大学生统计建模大赛",
    type: "区省级竞赛，二等奖",
    description:
      "负责数据清洗、特征工程与模型融合，形成可解释的建模报告与可复现代码。",
  },
  {
    title: "国际大学生 iCAN 创新创业大赛",
    type: "国家级竞赛，二等奖",
    description:
      "参与智能系统方案设计、产品逻辑梳理与项目展示，完成技术方案优化及竞赛答辩支持。",
  },
];

export const certificates = [
  {
    name: "睿抗机器人开发者大赛",
    level: "国家级",
    award: "全国一等奖",
    image: "/certificates/raicom-robot-developer-national-first.jpg",
  },
  {
    name: "一带一路暨金砖国家技能发展与技术创新大赛",
    level: "国家级",
    award: "二等奖",
    image: "/certificates/brics-skills-national-second.jpg",
  },
  {
    name: "国际大学生 ICAN 创新创业大赛",
    level: "国家级",
    award: "二等奖",
    image: "/certificates/ican-innovation-national-second.png",
  },
  {
    name: "第十七届蓝桥杯全国大学生软件和信息技术大赛人工智能赛全国总决赛",
    level: "国家级",
    award: "三等奖",
    image: "/certificates/lanqiao-ai-national-final-third.jpg",
  },
  {
    name: "广西大学生人工智能设计大赛",
    level: "区省级",
    award: "一等奖",
    image: "/certificates/guangxi-ai-design-provincial-first.jpg",
  },
  {
    name: "全国大学生统计建模大赛",
    level: "区省级",
    award: "二等奖",
    image: "/certificates/statistics-modeling-provincial-second.png",
  },
  {
    name: "全国大学生电子设计竞赛",
    level: "区级",
    award: "二等奖",
    image: "/certificates/electronic-design-regional-second.jpg",
  },
  {
    name: "全国大学生计算机设计大赛",
    level: "区省级",
    award: "三等奖",
    image: "/certificates/computer-design-provincial-third.jpg",
  },
];

export const softwareCopyrights = [
  {
    name: "计算机数据处理综合管理系统",
    type: "软件著作权",
    award: "登记材料",
    image:
      "/software-copyrights/computer-data-processing-management-system.jpg",
  },
  {
    name: "计算机系统性能监控平台",
    type: "软件著作权",
    award: "登记材料",
    image:
      "/software-copyrights/computer-system-performance-monitoring-platform.jpg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    href: "https://github.com/wwj-2005",
    img: "/git.svg",
  },
  {
    id: 2,
    name: "Resume",
    href: "/resume/wenjie-wei-resume.pdf",
    img: "/link.svg",
  },
];

export const gridItems: {
  id: number;
  title: string;
  description: string;
  className: string;
  imgClassName: string;
  titleClassName: string;
  img: string;
  spareImg: string;
}[] = [];

export const workExperience = resumeExperiences.map((item, index) => ({
  id: index + 1,
  year: "",
  title: item.title,
  desc: item.description,
  className: "md:col-span-2",
  thumbnail: `/exp${Math.min(index + 1, 4)}.svg`,
}));

export const testimonials: {
  quote: string;
  name: string;
  title: string;
}[] = [];

export const companies: {
  id: number;
  name: string;
  img: string;
  nameImg: string;
}[] = [];
