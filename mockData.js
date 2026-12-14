export const initialGarages = [
  {
    id: 1,
    name: "جراج وسط البلد الرئيسي",
    location: "شارع التحرير - وسط البلد",
    total: 120,
    available: 34,
    price: 15,
    todayRevenue: 4850,
    gateStatus: "متصل (Online)"
  },
  {
    id: 2,
    name: "جراج مول النيل التجاري",
    location: "كورنيش النيل",
    total: 200,
    available: 85,
    price: 20,
    todayRevenue: 8200,
    gateStatus: "متصل (Online)"
  },
  {
    id: 3,
    name: "جراج محطة القطار",
    location: "ميدان المحطة",
    total: 80,
    available: 5,
    price: 10,
    todayRevenue: 2940,
    gateStatus: "متصل (Online)"
  }
];

export const initialSubscriptions = [
  {
    id: "SUB-101",
    customerName: "أحمد محمود علي",
    plateNumber: "س ج ب 4521",
    phone: "01012345678",
    plan: "الباقة الذهبية (24/7)",
    garageName: "جراج وسط البلد الرئيسي",
    status: "مفعّل"
  },
  {
    id: "SUB-102",
    customerName: "شركة النور للتجارة",
    plateNumber: "أ ن م 8890 (5 سيارات)",
    phone: "01198765432",
    plan: "باقة الشركات",
    garageName: "جراج مول النيل التجاري",
    status: "قيد المراجعة"
  }
];

export const recentGateLogs = [
  { id: 1, plate: "ق و د 7412", garage: "جراج وسط البلد الرئيسي", action: "دخول", time: "منذ دقيقتين", source: "Desktop ANPR" },
  { id: 2, plate: "م ص ر 1920", garage: "جراج مول النيل التجاري", action: "خروج (40 ج.م)", time: "منذ 7 دقائق", source: "Mobile QR" },
  { id: 3, plate: "ب هـ ك 3310", garage: "جراج محطة القطار", action: "دخول", time: "منذ 15 دقيقة", source: "Desktop ANPR" },
  { id: 4, plate: "ع ف ل 6054", garage: "جراج وسط البلد الرئيسي", action: "خروج (30 ج.م)", time: "منذ 24 دقيقة", source: "Mobile QR" }
];
