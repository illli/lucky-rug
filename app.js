const stepTitles = [
  "选择想提升的运势",
  "选择摆放空间",
  "选择视觉气质",
  "选择房间色调",
  "选择预算尺寸",
  "补充个人状态"
];

const goalMap = {
  wealth: {
    title: "聚财守门型",
    element: "金土",
    color: ["#7a4b24", "#b88a35"],
    motif: "聚合圆阵、铜钱感边框、稳重地脉",
    profile: "你当前更适合把好运入口做稳，先聚气再生财。图案需要有中心感和边界感，让空间看起来更有秩序。",
    strategy: "主色用暖金、沉棕或墨绿，图案以圆形聚合和层叠边框为主，避免过度跳跃的碎花。",
    product: "招财聚气地毯",
    pattern: "pattern-wealth"
  },
  career: {
    title: "事业生发型",
    element: "木水",
    color: ["#245944", "#234c68"],
    motif: "上升山形、水波底纹、向上构图",
    profile: "你的关键词是生长、贵人和稳定推进。适合用纵向或上升纹理，让空间暗示持续向上。",
    strategy: "主色用墨绿、深蓝，辅以细金线。适合书房、办公室和工作室，重点是增强专注和行动感。",
    product: "贵人事业地毯",
    pattern: "pattern-career"
  },
  love: {
    title: "桃花柔光型",
    element: "火木",
    color: ["#9f3528", "#d88d80"],
    motif: "花瓣圆心、柔弧纹、双向呼应",
    profile: "你需要的是亲和力和松弛感，而不是强烈压迫感。图案要柔和、有呼应，适合提升人缘和情绪流动。",
    strategy: "使用低饱和粉、胭脂红或暖米色，放在卧室、客厅边区更自然，避免过黑过重。",
    product: "桃花人缘地毯",
    pattern: "pattern-love"
  },
  sleep: {
    title: "安睡疗愈型",
    element: "水土",
    color: ["#3d6f7b", "#d7c2a3"],
    motif: "水波、月相、低对比织纹",
    profile: "你的空间更需要降噪和被包裹的感觉。图案不宜太密，颜色不宜太刺激。",
    strategy: "用雾蓝、米灰、浅茶色做低对比纹理，适合卧室床边或休息区，强调安定和恢复。",
    product: "安睡疗愈地毯",
    pattern: "pattern-sleep"
  },
  home: {
    title: "镇宅守护型",
    element: "土金",
    color: ["#5d4031", "#9f3528"],
    motif: "中宫守护、八方边界、厚重回纹",
    profile: "你的结果偏向稳定家宅和守住边界。适合结构清楚、中心稳固的图案。",
    strategy: "用深棕、赭红、金色边框提升空间定力，适合玄关和客厅，不建议过度轻飘。",
    product: "镇宅守护地毯",
    pattern: "pattern-home"
  },
  balance: {
    title: "五行调和型",
    element: "五行",
    color: ["#4b6f5b", "#b88a35"],
    motif: "环形平衡、五色点缀、对称构图",
    profile: "你不需要单点猛冲，更适合建立长期稳定的好运提醒。图案应兼顾平衡、柔和和耐看。",
    strategy: "使用自然色为底，少量金、绿、蓝、红做点缀，适合多数家庭空间长期铺设。",
    product: "五行平衡地毯",
    pattern: "pattern-balance"
  }
};

const roomMap = {
  entry: { label: "玄关", advice: "铺在入户第一视线处，图案中心朝向室内，形成迎气入宅的视觉动线。", boost: 6 },
  living: { label: "客厅", advice: "放在茶几或会客核心区，让图案成为家庭气场的稳定中心。", boost: 5 },
  bedroom: { label: "卧室", advice: "放在床侧或床尾，颜色降低对比，避免影响休息节奏。", boost: 4 },
  study: { label: "书房", advice: "放在书桌下方或座椅活动区，用上升纹理强化专注与推进。", boost: 7 },
  office: { label: "办公室", advice: "放在办公桌前方或会谈区，保持边界清晰，强化专业感。", boost: 7 },
  studio: { label: "工作室", advice: "放在创作区中心，允许更强的纹理节奏，给灵感一个锚点。", boost: 5 }
};

const styleMap = {
  minimal: { label: "低调极简", finish: "低对比细纹", boost: 4 },
  oriental: { label: "东方雅致", finish: "云纹与回纹边框", boost: 7 },
  luxury: { label: "轻奢高级", finish: "细金线和深色底", boost: 6 },
  cute: { label: "柔和可爱", finish: "圆润花瓣和浅色底", boost: 3 },
  mystic: { label: "神秘仪式感", finish: "中宫圆阵和暗纹", boost: 7 },
  bold: { label: "强能量显眼", finish: "大面积主纹和高对比", boost: 5 }
};

const toneMap = {
  light: "浅色空间适合用深一档主色压住中心。",
  wood: "木色空间适合加入金线或水波，让材质层次更丰富。",
  gray: "灰黑空间适合用暖金或赭红补足温度。",
  warm: "暖色空间需要降低红橙比例，避免能量过满。",
  colorful: "彩色空间更适合单一主色，让视觉不乱。",
  unknown: "未确定空间建议先选耐看的自然色，后续再换正式配色。"
};

const products = [
  { tier: "本命推荐", price: "¥699 起", note: "最贴合本次测算结果，适合直接作为主推商品。" },
  { tier: "稳妥推荐", price: "¥499 起", note: "更百搭，适合犹豫用户和第一次购买用户。" },
  { tier: "进阶定制", price: "¥1299 起", note: "保留图案方向，由设计师深化成专属定制款。" }
];

