/* بيانات تصميمية مؤقتة — تُستبدل لاحقًا بمصدر حقيقي عبر js/services/repository.js */
window.OFOQ = window.OFOQ || {};
OFOQ.mock = {
  isMock: true,
  identity: {
    nameAr: "أُفُق", nameEn: "OFOQ",
    subtitle: "المستودع الرقمي التعليمي",
    school: "الثانوية السابعة بالدوادمي",
    tagline: "حيث تبدأ المعرفة وتتسع الإمكانات"
  },
  user: { name: "مستخدمة تجريبية", role: "معلمة" },
  nav: [
    { id: "home", label: "الرئيسية", icon: "home", route: "/" },
    { id: "sections", label: "الأقسام التعليمية", icon: "layers", route: "/sections" },
    { id: "classes", label: "الفصول الدراسية", icon: "users", route: "/classes", phase: 3 },
    { id: "add", label: "إضافة مورد", icon: "plus", route: "/add", phase: 5 },
    { id: "search", label: "البحث", icon: "search", route: "/search", phase: 2 },
    { id: "favorites", label: "المفضلة", icon: "star", route: "/favorites", phase: 2 },
    { id: "reports", label: "التقارير والإحصائيات", icon: "chart", route: "/reports", phase: 4 },
    { id: "admin", label: "إدارة المستودع", icon: "shield", route: "/admin", phase: 4 }
  ],
  notifications: []
};
