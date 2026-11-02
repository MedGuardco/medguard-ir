export type Specialty = {
  id: string;
  name: string;
  description: string;
};

export const specialties: Specialty[] = [
  { id: "general", name: "پزشک عمومی", description: "مراقبت‌های اولیه و عمومی" },
  { id: "dentistry", name: "دندانپزشکی", description: "سلامت دهان و دندان" },
  { id: "orthopedics", name: "ارتوپدی", description: "استخوان، مفاصل و ستون فقرات" },
  { id: "cardiology", name: "قلب و عروق", description: "سلامت قلب و عروق" },
  { id: "pediatrics", name: "کودکان", description: "سلامت نوزادان و کودکان" },
  { id: "psychiatry", name: "روانپزشکی", description: "سلامت روان و اعصاب" },
  { id: "ophthalmology", name: "چشم‌پزشکی", description: "سلامت و بینایی چشم" },
  { id: "dermatology", name: "پوست و مو", description: "پوست، مو و زیبایی" },
  { id: "neurology", name: "مغز و اعصاب", description: "مغز، اعصاب و سردرد" },
  { id: "gynecology", name: "زنان و زایمان", description: "سلامت زنان و بارداری" },
  { id: "urology", name: "اورولوژی", description: "سلامت دستگاه ادراری" },
  { id: "gastroenterology", name: "گوارش", description: "معده و دستگاه گوارش" },
  { id: "ent", name: "گوش، حلق و بینی", description: "گوش، حلق و بینی" },
  { id: "endocrinology", name: "غدد", description: "غدد و اختلالات هورمونی" },
  { id: "nutrition", name: "تغذیه", description: "تغذیه و رژیم درمانی" },
  { id: "pulmonology", name: "ریه", description: "سلامت ریه و تنفس" },
  { id: "oncology", name: "انکولوژی", description: "تشخیص و درمان سرطان" },
  { id: "rheumatology", name: "روماتولوژی", description: "بیماری‌های مفاصل و ایمنی" },
  { id: "nephrology", name: "کلیه", description: "سلامت کلیه و فشار خون" },
  { id: "physiotherapy", name: "فیزیوتراپی", description: "توان‌بخشی و حرکت درمانی" },
  { id: "radiology", name: "رادیولوژی", description: "تصویربرداری پزشکی" },
  { id: "infectious", name: "بیماری‌های عفونی", description: "تشخیص و درمان عفونت‌ها" },
  { id: "allergy", name: "آلرژی و ایمونولوژی", description: "آلرژی و سیستم ایمنی" },
  { id: "anesthesiology", name: "بیهوشی", description: "بیهوشی و کنترل درد" },
];

export type Doctor = {
  id: string;
  userId?: string;
  name: string;
  specialtyId: string;
  specialtyName?: string;
  city: string;
  rating: number;
  reviewCount: number;
  experience: number;
  fee: number;
  availableToday: boolean;
  initials: string;
  about: string;
  avatarUrl?: string;
};

export const doctors: Doctor[] = [
  {
    id: "nima-ahmadi",
    name: "دکتر نیما احمدی",
    specialtyId: "cardiology",
    city: "تهران",
    rating: 4.9,
    reviewCount: 128,
    experience: 14,
    fee: 350000,
    availableToday: true,
    initials: "ن‌ا",
    about: "متخصص قلب و عروق با تمرکز بر پیشگیری، تشخیص و درمان بیماری‌های قلبی. ارائه مشاوره با رویکردی دقیق و همراه با بیمار.",
  },
  {
    id: "sara-karimi",
    name: "دکتر سارا کریمی",
    specialtyId: "dermatology",
    city: "تهران",
    rating: 4.8,
    reviewCount: 96,
    experience: 11,
    fee: 300000,
    availableToday: true,
    initials: "س‌ک",
    about: "متخصص پوست و مو؛ مشاوره در زمینه سلامت پوست، ریزش مو و مراقبت‌های پوستی.",
  },
  {
    id: "ali-mohammadi",
    name: "دکتر علی محمدی",
    specialtyId: "orthopedics",
    city: "اصفهان",
    rating: 4.7,
    reviewCount: 83,
    experience: 16,
    fee: 400000,
    availableToday: false,
    initials: "ع‌م",
    about: "جراح و متخصص ارتوپدی، فعال در زمینه درمان مشکلات مفاصل، آسیب‌های ورزشی و ستون فقرات.",
  },
  {
    id: "maryam-hosseini",
    name: "دکتر مریم حسینی",
    specialtyId: "pediatrics",
    city: "شیراز",
    rating: 4.9,
    reviewCount: 142,
    experience: 12,
    fee: 280000,
    availableToday: true,
    initials: "م‌ح",
    about: "متخصص کودکان و نوزادان با تجربه در پایش رشد و سلامت کودک.",
  },
  {
    id: "reza-jafari",
    name: "دکتر رضا جعفری",
    specialtyId: "dentistry",
    city: "تهران",
    rating: 4.6,
    reviewCount: 74,
    experience: 9,
    fee: 320000,
    availableToday: true,
    initials: "ر‌ج",
    about: "دندانپزشک با رویکرد پیشگیری و درمان‌های ترمیمی و زیبایی.",
  },
  {
    id: "mina-farahani",
    name: "دکتر مینا فراهانی",
    specialtyId: "psychiatry",
    city: "مشهد",
    rating: 4.8,
    reviewCount: 117,
    experience: 13,
    fee: 380000,
    availableToday: false,
    initials: "م‌ف",
    about: "روانپزشک؛ ارائه مشاوره و درمان با تأکید بر شنیدن و همراهی در مسیر بهبود.",
  },
  {
    id: "omid-moradi",
    name: "دکتر امید مرادی",
    specialtyId: "general",
    city: "تهران",
    rating: 4.7,
    reviewCount: 68,
    experience: 8,
    fee: 220000,
    availableToday: true,
    initials: "ا‌م",
    about: "پزشک عمومی، همراه شما برای مراقبت‌های اولیه و بررسی سلامت عمومی.",
  },
  {
    id: "nazanin-sadeghi",
    name: "دکتر نازنین صادقی",
    specialtyId: "ophthalmology",
    city: "تبریز",
    rating: 4.9,
    reviewCount: 91,
    experience: 10,
    fee: 340000,
    availableToday: true,
    initials: "ن‌ص",
    about: "متخصص چشم‌پزشکی با تجربه در ارزیابی بینایی و سلامت چشم.",
  },
  {
    id: "kamran-rahimi",
    name: "دکتر کامران رحیمی",
    specialtyId: "neurology",
    city: "کرج",
    rating: 4.6,
    reviewCount: 59,
    experience: 15,
    fee: 390000,
    availableToday: false,
    initials: "ک‌ر",
    about: "متخصص مغز و اعصاب؛ بررسی سردرد، اختلالات عصبی و بیماری‌های مغز.",
  },
  {
    id: "leila-ebrahimi",
    name: "دکتر لیلا ابراهیمی",
    specialtyId: "gynecology",
    city: "تهران",
    rating: 4.8,
    reviewCount: 105,
    experience: 12,
    fee: 360000,
    availableToday: true,
    initials: "ل‌ا",
    about: "متخصص زنان و زایمان؛ همراهی در مراقبت‌های سلامت زنان و دوران بارداری.",
  },
];

export function getSpecialtyName(specialtyId: string) {
  return specialties.find((specialty) => specialty.id === specialtyId)?.name
    ?? "پزشک";
}

export function formatToman(amount: number) {
  return `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;
}