let currentStep = 0;

const form = document.querySelector("#fortuneForm");
const steps = [...document.querySelectorAll(".step")];
const stepLabel = document.querySelector("#stepLabel");
const stepTitle = document.querySelector("#stepTitle");
const progressFill = document.querySelector("#progressFill");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const resultPanel = document.querySelector("#resultPanel");
const resultTitle = document.querySelector("#resultTitle");
const scoreValue = document.querySelector("#scoreValue");
const profileText = document.querySelector("#profileText");
const strategyText = document.querySelector("#strategyText");
const placementText = document.querySelector("#placementText");
const patternGrid = document.querySelector("#patternGrid");
const productGrid = document.querySelector("#productGrid");
const restartButton = document.querySelector("#restartButton");

function getValue(name) {
  const field = form.elements[name];
  return field instanceof RadioNodeList ? field.value : field.value;
}

function setStep(nextStep) {
  currentStep = Math.max(0, Math.min(nextStep, steps.length - 1));
  steps.forEach((step, index) => {
    step.classList.toggle("is-active", index === currentStep);
  });
  stepLabel.textContent = `${currentStep + 1} / ${steps.length}`;
  stepTitle.textContent = stepTitles[currentStep];
  progressFill.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
  prevButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === steps.length - 1 ? "生成结果" : "下一步";
}

function birthdayBoost(value) {
  if (!value) return 0;
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return 0;
  return (date.getMonth() + date.getDate()) % 8;
}

function buildResult() {
  const goal = goalMap[getValue("goal")];
  const room = roomMap[getValue("room")];
  const style = styleMap[getValue("style")];
  const baseTone = getValue("baseTone");
  const budget = getValue("budget");
  const size = getValue("size");
  const mood = getValue("mood");
  const score = 76 + room.boost + style.boost + birthdayBoost(getValue("birthday"));
  const scoreClamped = Math.min(score, 96);
  const moodText = {
    steady: "稳住节奏",
    breakthrough: "打开突破口",
    soft: "增加滋养感",
    protect: "建立安全边界"
  }[mood];
  const budgetText = {
    starter: "入门款",
    standard: "标准款",
    custom: "定制款"
  }[budget];
  const sizeText = {
    small: "小尺寸",
    medium: "中尺寸",
    large: "大尺寸"
  }[size];

  resultTitle.textContent = goal.title;
  scoreValue.textContent = scoreClamped;
  profileText.textContent = `${goal.profile} 本次偏向「${moodText}」，适合用 ${goal.element} 属性建立视觉锚点。`;
  strategyText.textContent = `${goal.strategy} 你的审美倾向是「${style.label}」，建议采用${style.finish}。${toneMap[baseTone]}`;
  placementText.textContent = `${room.advice} 推荐先做 ${budgetText} / ${sizeText} 方案，降低首单决策压力。`;

  renderPatterns(goal, room, style);
  renderProducts(goal, room, budgetText);
}

function renderPatterns(goal, room, style) {
  const variants = [
    {
      name: "本命主纹",
      className: goal.pattern,
      colors: goal.color,
      desc: `围绕「${goal.motif}」生成，适合放在${room.label}作为主视觉。`
    },
    {
      name: "稳妥家居纹",
      className: "pattern-balance",
      colors: [goal.color[0], "#d8c3a0"],
      desc: `降低对比度，保留${style.finish}，适合更百搭的现货款。`
    },
    {
      name: "进阶定制纹",
      className: goal.pattern === "pattern-home" ? "pattern-wealth" : "pattern-home",
      colors: [goal.color[1], "#4b3128"],
      desc: "强化边框和中心感，适合设计师继续深化成专属定制图稿。"
    }
  ];

  patternGrid.innerHTML = variants.map((variant) => `
    <article class="pattern-card">
      <div class="rug-preview ${variant.className}" style="--rug-base: ${variant.colors[0]}; --rug-accent: ${variant.colors[1]}"></div>
      <div class="pattern-body">
        <h4>${variant.name}</h4>
        <p>${variant.desc}</p>
        <div class="tag-row">
          <span>${goal.element}</span>
          <span>${room.label}</span>
          <span>${style.label}</span>
        </div>
      </div>
    </article>
  `).join("");
}

function renderProducts(goal, room, budgetText) {
  productGrid.innerHTML = products.map((product, index) => `
    <article class="product-card">
      <strong>${product.tier}</strong>
      <h4>${index === 0 ? goal.product : index === 1 ? "日常百搭开运地毯" : "专属图案定制地毯"}</h4>
      <p>${product.note} 建议用于${room.label}，当前预算倾向为${budgetText}。</p>
      <div class="tag-row">
        <span>${product.price}</span>
        <span>${goal.element}</span>
      </div>
    </article>
  `).join("");
}

prevButton.addEventListener("click", () => setStep(currentStep - 1));

nextButton.addEventListener("click", () => {
  if (currentStep < steps.length - 1) {
    setStep(currentStep + 1);
    return;
  }
  buildResult();
  resultPanel.classList.add("is-visible");
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

restartButton.addEventListener("click", () => {
  resultPanel.classList.remove("is-visible");
  setStep(0);
  document.querySelector(".quiz-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

form.addEventListener("change", () => {
  if (resultPanel.classList.contains("is-visible")) {
    buildResult();
  }
});

setStep(0);
