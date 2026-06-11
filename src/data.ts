/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EmployeeProfile, PersonStatus, MarketFlowData, Candidate, IntelligenceAlert, RecruitmentStrategy } from "./types";

// Dynamic descriptions and profiles based on XMind and ATH diagrams
export const alibabaFinanceEmployees: EmployeeProfile[] = [
  {
    id: "xuhong",
    name: "徐宏",
    englishName: "Toby Xu",
    title: "阿里巴巴集团 CFO",
    pLevel: "Partner / M10+",
    department: "集团财务部",
    parentDept: "阿里巴巴集团",
    head: "吴泳铭",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["财务领袖", "战投专家", "集团规划"],
    bio: "现任阿里巴巴集团首席财务官（CFO），全面负责集团财务工作。曾任普华永道合伙人，在财务审计、企业战投、合规重组方面拥有深厚积淀。",
    achievements: [
      "主导了阿里巴巴‘1+6+N’组织变革的财务拆分与资本路径规划",
      "优化集团云基础设施预算分配，平衡大模型资本支出（CapEx）与经营利润",
      "推动集团股份回购和常态化分红机制，维护二级市场市值稳定"
    ],
    marketValueRating: 5
  },
  {
    id: "zhengjunfang",
    name: "郑俊芳",
    englishName: "Shi Tai",
    title: "阿里云智能集团 CFO",
    pLevel: "Partner / P11",
    department: "阿里云中台及业务财务",
    parentDept: "阿里巴巴集团财务部",
    head: "徐宏",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["业务财务", "风险控制", "阿里云架构"],
    bio: "阿里云智能集团首席财务官，花名‘师太’。负责阿里云整体板块的财务体系、资产运营及数据智能审计。在技术重资产投资和高频云算力定价决策中扮演关键角色。",
    achievements: [
      "构建了阿里云公共云、混合云及海外区域的财务模型",
      "在通义大模型、Alibaba Token Hub (ATH) 创建期牵头制定了首期算力账单分摊机制",
      "指导公共云核心业务线在行业降价战中的毛利安全边界设定"
    ],
    marketValueRating: 5
  },
  {
    id: "siwei",
    name: "司为",
    englishName: "Chongwen",
    title: "阿里云公共云业务财务部 负责人",
    pLevel: "P10",
    department: "公共云业务财务部",
    parentDept: "阿里云中台及业务财务",
    head: "郑俊芳",
    status: PersonStatus.OBSERVING,
    isRedDot: false,
    tags: ["公共云", "MaaS商业化", "算力定价"],
    bio: "阿里云公共云财务掌舵人，花名‘崇文’。统筹CDN、弹性计算、大数据及MaaS大模型服务线的日常业务财务预算，精通算力租赁和多租户云财务核算体系。",
    achievements: [
      "设计了MaaS（模型即服务）大模型服务平台（千问、通义）的阶梯式计费核算模型",
      "主导阿里云智能公共云降价20%后的LTV-CAC重估模型，确保现金流良性",
      "针对ATH重组（3月-6月通义实验室升级、Token Foundry业务部整合）制定专项资金融通方案"
    ],
    marketValueRating: 4,
    mobilityReason: "阿里云组织架构精简阵痛，公共云财务向标准化转型，自主战略投资权限受到集权控制，正在观察头部AI独角兽或竞对（腾讯云/字节火山引擎）的资深财务合伙人或CFO岗。",
    potentialNextMove: "字节跳动火山引擎财务负责人 / Minimax CFO"
  },
  {
    id: "denghaohong",
    name: "邓昊鸿",
    englishName: "Hanju",
    title: "产研财务-通义实验室 负责人",
    pLevel: "P8",
    department: "通义实验室财务部",
    parentDept: "公共云业务财务部",
    head: "司为",
    status: PersonStatus.HIGH_RISK,
    isRedDot: true,
    tags: ["大模型算力", "科研财务", "Token核算"],
    bio: "负责通义实验室（Tongyi Lab）研发财务，花名‘函菊’。由于ATH（Alibaba Token Hub）将‘通义实验室’、‘通义大模型事业部’以及‘未来生活实验室（Happy Horse/Oyster）’整合为由CEO吴泳铭直接负责的‘Token Foundry 事业部’，邓昊鸿的团队正在经历深度的技术-财务预算重构。",
    achievements: [
      "精确管控基础模型研发（千亿级千问模型）的预训练算力折旧与千卡/万卡集群资源分配",
      "主导未来生活实验室（Happy Horse 视频生成模型、Happy Oyster 世界模型）并入Token Foundry后的资产清查与团队资本包合并",
      "创立了AI基础科研‘投入-转化-沉淀’的资本化ROI财务评估漏斗模型"
    ],
    marketValueRating: 5,
    mobilityReason: "通义大模型业务与未来生活实验室合并重组为Token Foundry，由集团CEO吴泳铭直接负责，内部项目重要级面临洗牌，中高层管理职责发生变动（面临双线汇报，团队压力过载）。外部AI独角兽（月之暗面、智谱AI、百川智能）正在积极猎取具备大算力集群预算管控经验的‘产研财务专家’。",
    potentialNextMove: "月之暗面 (Moonshot AI) 产研FP&A总监 / 阶跃星辰 财务VP"
  },
  {
    id: "zhuyi",
    name: "朱奕",
    title: "中台财务报告 负责人",
    pLevel: "P9",
    department: "中台财务报告部",
    parentDept: "阿里云中台及业务财务",
    head: "郑俊芳",
    status: PersonStatus.OBSERVING,
    isRedDot: true,
    tags: ["中台核算", "算力折旧", "合规披露"],
    bio: "阿里云中台财务报告负责人。精通超大规模GPU服务器资产折旧算法、存货跌价准备以及算力池共享基础架构的中后台核算方法。",
    achievements: [
      "在美股/港股双重主要上市框架下，完成了大模型研发资产‘资本化vs费用化’的审计认定",
      "优化万卡集群（H800/A100及自研倚天芯片）混合部署的折旧年限模型，合理平滑损益波动",
      "在近年公共云多次主动降价期间，实现了弹性算力余力转销与税收递延筹划的无缝对接"
    ],
    marketValueRating: 4.5,
    mobilityReason: "中台财务工作偏向流程化与合规审慎，面临阿里云向‘AI驱动公共云’转型中前台决策的脱节。作为P9专家在阿里内部晋升通道受阻，期望寻求大中型出海科技企业或智能制造标杆公司的CFO/准CFO机会。",
    potentialNextMove: "Deepseek (幻方量化) 首席运营财务官 / 估值10亿+出海大模型独角兽"
  },
  {
    id: "changbo",
    name: "常波",
    title: "达摩院财务 负责人",
    pLevel: "P8",
    department: "达摩院财务部",
    parentDept: "阿里巴巴集团财务部",
    head: "徐宏",
    status: PersonStatus.OBSERVING,
    isRedDot: true,
    tags: ["达摩院", "科研财务", "前沿投融资"],
    bio: "达摩院（Damo Academy）资深财务负责人。专注于量子计算、半导体（平头哥）、机器人等前沿实验室的预算调配与技术产出投资价值审计。",
    achievements: [
      "主导完成了达摩院部分实验室向高校/国家科研机构分拆、转赠过程中的无形资产评估",
      "参与平头哥半导体流片研发的超高资本开支核销，平衡高损耗与长周期产出机制",
      "建立前沿基础科学探索型项目预算‘弹性包与硬塞机制’，支持极客研发突围"
    ],
    marketValueRating: 4.5,
    mobilityReason: "随着达摩院部分通用AI、自动驾驶团队向协同单位和外部拆分（如自动驾驶业务并入菜鸟，部分AI大模型归入ATH），传统‘前沿实验室财务’的资本密集度被稀释，希望流向更活跃的硬科技（具身智能、商业航天）创投方向平台。",
    potentialNextMove: "逐际玩偶 (具身智能) 财务总监 / 蓝箭航天 战投总监"
  },
  {
    id: "guyu",
    name: "顾玥",
    title: "达摩院前沿技术财务 专家",
    pLevel: "P7/P8",
    department: "达摩院财务部",
    parentDept: "达摩院财务部",
    head: "常波",
    status: PersonStatus.HIGH_RISK,
    isRedDot: false,
    tags: ["前沿研究", "科研经费", "审计合规"],
    bio: "达摩院前沿科研财务骨干，主力负责高校联合研发基金、专项高精密设备（量子、超算）采购与折旧等专项审计，抗压抗造，专业基础极其扎实。",
    achievements: [
      "配合审计完成了近百项顶级产研合作经费的预算自查与精准核销",
      "开发了面向科研极客的高效自助报销与云端算力秒级计费对账系统",
      "对GPU算力虚拟化租用的多维分账、交叉结转有深入的一线处理经验"
    ],
    marketValueRating: 4,
    mobilityReason: "部门预算连年收窄，前沿科学投入向商业化变现承压，发展晋升遇到瓶颈，猎头推荐外部溢价较为丰富。",
    potentialNextMove: "百川智能 商业财务分析师 / 腾讯前沿实验室 研发FP&A"
  },
  {
    id: "dongyang",
    name: "董样",
    englishName: "Yangyang",
    title: "通义实验室财务 资深专员",
    pLevel: "P7",
    department: "通义实验室财务部",
    parentDept: "通义实验室财务部",
    head: "邓昊鸿",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["算法产研", "预算控制", "模型验证"],
    bio: "通义实验室基础模型（Qwen Core）财务BP，主攻大语言模型预训练的直接支出管理与千人团队的人力资本包预测分摊。年轻骨干，数据极其敏感。",
    achievements: [
      "实现了千问系列（7B/14B/72B/110B）单次微调及预训练算力开销的按周颗粒度穿透分析",
      "统筹通义实验室全员HC（Headcount）福利资本包及跨国家团队差旅薪酬预算预测流程"
    ],
    marketValueRating: 3.5
  },
  {
    id: "hanqingqing",
    name: "韩青青",
    englishName: "Yisheng",
    title: "通义实验室财务 资深专员",
    pLevel: "P7",
    department: "通义实验室财务部",
    parentDept: "通义实验室财务部",
    head: "邓昊鸿",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["API商业化", "MaaS计费", "外部计算"],
    bio: "通义实验室商业化财务专员，花名‘伊生’。核心配合阿里云公共云MaaS平台，计算第三方API调用分成、合作分销佣金及海外服务器节点结算。",
    achievements: [
      "维护外部百万开发者API调用高并发账目，日均对账流水超千万，零漏失",
      "核算千问开源模型在HuggingFace、ModelScope社区推广的隐性品牌建设账单ROI"
    ],
    marketValueRating: 3.5
  },
  {
    id: "shenyee",
    name: "沈逸",
    englishName: "Shimiao",
    title: "Token Foundry研发财务 资深专家",
    pLevel: "P7/P8",
    department: "通义实验室财务部",
    parentDept: "通义实验室财务部",
    head: "邓昊鸿",
    status: PersonStatus.OBSERVING,
    isRedDot: false,
    tags: ["Token Foundry", "多模态核算", "算力精细化"],
    bio: "花名‘施妙’。原通义大模型事业部多模态子团队财务，目前因6月合并调整（通义大模型+未来生活实验室），工作阵地并入Token Foundry。主攻Happy Horse（视频生成模型）、Happy Oyster（世界模型）大预算合并，对文生图、文生视频算力爆发阶段的动态资源调配有高超的测算直觉。",
    achievements: [
      "针对Happy Horse视频预训练极高耗能特征，主导完成了在乌兰察布和张家口区域的GPU低功耗绿色省电算力包采购预算规划",
      "并入Token Foundry业务部后，为吴泳铭（CEO直接管理）团队提供第一版集成多模态算力的全局大预算预测表"
    ],
    marketValueRating: 4.5,
    mobilityReason: "新成立的Token Foundry直接属于ATH下级部门并由集团CEO操盘，内部资源争夺和高管汇报路线瞬息万变，感到管理噪音变高，渴望去节奏更专注的AI垂直领头羊企业（如生数科技、Shengshu / 快手可灵财务组）。",
    potentialNextMove: "生数科技 (Shengshu GenAI) 产研总控制度合伙人 / 字节跳动剪映大模型财务"
  },
  {
    id: "panxiaochen",
    name: "潘晓晨",
    englishName: "Weian",
    title: "通义实验室研发支持财务 专员",
    pLevel: "P6/P7",
    department: "通义实验室财务部",
    parentDept: "通义实验室财务部",
    head: "邓昊鸿",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["项目财务", "资源追溯", "研发BP"],
    bio: "花名‘魏安’。负责通义实验室日常软硬件资产入账、高校外包顾问结算、云盘存储资源分红对账等支持型日常工作。工作细致，流程合规专家。",
    achievements: [
      "清理了通义实验室历史遗留的数十项不规范硬件服务器采购合同，阻断数十万坏账漏洞",
      "首创通义日常服务器利用率低于30%预警机制，与运维团队合作盘活算力资本沉淀"
    ],
    marketValueRating: 3.5
  },
  {
    id: "zhangjinjing",
    name: "张金晶",
    englishName: "Yilin",
    title: "Token Foundry多模态及世界模型财务 BP",
    pLevel: "P8",
    department: "通义实验室财务部",
    parentDept: "通义实验室财务部",
    head: "邓昊鸿",
    status: PersonStatus.HIGH_RISK,
    isRedDot: true,
    tags: ["世界模型", "视频大模型", "Token Foundry"],
    bio: "花名‘依琳’。重点支持最新调整后的Token Foundry中‘Happy Oyster（世界模型）’与‘千问（LLM）’中台预算，直接面对超级多模态集群与世界仿真物理引擎的高密度GPU投资。对GPU通信带宽、液冷集群及世界模型高拟真高拟度渲染的高开销特性精通。",
    achievements: [
      "为Happy Oyster世界模型研发项目设计独有的‘Token生成效率-单位GPU功耗-多模态融合系数’三位一体财务效能指标",
      "在今年6月，配合大老板（CEO直接过问）以极速完成了通义大模型+未来生活实验室两大物理资产池合并的账目切分，用时仅7天，零业务错漏",
      "主导与外部顶级科研所关于物理防真学算法多模态授权引进的全部商务财务谈判"
    ],
    marketValueRating: 5,
    mobilityReason: "部门调整后，个人工作压力和复杂度翻倍，高频处于多头汇报体系。外部资本极高的AI独角兽开出两倍薪资追猎具有‘世界模型/文生视频大型计算’顶级财务管控经验的人才（该人才在全国不超20人）。",
    potentialNextMove: "爱诗科技 (PixelDance) CFO / 爱奇艺+AI影视实验室财务总监"
  },
  {
    id: "fengtianle",
    name: "冯天乐",
    title: "集团财务 负责人",
    pLevel: "P10",
    department: "集团财务部",
    parentDept: "阿集团财务总部",
    head: "徐宏",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["集团账目", "职能财务", "大财务共享"],
    bio: "集团财务P10资深总盘手，花名‘天乐’。全面掌管集团合并报表总账、纳税申报、财务共享中心运行以及法务、安全、PR、GA等全部庞大职能线的财务规划（职能财务）。",
    achievements: [
      "成功领导了数百个分子公司股权、债权及内部往来对账账户的大集中大归集",
      "优化集团共享账务中心（SSC）效能，运用AI技术实现传统应付/应收账款审核效率提升400%",
      "建立全职能线预算弹性配给方案，根据集团各板块盈利反馈动态进行总成本限额控制"
    ],
    marketValueRating: 4.5
  },
  {
    id: "zhaodan",
    name: "赵丹",
    title: "财务共享中心 负责人",
    pLevel: "P9/P10",
    department: "财务共享中心部",
    parentDept: "集团财务部",
    head: "冯天乐",
    status: PersonStatus.STABLE,
    isRedDot: false,
    tags: ["财务共享", "SSC运营", "数字财务"],
    bio: "集团共享财务中心（SSC）负责人。带领数百人团队支持阿里巴巴集团全球实体的日常通用资金划转、纳税申报和单据自动化处理，是一位杰出的流程再造与数字化财务运营专家。",
    achievements: [
      "实现跨国（含东南亚、欧美）分支机构全面RPA（机器人流程自动化）核算覆盖",
      "推动集团全球收支资金往来日均数亿额度的无缝清白对账",
      "主导阿里智能发票、数字化财税系统平台研发并对集团内部实现全面Saas化部署"
    ],
    marketValueRating: 4
  }
];

