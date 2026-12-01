/* بيانات تجريبية مترابطة — مثال تصميمي فقط. المواد والفصول والحسابات قابلة للتغيير من هذا الملف أو من الخدمة لاحقًا */
OFOQ.mock.nav = [
  { id: "home", label: "الرئيسية", icon: "home", route: "/" },
  { id: "sections", label: "الأقسام التعليمية", icon: "layers", route: "/sections" },
  { id: "classes", label: "الفصول الدراسية", icon: "users", route: "/classes" },
  { id: "favorites", label: "المفضلة", icon: "star", route: "/favorites" },
  { id: "review", label: "مراجعة المحتوى", icon: "shield", route: "/review" }
];
OFOQ.mock.roles = {
  student: { label: "طالبة", nav: ["home", "sections", "classes", "favorites"] },
  teacher: { label: "معلمة", nav: ["home", "sections", "classes", "favorites"] },
  admin: { label: "إدارية", nav: ["home", "sections", "classes", "review"] },
  vp: { label: "الوكيلة", nav: ["home", "sections", "classes", "review"] },
  principal: { label: "المديرة", nav: ["home", "sections", "classes", "review"] },
  super: { label: "مسؤولة النظام", nav: ["home", "sections", "classes", "favorites", "review"] }
};
OFOQ.mock.subjects = [
  { id: "math", name: "الرياضيات", icon: "chart" }, { id: "phys", name: "الفيزياء", icon: "box" },
  { id: "arab", name: "اللغة العربية", icon: "book" }, { id: "eng", name: "اللغة الإنجليزية", icon: "library" },
  { id: "cs", name: "المهارات الرقمية", icon: "cpu" }
];
OFOQ.mock.classes = [
  { id: "c1", name: "أول ثانوي – ٤", code: "8269", grade: "أول ثانوي", students: 28, admin: "a1", subjects: ["math", "phys", "arab", "eng", "cs"] },
  { id: "c2", name: "ثاني ثانوي – ٢", code: "7314", grade: "ثاني ثانوي", students: 26, admin: "a2", subjects: ["math", "arab", "eng", "cs"] }
];
OFOQ.mock.users = [
  { id: "s1", name: "طالبة تجريبية", role: "student", classes: ["c1"] },
  { id: "t1", name: "معلمة تجريبية", role: "teacher", classes: ["c1", "c2"] },
  { id: "a1", name: "إدارية تجريبية (الفصل ٤)", role: "admin", classes: ["c1"] },
  { id: "a2", name: "إدارية تجريبية أخرى", role: "admin", classes: ["c2"] },
  { id: "vp1", name: "نائبة مديرة تجريبية", role: "vp", classes: ["c1", "c2"] },
  { id: "p1", name: "مديرة تجريبية", role: "principal", classes: ["c1", "c2"] },
  { id: "sa1", name: "مسؤولة النظام (تجريبي)", role: "super", classes: ["c1", "c2"] }
];
OFOQ.mock.favorites = { s1: ["r1"] };
OFOQ.mock.resources = [
  { id: "r1", title: "مثال: درس تفاعلي في المعادلات", section: "interactive-lessons", subject: "math", type: "عرض تفاعلي", owner: "معلمة تجريبية", date: "2026-11-24", classId: "c1", status: "published" },
  { id: "r2", title: "مثال: اختبار قصير في الحركة", section: "assessment", subject: "phys", type: "اختبار", owner: "معلمة تجريبية", date: "2026-11-20", classId: "c1", status: "published" },
  { id: "r3", title: "مثال: ملخص بصري للنحو", section: "infographics", subject: "arab", type: "إنفوجرافيك", owner: "معلمة تجريبية", date: "2026-11-18", classId: "c1", status: "published" },
  { id: "r4", title: "مثال: محاكاة الدوائر الكهربائية", section: "simulation", subject: "phys", type: "محاكاة", owner: "معلمة تجريبية", date: "2026-11-15", classId: "c1", status: "published" },
  { id: "r5", title: "مثال: دليل حماية الحساب", section: "digital-security", subject: "cs", type: "دليل", owner: "معلمة تجريبية", date: "2026-11-10", classId: "c2", status: "published" },
  { id: "r6", title: "مثال: مفردات الوحدة الثالثة", section: "library", subject: "eng", type: "ملف PDF", owner: "معلمة تجريبية", date: "2026-11-08", classId: "c2", status: "published" },
  { id: "r7", title: "مثال: مشروع تقنية مبتكرة", section: "student-work", subject: "cs", type: "مشروع", owner: "طالبة تجريبية", date: "2026-11-27", classId: "c1", status: "pending" },
  { id: "r8", title: "مثال: عرض أخلاقيات الذكاء الاصطناعي", section: "ai", subject: "cs", type: "عرض تفاعلي", owner: "معلمة تجريبية", date: "2026-11-28", classId: "c2", status: "pending" }
];
