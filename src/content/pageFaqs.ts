// Short FAQ sections for the services, team and privacy pages. Each Q&A is
// shown on the page and repeated in that page's FAQPage JSON-LD. Every answer
// restates facts already on the site (services, tiers, team bios, privacy
// policy, llms.txt). Nothing new is claimed here.

export type PageFaq = { q: string; qZh: string; a: string; aZh: string };

export const servicesFaqs: PageFaq[] = [
  {
    q: "Which San Diego neighborhoods does QY Property focus on?",
    qZh: "QY Property 主要鎖定聖地牙哥哪些地區？",
    a: "We focus on premium San Diego neighborhoods and areas near universities. These include La Jolla, Del Mar, Pacific Beach, University City and Carmel Valley.",
    aZh: "我們主要鎖定聖地牙哥的優質地段與大學周邊地區，包括 La Jolla、Del Mar、Pacific Beach、University City 與 Carmel Valley。",
  },
  {
    q: "Can QY Property manage my property after I buy it?",
    qZh: "買房之後，QY Property 可以協助管理房子嗎？",
    a: "Yes. Property management covers tenant placement, rent collection, maintenance and reporting. It is built for owners who live outside the U.S.",
    aZh: "可以。物業管理包括招租、收租、維修與定期報告，專為不住在美國的屋主設計。",
  },
  {
    q: "What is the difference between the three investment tiers?",
    qZh: "三種服務方案有什麼不同？",
    a: "First-Time Investor covers property sourcing, a basic tax introduction and standard management. High-Net-Worth adds off-market deals, full legacy planning and renovation strategy. Institutional covers multi-unit sourcing, advanced commercial work and corporate structures.",
    aZh: "首次投資者方案包括房源搜尋、稅務基礎說明與標準物業管理。高資產人士方案提供非公開物件、完整傳承規劃與翻修增值策略。機構投資者方案則包括多戶型物件搜尋、進階商業配置與企業持有架構。",
  },
  {
    q: "Can QY Property help me set up an LLC or trust to hold the property?",
    qZh: "QY Property 可以協助設立 LLC 或信託來持有房產嗎？",
    a: "Yes. Our legal and tax advisory covers U.S. entity setup (LLC or trust), FIRPTA compliance, cross-border tax structuring and estate planning for Taiwanese investors.",
    aZh: "可以。我們的法律與稅務顧問服務包括美國持有實體設立（LLC 或信託）、FIRPTA 合規、跨國稅務架構與遺產規劃，專為台灣投資者設計。",
  },
];

export const teamFaqs: PageFaq[] = [
  {
    q: "Who is on the QY Property team?",
    qZh: "QY Property 的團隊有哪些成員？",
    a: "Four professionals. Yufan Chen leads investment strategy. Queenie Wu covers compliance and tax as a cross-border legal advisor. Daniel Lu CPA handles financial planning. Jean Riley is our local real estate consultant in San Diego.",
    aZh: "團隊共有四位專家。Yufan Chen 負責資產配置與投資策略；Queenie Wu 是跨國法律顧問，負責合規與稅務；Daniel Lu 是註冊會計師，負責財務規劃；Jean Riley 是聖地牙哥當地的資深經紀人。",
  },
  {
    q: "Is Jean Riley a licensed real estate agent?",
    qZh: "Jean Riley 有房地產經紀執照嗎？",
    a: "Yes. Jean Riley holds California real estate salesperson license #02004228. The responsible broker is Jeanify, Inc. (DRE #02414799), at 9888 Carroll Centre Rd, Ste 200, San Diego, CA 92126. You can check the license on the California Department of Real Estate public license lookup.",
    aZh: "有。Jean Riley 持有加州房地產經紀人執照，執照號碼 #02004228，所屬經紀公司為 Jeanify, Inc.（DRE #02414799），地址 9888 Carroll Centre Rd, Ste 200, San Diego, CA 92126。您可以在加州房地產局（DRE）的公開執照查詢系統核對。",
  },
  {
    q: "What languages does the team work in?",
    qZh: "團隊使用哪些語言服務？",
    a: "English and Mandarin Chinese. The team works across Taiwan and San Diego, and our services are offered in English and Traditional Chinese.",
    aZh: "中文與英文。團隊橫跨台灣與聖地牙哥，以英文與繁體中文提供服務。",
  },
  {
    q: "How do I start working with the team?",
    qZh: "如何開始與團隊合作？",
    a: "Book a free consultation online or email yufan@qyproperty.com. There is no commitment. The first step is a consultation to understand your needs. Next comes a custom plan, then acquisition and ongoing property management.",
    aZh: "您可以線上預約免費諮詢，或寄信到 yufan@qyproperty.com，無需任何承諾。第一步是初步諮詢與需求評估，接著量身打造投資方案，再進行購置過戶與後續的物業管理。",
  },
];

export const privacyFaqs: PageFaq[] = [
  {
    q: "Does QY sell my personal information?",
    qZh: "QY 會出售我的個人資料嗎？",
    a: "No. We share it only with service providers that help us operate, licensed professional partners when you request a service, and authorities when the law requires it.",
    aZh: "不會。我們只會與協助營運的服務供應商、您要求服務時所需的持照專業合作夥伴，以及依法要求的主管機關分享。",
  },
  {
    q: "What do you collect when I book a consultation?",
    qZh: "預約諮詢時，你們會蒐集哪些資料？",
    a: "Your name, email, phone number and any message you send, for example through our Calendly booking link. We also keep the investment goals and budget details you choose to share.",
    aZh: "您的姓名、電子郵件、電話號碼與您寄送的訊息，例如透過我們的 Calendly 預約連結提供的資料。我們也會保存您主動分享的投資目標與預算等資訊。",
  },
  {
    q: "How can I access or delete my personal information?",
    qZh: "如何查閱或刪除我的個人資料？",
    a: "Email yufan@qyproperty.com. Depending on where you live, you may have the right to access, correct, delete or restrict the use of your information, including under California (CCPA/CPRA) and EEA/UK (GDPR) rules.",
    aZh: "請寄信到 yufan@qyproperty.com。依您所在地區不同，您可能有權存取、更正、刪除或限制使用您的資料，包括美國加州（CCPA/CPRA）與歐洲經濟區／英國（GDPR）的規定。",
  },
  {
    q: "Is the data I enter in QY landlord apps kept private?",
    qZh: "我在 QY 房東 App 輸入的資料會保密嗎？",
    a: "Yes. We treat it as confidential, use it only to provide and improve the app, and do not sell it. An app may also have its own privacy terms shown at sign-up.",
    aZh: "會。我們將這些資料視為機密，僅用於提供及改善 App，且不會出售。各 App 也可能在註冊時另有專屬的隱私條款。",
  },
];