// Marketflow analysis (where they came from and where they leave)
export const marketTalentFlowData: MarketFlowData[] = [
  {
    company: "字节跳动 - 火山引擎 / 抖音大模型财务",
    inflowCount: 8,
    outflowCount: 12,
    avgSalaryPremium: "+35% ~ +50%",
    primaryReasons: [
      "字节火山引擎及剪映算力急剧领跑，急需熟悉大算力折旧与阿里云算力定价体系的阿里财务专家",
      "由于ATH和Token Foundry组织变动，阿里中高层在多头汇报中寻求业务更为稳固大开支的字节产品组体系"
    ],
    hotPLevels: ["P8 (Deng Haohong - target)", "P7 (Shen Yee - target)"]
  },
  {
    company: "月之暗面 (Moonshot AI)",
    inflowCount: 3,
    outflowCount: 9,
    avgSalaryPremium: "+40% ~ +60% + 早期期权",
    primaryReasons: [
      "Kimi算力消耗暴增催生FP&A大算力专家极其急缺。月之暗面给出的现金+期权包对阿里P8极其诱人",
      "阿里大模型财务能无缝衔接多云部署（阿里云+外部云采购）的对账与冗余分析模式"
    ],
    hotPLevels: ["P8 (Deng Haohong - active target)", "P9 (Zhu Yi - highly suited)"]
  },
  {
    company: "腾讯 - 云业务与前沿实验室财务",
    inflowCount: 11,
    outflowCount: 7,
    avgSalaryPremium: "+20% ~ +30%",
    primaryReasons: [
      "腾讯混元大模型与腾讯云大算力池在业务上与阿里云正面竞争，常态化互挖财务BP了解对方底牌",
      "腾讯整体团队人文环境温和（WLB较佳），是阿里疲劳期财务骨干的理想去处"
    ],
    hotPLevels: ["P7 (Pan Xiaochen)", "P8 (Chang Bo)"]
  },
  {
    company: "生数科技 / 爱诗科技 (AI多模态独角兽)",
    inflowCount: 1,
    outflowCount: 5,
    avgSalaryPremium: "+50% ~ +80% + 合伙人期权",
    primaryReasons: [
      "文生视频（如Happy Horse, PixelDance）是大模型融大额资金的重灾区，单次流片与预训练开支极为庞大",
      "亟待有大型算力合并、视频生成模型（Happy Horse）财务BP背景的阿里高潜力干将提供专业合规与大模型研发ROI账盘"
    ],
    hotPLevels: ["P8 (Zhang Jinjing - high risk)", "P7 (Shen Yee)"]
  },
  {
    company: "华为 - 云财务与香农实验室财务",
    inflowCount: 9,
    outflowCount: 4,
    avgSalaryPremium: "+25% ~ +35%",
    primaryReasons: [
      "华为自研昇腾算力生态及盘古大模型部署，在政企云大项目财务上需要熟谙互联网混合资源核算的财务精算师"
    ],
    hotPLevels: ["P8 (Chang Bo)", "P10 (Si Wei - executive hunt)"]
  }
];

