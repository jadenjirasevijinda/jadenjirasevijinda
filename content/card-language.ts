export const languageOptions = [
  { code: "en", label: "EN" },
  { code: "th", label: "ไทย" },
  { code: "zh", label: "中文" },
] as const;

export type CardLanguage = (typeof languageOptions)[number]["code"];

export const cardCopy = {
  en: {
    role: "GEA President · Pillars of Tech Vice President · Livermore High School '27",
    save: "Save Contact",
    saveSubtitle: "Download my contact card.",
    saveOpened: "Open the card to add me.",
    portfolio: "Portfolio",
    portfolioSubtitle: "Here’s what I’ve worked on!",
    email: "Email",
    line: "Add Friend on LINE",
    lineSubtitle: "Say hi or send me a message.",
    wechat: "WeChat",
    copied: "WeChat ID copied — paste it in WeChat search",
    copyFailed: "Copy manually using the WeChat ID shown on the button.",
  },
  th: {
    role: "ประธาน GEA · รองประธาน Pillars of Tech · Livermore High School รุ่นปี 2027",
    save: "บันทึกผู้ติดต่อ",
    saveSubtitle: "ดาวน์โหลดบัตรข้อมูลติดต่อของฉัน",
    saveOpened: "เปิดบัตรเพื่อเพิ่มฉันในรายชื่อผู้ติดต่อ",
    portfolio: "ผลงาน",
    portfolioSubtitle: "ดูผลงานของฉัน",
    email: "อีเมล",
    line: "เพิ่มเพื่อนใน LINE",
    lineSubtitle: "ทักทายหรือส่งข้อความหาฉันได้เลย",
    wechat: "WeChat",
    copied: "คัดลอกไอดี WeChat แล้ว",
    copyFailed: "โปรดคัดลอกไอดี WeChat ที่แสดงบนปุ่มด้วยตนเอง",
  },
  zh: {
    role: "GEA 主席 · Pillars of Tech 副主席 · Livermore 高中 2027 届",
    save: "保存联系人",
    saveSubtitle: "下载我的联系人名片",
    saveOpened: "打开名片即可添加我",
    portfolio: "作品集",
    portfolioSubtitle: "看看我的作品",
    email: "电子邮件",
    line: "添加 LINE 好友",
    lineSubtitle: "打个招呼或给我发消息",
    wechat: "微信",
    copied: "微信号已复制",
    copyFailed: "请手动复制按钮上显示的微信号",
  },
} satisfies Record<CardLanguage, Record<string, string>>;

export const actionOrder = {
  en: ["save", "portfolio", "linkedIn", "email", "instagram", "line", "wechat"],
  th: ["save", "line", "portfolio", "linkedIn", "email", "instagram", "wechat"],
  zh: ["wechat", "line", "save", "portfolio", "linkedIn", "email", "instagram"],
} as const;
