// Machine-drafted marketing copy for review (Simplified Chinese — zh, htmlLang "zh-Hans"). Privacy Policy and Terms bodies are not in this file.
// Source: Riov-Web d702917c306fac2b6330dc009835f34da3d36750 (main, after Greek PR #27), novanutri-nextjs/content/site/en.ts.
// Copy to content/site/zh.ts (locale code "zh", htmlLang "zh-Hans", Open Graph "zh_CN"). Faithful translation of the EU/US site; same legal meaning as English.
// Han glyphs need the CJK font stack from the wave3 scripts PR (Geist and Noto Sans have no Han glyphs).
import type { SiteMessages } from "./en";

const availabilityNote =
  "Riov 目前不在俄罗斯、中国或印度提供服务。你选择的语言只改变网站的显示方式。适用的条款是欧洲或美国的条款，取决于你实际居住的地方，而不是你选择的语言。";

const messages = {
  availabilityNote,
  meta: {
    title: "Riov | 规划更聪明，吃得更好，花得更少。",
    description:
      "Riov 根据你的饮食方式和热量目标，为你制定一周至一个月的地中海饮食计划。费用为根据欧洲和美国超市货架价格得出的估算值，可能会变动，也可能与店内价格不同。",
  },
  nav: {
    logoAlt: "Riov 标志",
    primary: "主导航",
    getApp: "获取应用",
    features: "功能",
    about: "关于我们",
    collaborations: "合作",
    investors: "投资者",
    contact: "联系我们",
    forBrands: "品牌合作",
    skip: "跳到主要内容",
    darkMode: "深色模式",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    searchLanguages: "搜索语言",
    noLanguages: "没有匹配的语言",
  },
  hero: {
    badge: "现已登陆 iOS 和 Android",
    line1: "规划更聪明。",
    line2: "吃得更好。",
    line3: "花得更少。",
    body: "Riov 为你制定一周至一个月的地中海饮食计划，记录你吃了什么，并生成购物清单。费用为根据欧洲和美国超市货架价格得出的估算值，可能会变动，也可能与店内价格不同。",
    googlePlayAlt: "下载应用，请到 Google Play",
    appStoreAlt: "在 App Store 下载",
    appLanguagesNote:
      "该应用目前提供英语、西班牙语、加泰罗尼亚语、法语、意大利语、罗马尼亚语和丹麦语版本，尚未提供中文版本。",
    qrAlt: "扫码下载 Riov",
    scan: "扫码下载",
    mockupAlt: "Riov 应用界面",
    shotIntake: "今日摄入",
    shotRecipes: "带价格的食谱",
    shotPlan: "每周计划",
    shotsLabel: "Riov 应用截图",
    prevShot: "上一张",
    nextShot: "下一张",
    shots: {
      home: "今日摄入",
      planner: "每周计划",
      basket: "购物清单",
      search: "搜索食谱",
      recipes: "带价格的食谱",
      recipe: "食谱详情",
      generate: "生成计划",
      menu: "本周菜单",
    },
  },
  features: {
    headlineLead: "你需要的一切，尽在",
    headlineEmphasis: "一个应用。",
    intro:
      "Riov 用一个由 AI 驱动的一体化生态系统，取代你的笔记应用、卡路里计算器和预算追踪工具。",
    cook: {
      category: "烹饪与分享",
      scannerTitle: "AI 食物扫描",
      scannerBody:
        "不知道做什么？扫描厨房里的食材，我们就会用你现有的食材生成一道合适的菜。",
      pdfTitle: "将计划和清单导出为 PDF",
      pdfBody:
        "把每周饮食计划或购物清单变成一份整洁的 PDF，直接从手机分享；也可以把清单复制为文本，粘贴到 WhatsApp 或 Messenger。",
    },
    organize: {
      category: "智能整理",
      plannerTitle: "饮食计划与虚拟冰箱",
      plannerBody:
        "几秒钟就能规划好一整周。随时掌握虚拟冰箱里有什么，大幅减少食物浪费。",
      shoppingTitle: "智能购物清单",
      shoppingBody:
        "你的饮食计划会自动生成一份井井有条的购物清单，并按超市货架分类，帮你节省时间。食谱和清单的费用为根据欧洲和美国超市货架价格得出的估算值，可能会变动，也可能与店内价格不同。",
    },
    health: {
      category: "健康、预算与安全",
      mediterraneanTitle: "地中海饮食计划与营养",
      mediterraneanBody:
        "根据食物类别指南（蔬菜、豆类、鱼类和瘦肉蛋白）生成一周或最长 31 天的地中海饮食计划，同时追踪每日宏量营养素。自定义计划可以按照你的饮食类型和每日热量目标来制定。",
      allergyTitle: "饮食与过敏原筛选",
      allergyBody:
        "安心浏览食谱。设置严格的食物过敏项（如麸质或乳制品），或列出不喜欢的食材，Riov 会自动筛选你的餐食。过敏原信息可能不完整，如有过敏，请务必查看食品标签。",
    },
  },
  about: {
    imageAlt: "一家人一起享用健康的餐食",
    mission: "我们的使命",
    headlineLead: "从",
    headlineHighlight: "刷屏",
    headlineTail: "到上桌。",
    paragraph1:
      "我们相信，为家人做饭不应该像第二份工作。食品价格上涨、规划餐食的压力，以及扔掉被遗忘的食物时的愧疚感，让晚餐变得不必要地复杂。",
    paragraph2:
      "Riov 正是为改变这一点而打造的。我们将 AI 食谱扫描与实用的家庭工具（如虚拟冰箱和预算追踪）结合起来，帮助你充分利用已有的食材，探索新的菜系，让下厨重新变得快乐。",
    quote:
      "我做了 10 年专业厨师和厨房经理，发现家庭缺少我们在餐饮行业使用的工具：严格的食材成本控制、过敏原合规管理和零浪费的物流。我打造 Riov，就是为了把这种专业效率带进你家的厨房。",
    attribution: "Cristian Dorultan，创始人兼首席工程师",
    statLanguages: "语言",
    statLive: "Live",
    statBudget: "预算追踪",
    statMinimal: "极少",
    statWaste: "食物浪费",
  },
  investors: {
    kicker: "与我们合作",
    headlineLead: "投资者与",
    headlineHighlight: "合作",
    intro:
      "Riov 是一款已全面开发完成、由 AI 驱动的智能饮食规划工具，旨在无缝连接烹饪灵感与厨房实践。我们正在寻找能帮助我们扩大规模的战略合作伙伴。",
    tractionTitle: "当前进展与 MVP",
    tractionBody:
      "与许多仍在寻求咨询的早期初创公司不同，Riov 的 MVP 已经全部编码完成并投入运行。",
    traction1:
      "基于可扩展架构构建：前端使用 React Native，后端使用 Firebase/Google Cloud Functions。",
    traction2: "集成先进的 AI API（OpenAI），动态计算宏量营养素。",
    traction3:
      "由一位拥有超过 10 年专业厨师经验的创始人独立完成架构、设计和编程。",
    fundingTitle: "融资目标",
    fundingBody:
      "我们正在制定融资策略，以支持下一阶段的发展。获得足够规模的活跃用户并扩展高度依赖 API 的基础设施，需要战略资本。",
    fundingDetails: "如需了解融资金额和完整详情，{link}。",
    fundingLink: "请索取我们的融资演示文稿",
    allocationTitle: "资金将如何分配：",
    allocation1: "高效扩展服务器和 API 基础设施。",
    allocation2:
      "执行我们近期的市场进入（GTM）策略，重点面向节俭生活、备餐（meal prep）和地中海健康饮食社群。",
    allocation3:
      "招聘关键人才，包括营养师、健康顾问等领域专家，以及一名合规官，以确保符合监管要求。",
    cta: "索取融资演示文稿",
  },
  collaborations: {
    metaTitle: "合作 | Riov",
    metaDescription:
      "在 Riov 的饮食计划和购物清单中推广你的产品。品牌按每件商品每次展示支付固定的 €0.01，另加适用的增值税。链接点击不收费。",
    kicker: "品牌合作",
    headlineLead: "让你的产品",
    headlineHighlight: "进入计划。",
    pitch:
      "品牌可以推广与 Riov 食材关联的产品。例如，生成的饮食计划中会出现一个本地香肠品牌，而不是笼统的“香肠”。赞助食材会出现在用户的购物清单中，并附有产品链接。每件赞助商品都会明确标注为“广告”。品牌按每件商品每次展示支付固定的 €0.01，另加适用的增值税；链接点击不计数，也不收费。请通过联系表单与我们联系。",
    cta: "成为合作伙伴",
  },
  contact: {
    title: "联系我们",
    intro:
      "对应用有疑问、需要支持，或想与我们合作？给我们留言，我们的团队会尽快回复你。",
    receivedTitle: "消息已收到！",
    receivedBody: "感谢你的来信，我们会尽快回复。",
    sendAnother: "再发一条消息",
    name: "姓名",
    namePlaceholder: "王小明",
    email: "电子邮箱",
    emailPlaceholder: "xiaoming.wang@example.com",
    message: "留言",
    messagePlaceholder: "我们能为你做些什么？",
    sending: "正在发送...",
    submit: "发送消息",
    privacyNote: "我们仅使用你的信息来回复你。详情请参阅{link}。",
    privacyLink: "隐私政策",
    captchaConsent:
      "我同意加载 Google reCAPTCHA。它可能会在此设备上存储或读取信息，以便检查此表单是否为垃圾信息。",
    captchaLoading: "reCAPTCHA 仍在加载，请稍后再试。",
    securityCheckLoading: "正在加载安全检查…",
    securityCheckFailed: "安全检查未能加载。请关闭本站的广告或脚本拦截，或重新加载页面后再试。",
    errorRecaptcha: "安全检查未通过。请重新加载页面后再试。",
    errorRejected: "这个请求被拒绝了。请重新加载页面后再试。",
    errorRateLimit: "你发送的消息过多。请稍后再试。",
    errorName: "请检查姓名后再试。",
    errorEmail: "请检查电子邮箱后再试。",
    errorMessage: "请检查留言后再试。",
    errorInvalid: "部分内容无效。请检查表单后再试。",
    errorUnavailable: "联系表单暂时无法使用。请稍后再试。",
    errorOffline: "你似乎处于离线状态。请检查网络连接后再试。",
    error: "出了点问题，请重试。",
  },
  footer: {
    communityTitle: "加入社区",
    communityBody:
      "关注我们，获取省钱食谱小窍门、应用更新和开发幕后花絮。",
    rights: "保留所有权利。",
    terms: "条款和条件（英文）",
    privacy: "隐私政策（英文）",
    consumerHealth: "消费者健康数据隐私政策（英文）",
    license: "许可",
  },
  license: {
    metaTitle: "软件许可 | Riov",
    metaDescription: "Riov 软件的专有闭源许可。",
    title: "软件许可",
    copyright: "Copyright © 2026 Riov。保留所有权利。",
    kicker: "专有闭源许可",
    ownershipLabel: "1. 所有权：",
    ownershipBody:
      "本软件的全部源代码、文档、UI/UX 设计、算法及相关文件均为 Riov 的专有财产。",
    restrictionsLabel: "2. 限制：",
    restrictionA:
      "你不得复制、翻印、分发、发布、展示、表演、修改此类内容，不得创作衍生作品、传输或以任何方式利用此类内容；也不得通过任何网络（包括局域网）分发此内容的任何部分，不得出售或许诺出售此内容，或使用此类内容构建任何形式的数据库。",
    restrictionB:
      "你不得对本软件进行反向工程、反编译或反汇编，但法律强制性规定允许的除外。",
    restrictionC:
      "未经所有者明确书面许可，你不得将源代码或软件用于任何商业目的。",
    warrantyLabel: "3. 不提供担保：",
    warrantyBody:
      "本软件由版权持有人和贡献者“按原样”提供，不作任何明示或默示的担保，包括但不限于对适销性和特定用途适用性的默示担保。",
    liability:
      "在任何情况下，版权持有人或贡献者均不对任何直接、间接、附带、特殊、惩戒性或后果性损害承担责任。法律强制规定的责任不受影响。",
    closing:
      "严禁未经授权使用本代码，此类行为构成对著作权法的违反。",
  },
  faq: {
    kicker: "问题",
    titleLead: "常见",
    titleEmphasis: "问题",
    intro:
      "关于 Riov 能做什么的简明解答，供用户和搜索助手参考。",
    items: [
      {
        q: "Riov 是什么？",
        a: "Riov 是一款适用于 iPhone 和 Android 的饮食规划应用。它可以制定地中海饮食计划，根据超市数据为食谱估价，记录你吃了什么，并把计划变成购物清单。",
      },
      {
        q: "Riov 适合用来制定省钱的地中海饮食计划吗？",
        a: "Riov 根据食物类别指南制定地中海饮食计划，包含更多蔬菜、豆类、鱼类和瘦肉蛋白。每个食谱都会显示估算费用，购物清单会将这些费用加总。费用为根据欧洲和美国超市货架价格得出的估算值，可能会变动，也可能与店内价格不同。",
      },
      {
        q: "应用能制定兼顾预算的每周减重饮食计划吗？",
        a: "Riov 可以为一周或最长 31 天内的任意日期制定计划。你可以选择饮食类型（地中海、标准、鱼素、素食或纯素），在自定义计划中还可以设置每日热量目标。你可以看到食谱和购物清单的超市估算费用。Riov 是一款规划工具，不是医疗减重项目。",
      },
      {
        q: "Riov 会生成购物清单吗？",
        a: "会。“购物篮”是根据你计划中的餐食生成的购物清单。你可以把计划或清单导出为 PDF，或将清单复制为文本。",
      },
      {
        q: "Riov 提供哪些国家的价格？",
        a: "费用为根据欧洲和美国超市货架价格得出的估算值，可能会变动，也可能与店内价格不同。Riov 拥有欧盟 27 个国家和英国的自有商店价格：奥地利、比利时、保加利亚、克罗地亚、塞浦路斯、捷克、丹麦、爱沙尼亚、芬兰、法国、德国、希腊、匈牙利、爱尔兰、意大利、拉脱维亚、立陶宛、卢森堡、马耳他、荷兰、波兰、葡萄牙、罗马尼亚、斯洛伐克、斯洛文尼亚、西班牙、瑞典和英国。美国也包括在内，涵盖全部 50 个州。如果某件商品没有当地超市价格，Riov 会显示一个基于西班牙价格的估算值，并加以标注。",
      },
      {
        q: "Riov 能规划一整个月的餐食吗？",
        a: "能。你可以选择开始和结束日期。计划最短一天，最长 31 天，所以一周或大约一个月都可以。你可以同时保留当前计划和下一个计划。",
      },
      {
        q: "Riov 会记录我吃了什么吗？",
        a: "会。主屏幕会显示今天摄入的热量和宏量营养素与目标的对比。你可以通过手动输入或拍照来记录一餐。保存饮食日记条目需要你的同意，因为这属于健康数据。",
      },
      {
        q: "我可以扫描食物照片吗？",
        a: "可以。AI 食物扫描会拍摄一份餐食或食材的照片，识别出其中的内容并估算营养成分。你可以把结果保存到日记中。扫描结果是估算值，请在依赖它们之前进行核对。",
      },
      {
        q: "Riov 能处理过敏问题吗？",
        a: "你可以保存过敏项和不喜欢的食材。经你同意后，Riov 会将它们从食谱和饮食计划中筛除。过敏原信息可能不完整，如有过敏，请务必查看食品标签。",
      },
      {
        q: "Riov 支持哪些语言和单位？",
        a: `本网站提供中文、英语、西班牙语、加泰罗尼亚语、法语、意大利语、罗马尼亚语、丹麦语、德语、葡萄牙语、荷兰语、波兰语、瑞典语、捷克语、希腊语、匈牙利语、保加利亚语、斯洛伐克语、芬兰语、克罗地亚语、斯洛文尼亚语、爱沙尼亚语、拉脱维亚语、立陶宛语、马耳他语、西班牙语（美国）、挪威语（书面挪威语）、冰岛语、土耳其语、阿尔巴尼亚语、塞尔维亚语、波斯尼亚语、马其顿语、乌克兰语、印地语、俄语和阿拉伯语版本。该应用提供英语、西班牙语、加泰罗尼亚语、法语、意大利语、罗马尼亚语和丹麦语版本，尚未提供德语、葡萄牙语、荷兰语、波兰语、瑞典语、捷克语、希腊语、匈牙利语、保加利亚语、斯洛伐克语、芬兰语、克罗地亚语、斯洛文尼亚语、爱沙尼亚语、拉脱维亚语、立陶宛语、马耳他语、西班牙语（美国）、挪威语（书面挪威语）、冰岛语、土耳其语、阿尔巴尼亚语、塞尔维亚语、波斯尼亚语、马其顿语、乌克兰语、印地语、俄语、阿拉伯语或中文版本。在应用中，你可以在公制单位和美制单位之间切换。 ${availabilityNote}`,
      },
      {
        q: "使用 Riov 需要多少钱？",
        a: "该应用目前免费，暂未提供付费功能。在饮食计划中投放产品的品牌，每次该商品出现时支付固定的 €0.01，另加适用的增值税。产品链接的点击不收费。",
      },
    ],
  },
} satisfies SiteMessages;

export default messages;