// Recruiter history candidate database
export const historicalCandidates: Candidate[] = [
  {
    id: "cand-001",
    name: "李静茹",
    currentCompany: "腾讯科技",
    currentTitle: "TEG前沿计算财务BP 组长",
    pLevelEquivalent: "阿里 P8+",
    matchScore: 94,
    yearsOfExp: 11,
    status: "ACTIVE",
    tags: ["大算力管理", "混合云测算", "前沿技术FP&A"],
    contactNum: "138-1029-XXXX",
    email: "jr.li@tencent-external.com",
    lastActive: "2天前",
    notes: "曾任职于华为，目前在腾讯负责混元大模型万卡集群的财务共享开销分配，对大算力账单的拆分细则烂熟于心。对阿里ATH Token Foundry 架构非常感兴趣，认为其CEO亲自挂帅有助于项目效率，愿意看P8研发财务总监机会。",
    education: "清华大学 财务管理学士 / 伦敦商学院 MBA"
  },
  {
    id: "cand-002",
    name: "陈旭东",
    currentCompany: "月之暗面 (Moonshot AI)",
    currentTitle: "FP&A 总监 / 早期财务合伙人",
    pLevelEquivalent: "阿里 P9",
    matchScore: 89,
    yearsOfExp: 14,
    status: "IDLE",
    tags: ["独角兽资本筹划", "算力租赁商判", "期权拆分"],
    contactNum: "186-9082-XXXX",
    email: "xudong_chen@moonshot-external.com",
    lastActive: "1周前",
    notes: "主导过Kimi在多云租用上的超级算力框架采购和数十亿元融资的入账合规。由于大算力模型折旧承压，在探寻是否能够回到头部平台（如阿里云智能集团P9中台报告负责人/战略预算总盘），但期望薪资现金占比较高。",
    education: "北京大学 光华管理学院硕士"
  },
  {
    id: "cand-003",
    name: "周若馨",
    currentCompany: "美团",
    currentTitle: "基础研发平台中台财务 专家",
    pLevelEquivalent: "阿里 P7",
    matchScore: 85,
    yearsOfExp: 7,
    status: "OFFER_STAGE",
    tags: ["中台弹性资源", "降本增效", "数据报表自动建模"],
    contactNum: "159-0112-XXXX",
    email: "ruoxin.zhou@meituan-external.com",
    lastActive: "1天前",
    notes: "美团智能推荐算法研发线的资深财务，对服务器弹性缩容、离在线混部财务折旧归集非常熟悉。近期面过阿里阿里云智能公共云财务组，已出Offer（P7），因阿里ATH 6月大合并、管理班子微调，正在犹豫是否接Offer，HR核心挽留激活中。",
    education: "复旦大学 会计学硕士"
  },
  {
    id: "cand-004",
    name: "王浩波",
    currentCompany: "Minimax",
    currentTitle: "多模态大算力财务 负责人",
    pLevelEquivalent: "阿里 P8",
    matchScore: 91,
    yearsOfExp: 9,
    status: "CONTACTED",
    tags: ["多模态成本", "文生视频ROI", "GPU租赁精算"],
    contactNum: "135-1889-XXXX",
    email: "hb_wang@minimax-external.com",
    lastActive: "3天前",
    notes: "极少数完整算过文生视频多模态、大语言模型混合高并发API调用商业账单的人才。在Minimax内部由于新高管加入，原有职权范围稀释，处于可深度游说阶段。适配阿里的最新Token Foundry 研发财务P8职位。",
    education: "上海交通大学 金融学学士"
  },
  {
    id: "cand-005",
    name: "陆俊宏",
    currentCompany: "百度",
    currentTitle: "智能云群财务部 FP&A高级经理",
    pLevelEquivalent: "阿里 P8/P8+",
    matchScore: 88,
    yearsOfExp: 10,
    status: "ACTIVE",
    tags: ["大项目财务", "政企私有云", "IDC基建资本折旧"],
    contactNum: "189-9801-XXXX",
    email: "lh_j@baidu-external.com",
    lastActive: "刚刚",
    notes: "百度智能云大项目交付财务大牛，对于超大型智算中心基建（土地、土建、万卡算力、液冷服务器）有精湛的全生命周期折旧及ROI分析。对阿里云公共云团队降价战略感兴趣，正在积极联络。",
    education: "南京大学 会计学学士"
  }
];

