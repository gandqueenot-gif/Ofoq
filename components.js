/* مكونات عرض قابلة لإعادة الاستخدام: تستقبل بيانات وتُرجع HTML */
OFOQ.ui = (function () {
  const ic = OFOQ.icons;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => Number(n).toLocaleString("ar-SA");
  const logoMark = (cls) => `<svg class="${cls || ""}" viewBox="0 0 120 100" fill="none" aria-hidden="true"><path d="M14 58C22 26 52 10 88 12" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M60 52C48 40 30 42 14 52c18-4 32 0 46 14 14-14 28-18 46-14-16-10-34-12-46 0Z" fill="#63B6E8"/><path d="M60 48 50 30l10 6 10-6Z" fill="#D7ECFB"/><path d="M60 70c-14-12-30-14-46-8 16-2 30 2 46 14 16-12 30-16 46-14-16-6-32-4-46 8Z" fill="currentColor"/><path d="M98 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#D9A867"/></svg>`;

  return {
    esc, num, logoMark,
    navItem: (n, active) => `<a class="nav-item${active ? " is-active" : ""}" href="#${n.route}" data-nav="${n.id}"${active ? ' aria-current="page"' : ""}>${ic(n.icon, 20)}<span>${esc(n.label)}</span></a>`,
    statCard: (s) => `<div class="stat"><span class="stat-ic">${ic(s.icon, 22)}</span><div><strong>${num(s.value)}</strong><span>${esc(s.label)}</span></div></div>`,
    sectionCard: (s) => `<a class="card sec" href="#/sections/${esc(s.id)}"><span class="sec-ic">${ic(s.icon, 26)}</span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><span class="sec-foot"><span>${num(s.count)} مورد</span><span class="go">${ic("arrow", 18)}</span></span></a>`,
    pending: (title, phase) => `<section class="pending"><span class="sec-ic">${ic("clock", 28)}</span><h1>${esc(title)}</h1><p>هذه الصفحة ضمن المرحلة ${num(phase)} من التنفيذ، وستُعرض للمراجعة عند الوصول إليها.</p><a class="btn" href="#/">${ic("home", 18)}العودة إلى الرئيسية</a></section>`
  };
})();
