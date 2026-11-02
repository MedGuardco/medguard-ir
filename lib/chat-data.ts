export type ChatMessage = {
  id: string;
  text: string;
  time: string;
  sentByMe: boolean;
  attachment?: string;
  voiceUrl?: string;
  voiceDuration?: number;
};

export type ChatPreview = {
  preview: string;
  time: string;
  unread: number;
  caseTitle: string;
  caseNumber: string;
  status: "در حال پیگیری" | "نیازمند پاسخ" | "تکمیل‌شده";
  documents: { name: string; type: "PDF" | "تصویر"; date: string }[];
};

export const chatPreviews: Record<string, ChatPreview> = {
  "nima-ahmadi": {
    preview: "برای بررسی بهتر، نتیجه آزمایش را هم ارسال کنید.",
    time: "۱۰:۴۲",
    unread: 2,
    caseTitle: "پیگیری سلامت قلب",
    caseNumber: "MG-۱۴۰۵-۰۲۱",
    status: "نیازمند پاسخ",
    documents: [
      { name: "آزمایش خون.pdf", type: "PDF", date: "امروز" },
      { name: "نوار قلب.jpg", type: "تصویر", date: "۲ آبان" },
    ],
  },
  "sara-karimi": {
    preview: "ممنون از راهنمایی شما دکتر.",
    time: "دیروز",
    unread: 0,
    caseTitle: "بررسی سلامت پوست",
    caseNumber: "MG-۱۴۰۵-۰۱۸",
    status: "در حال پیگیری",
    documents: [
      { name: "نسخه پوستی.pdf", type: "PDF", date: "۱ آبان" },
    ],
  },
  "ali-mohammadi": {
    preview: "لطفاً هنگام مراجعه، تصویر رادیولوژی را همراه داشته باشید.",
    time: "دیروز",
    unread: 1,
    caseTitle: "درد مفصل زانو",
    caseNumber: "MG-۱۴۰۵-۰۱۷",
    status: "نیازمند پاسخ",
    documents: [
      { name: "تصویر رادیولوژی.jpg", type: "تصویر", date: "۱ آبان" },
      { name: "گزارش تصویربرداری.pdf", type: "PDF", date: "۳۰ مهر" },
    ],
  },
  "maryam-hosseini": {
    preview: "تب کودک از دیشب قطع شده است.",
    time: "شنبه",
    unread: 0,
    caseTitle: "پیگیری سلامت کودک",
    caseNumber: "MG-۱۴۰۵-۰۱۴",
    status: "در حال پیگیری",
    documents: [{ name: "برگه آزمایش.pdf", type: "PDF", date: "۲۹ مهر" }],
  },
  "reza-jafari": {
    preview: "سلام، برای مشاوره دندان‌پزشکی وقت می‌خواستم.",
    time: "شنبه",
    unread: 0,
    caseTitle: "مشاوره دندان‌پزشکی",
    caseNumber: "MG-۱۴۰۵-۰۱۳",
    status: "تکمیل‌شده",
    documents: [],
  },
  "mina-farahani": {
    preview: "در صورت تمایل، می‌توانیم جلسه بعد را هماهنگ کنیم.",
    time: "پنجشنبه",
    unread: 0,
    caseTitle: "پیگیری سلامت روان",
    caseNumber: "MG-۱۴۰۵-۰۱۱",
    status: "در حال پیگیری",
    documents: [{ name: "برنامه مراقبتی.pdf", type: "PDF", date: "۲۷ مهر" }],
  },
  "omid-moradi": {
    preview: "ممنون، نکاتی که گفتید را رعایت می‌کنم.",
    time: "چهارشنبه",
    unread: 0,
    caseTitle: "مشاوره سلامت عمومی",
    caseNumber: "MG-۱۴۰۵-۰۰۹",
    status: "تکمیل‌شده",
    documents: [],
  },
  "nazanin-sadeghi": {
    preview: "برای معاینه چشم چه زمانی مراجعه کنم؟",
    time: "سه‌شنبه",
    unread: 0,
    caseTitle: "بررسی بینایی",
    caseNumber: "MG-۱۴۰۵-۰۰۸",
    status: "در حال پیگیری",
    documents: [{ name: "نسخه عینک.pdf", type: "PDF", date: "۲۵ مهر" }],
  },
  "kamran-rahimi": {
    preview: "شرح حال شما دریافت شد.",
    time: "دوشنبه",
    unread: 0,
    caseTitle: "پیگیری سردرد",
    caseNumber: "MG-۱۴۰۵-۰۰۶",
    status: "در حال پیگیری",
    documents: [{ name: "گزارش آزمایش.pdf", type: "PDF", date: "۲۳ مهر" }],
  },
  "leila-ebrahimi": {
    preview: "سلام، پاسخ آزمایش را در پرونده‌ام ثبت کردم.",
    time: "یکشنبه",
    unread: 0,
    caseTitle: "پیگیری سلامت زنان",
    caseNumber: "MG-۱۴۰۵-۰۰۴",
    status: "در حال پیگیری",
    documents: [{ name: "نتیجه آزمایش.pdf", type: "PDF", date: "۲۱ مهر" }],
  },
};

export function getInitialMessages(doctorName: string): ChatMessage[] {
  return [
    {
      id: "welcome",
      text: `سلام، وقت بخیر. من ${doctorName} هستم. چطور می‌توانم راهنمایی‌تان کنم؟`,
      time: "۱۰:۳۸",
      sentByMe: false,
    },
    {
      id: "question",
      text: "سلام دکتر، چند روزی است که یک سوال درباره وضعیت سلامتی‌ام دارم.",
      time: "۱۰:۴۰",
      sentByMe: true,
    },
    {
      id: "reply",
      text: "سلام، خوش آمدید. لطفاً علائم و مدت زمانی که با آن درگیر هستید را توضیح دهید. در صورت نیاز می‌توانید مدرک پزشکی هم پیوست کنید.",
      time: "۱۰:۴۲",
      sentByMe: false,
    },
  ];
}