// Special alarms generated by organizational changes in pictures
export const intelligenceAlerts: IntelligenceAlert[] = [
  {
    id: "alert-001",
    type: "RESTRUCTURING",
    title: "阿里 ATH 重大资产与预算整合：未来生活实验室并入 Token Foundry",
    date: "2026-06-01",
    severity: "HIGH",
    source: "Alibaba ATH 架构变革备忘录（6月最新）",
    content: "通义大模型事业部（负责人周靖人）与主攻文生视频的未来生活实验室（Happy Horse / Happy Oyster）合并整合为‘Token Foundry 事业部’，由集团CEO吴泳铭直接负责。原本分属不同预算中心的算力折旧、研发资本包正在发生剧烈的物理合并，涉及超大规模多模态GPU集群与世界仿真物理引擎的高密度GPU投资划转。",
    implicatedDepts: ["通义实验室财务部", "公共云业务财务部", "未来生活实验室财务组"],
    actionRecommendation: "1. 此时阿里内部多头汇报混乱、项目优先级调整（Happy Horse等算力大户与通用千问算力资源掐架），相关研发财务（如沈逸、张金晶）处于极度疲劳与焦虑期，应立即启动‘一号猎头挖角行动’。\n2. Token Foundry作为CEO直接挂帅的红利部门，对外部高水准科研财务人才需求极度重构，是推荐腾讯、月之暗面高精尖财务入局的绝佳契机。"
  },
  {
    id: "alert-002",
    type: "RISK_ALERT",
    title: "骨干预警：阿里云智能集团中台财务报告、达摩院两名红点专家高度活跃",
    date: "2026-06-09",
    severity: "MEDIUM",
    source: "市场人才流向雷达探测 + 脉脉匿名活跃指数",
    content: "根据社群热度、简历刷新及猎头互动雷达，达摩院财务负责人‘常波（P8）’以及中台财务报告负责人‘朱奕（P9）’活跃度上调至临界点。朱奕主导的万卡服务器资产折旧认定，可能在阿里云近期主动大降价以及由于集团1+6+N深层变革的资本调整中压力暴增，出现组织倦怠。",
    implicatedDepts: ["达摩院财务部", "阿里云中台财务报告部"],
    actionRecommendation: "对朱奕（P9）和常波（P8）采取‘离职风险干预/外部高溢价独角兽引荐方案’。特别是朱奕的万卡折旧算法是整个国内云核算标杆，若是流失去Deepseek或出海大模型独角兽，对阿里中台是极大损失；对于外部招聘者是千载难逢的顶梁柱猎取。"
  },
  {
    id: "alert-003",
    type: "TALENT_OUTFLOW",
    title: "通义实验室财务主管‘邓昊鸿(P8)’面临双线管理瓶颈，情绪评分下滑",
    date: "2026-06-10",
    severity: "HIGH",
    source: "历史候选人反馈与HR一线摸底",
    content: "作为产研财务-通义实验室负责人的邓昊鸿（Hanju），面临其上级阿里云公共云财务负责人司为（Chongwen）关于商业化MaaS降本的强力督导，同时需要在Token Foundry架构下迎合CEO吴泳铭的科研重组，两维交叠造成极其繁琐的基础模型ROI测算负荷。邓昊鸿的直属下属沈逸已因多头汇报表达离职倾向。",
    implicatedDepts: ["通义实验室财务部"],
    actionRecommendation: "立刻向邓昊鸿（Hanju）推介月之暗面或Minimax大算力FP&A合伙人机会。该类独角兽在架构上较为精简扁平，急需阿里算过千卡、万卡折旧的一号位操盘手，能够直接配发期权合伙人份额。"
  }
];

// Special hiring recruitment strategies formulated
export const recruitmentStrategies: RecruitmentStrategy[] = [
  {
    id: "strat-001",
    targetRole: "Token Foundry 大算力与多模态产研财务专家 (P8+)",
    urgency: "CRITICAL",
    currentGap: "阿里Token Foundry在合并未来生活实验室（Happy Horse视频/Oyster世界模型）后，缺乏能穿透文生视频‘高功耗、低产出周期’ROI模型的算力精算专家。下层财务人员（沈逸、张金晶）工作负荷极度过载，濒临流失，导致该骨干层出现管理空块。",
    keyTargetPool: [
      "月之暗面 (Moonshot) FP&A组",
      "字节跳动剪映大模型/火山引擎财务分析组",
      "腾讯TEG前沿计算财务专家群"
    ],
    offeringSlogan: "直接挂帅CEO特区，掌控代表人类未来的物理世界引擎算力金匙！",
    actionSteps: [
      "定向寻猎字节跳动/腾讯有视频处理算力精算经验的P8候选人（如腾讯李静茹、Minimax王浩波）",
      "在阿里内部为Token Foundry开辟独享专属编制，向集团CFO徐宏和CEO吴泳铭申请算力专项薪酬津贴包（Special Package）",
      "对拟退出的骨干（沈逸、张金晶）启动HR关怀，安排司为（Chongwen）进行组织阵痛期心理辅导并明确长期期权绑定路线。"
    ]
  },
  {
    id: "strat-002",
    targetRole: "达摩院前沿硬科技及量子财务一号位 (P8)",
    urgency: "MEDIUM",
    currentGap: "常波（P8）高概率可能因科研团队变迁流失，需要具有扎实半导体（流片折旧）或量子物理研究项目资金融通、高校科研产学研合作经费审计通案经验的管理人才备用。",
    keyTargetPool: [
      "华中科大/清华微电子国家实验室财务主审",
      "华为香农实验室/2012实验室财务BP",
      "商汤科技前沿研究院财务总监"
    ],
    offeringSlogan: "助力前沿基础科技跨越死亡之谷，构建全周期的硬科技数字财政！",
    actionSteps: [
      "盘点百度芯片团队、华为2012实验室的财务分析师",
      "引入清华、交大财务背景具有深厚理工底蕴的交叉学科背景候选人",
      "设计柔性后备梯队，提拔年轻骨干（如顾玥）作为常波一旦流失的瞬间承载者（B角计划）。"
    ]
  }
];
