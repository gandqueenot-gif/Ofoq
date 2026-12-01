/* صفحات العرض: كل صفحة دالة تُرجع HTML وتقرأ من OFOQ.repo فقط */
OFOQ.pages = (function () {
  const { ui, repo, icons } = OFOQ, e = ui.esc;
  const date = (d) => new Date(d).toLocaleDateString("ar-SA-u-ca-gregory");
  const empty = (t) => `<div class="empty">${icons("search", 28)}<p>${e(t)}</p></div>`;
  const resCard = (r, fav, u) => {
    const sec = OFOQ.mock.sections.find((s) => s.id === r.section), s = repo.subject(r.subject);
    return `<article class="card res"><div class="res-top"><span class="tag">${e(r.type)}</span><span class="tag tag-${r.status}">${{ published: "منشور", pending: "قيد المراجعة", rejected: "مرفوض" }[r.status]}</span></div>
    <h3>${e(r.title)}</h3><p class="meta">${e(s.title)}<br>${e(s.id && s ? "" : "")}المادة: ${e(s2(r))} · ${e(r.owner)} · ${date(r.date)}</p>
    <div class="res-act"><button class="btn btn-sm" data-open="${r.id}">${icons("eye", 16)}معاينة</button>
    <button class="icon-btn fav${fav ? " on" : ""}" data-fav="${r.id}" aria-pressed="${fav}" aria-label="المفضلة">${icons("star", 18)}</button></div></article>`;
  };
  const s2 = (r) => repo.subject(r.subject).name;
  const list = (rs, u) => rs.length ? `<div class="sec-grid res-grid">${rs.map((r) => resCard(r, repo.getFavs(u).includes(r.id), u)).join("")}</div>` : empty("لا توجد موارد مطابقة. جرّبي تغيير البحث أو التصفية.");

  async function filtersBar(extra) {
    const subs = await repo.getSubjects();
    return `<div class="filters"><label class="search">${icons("search", 18)}<input id="fq" type="search" placeholder="ابحثي بعنوان المورد أو اسم صاحبته" value="${e(OFOQ.F.q)}"></label>
    <select id="fs" aria-label="المادة"><option value="">كل المواد</option>${subs.map((s) => `<option value="${s.id}"${OFOQ.F.subject === s.id ? " selected" : ""}>${e(s.name)}</option>`).join("")}</select>${extra || ""}</div>`;
  }

  return {
    list, empty,
    async home(u) {
      const [stats, rs, cls, pend, idn] = await Promise.all([repo.getStats(), repo.getResources(u, { publishedOnly: true }), repo.getClassesFor(u), repo.getResources(u, { status: "pending" }), repo.getIdentity()]);
      const rev = OFOQ.mock.roles[u.role].nav.includes("review");
      const live = [{ label: "الموارد المنشورة", value: rs.length, icon: "files" }, { label: rev ? "بانتظار المراجعة" : "فصولي", value: rev ? pend.length : cls.length, icon: rev ? "shield" : "users" }, { label: "المفضلة", value: repo.getFavs(u).length, icon: "star" }, { label: "الأقسام الرئيسية", value: 8, icon: "grid" }];
      return `<section class="hero"><div class="hero-text"><p class="hero-kicker">مرحبًا ${e(u.name)}، ${e(repo.roleLabel(u.role))}</p><h1>${e(idn.tagline)}</h1><p class="hero-sub">${e(idn.school)}</p><a class="btn btn-light" href="#/sections">استعراض الأقسام</a></div>${ui.logoMark("hero-mark")}</section>
      <section class="stats">${live.map(ui.statCard).join("")}</section>
      ${rev && pend.length ? `<a class="alert" href="#/review">${icons("shield", 20)}<span>لديك ${ui.num(pend.length)} مورد بانتظار المراجعة</span>${icons("arrow", 18)}</a>` : ""}
      <h2 class="h-sec">${icons("grid", 22)}أقسام المستودع</h2><div class="sec-grid">${(await repo.getSections()).map(ui.sectionCard).join("")}</div>
      <h2 class="h-sec mt">${icons("files", 22)}أحدث الموارد</h2>${list(rs.slice(0, 4), u)}`;
    },
    async sections() { return `<h1 class="h-page">الأقسام التعليمية</h1><div class="sec-grid">${(await repo.getSections()).map(ui.sectionCard).join("")}</div>`; },
    async section(u, id) {
      const s = (await repo.getSections()).find((x) => x.id === id); if (!s) return null;
      return `<a class="back" href="#/sections">${icons("arrow", 16)}الأقسام</a><div class="page-head"><span class="sec-ic">${icons(s.icon, 26)}</span><div><h1>${e(s.title)}</h1><p>${e(s.desc)}</p></div></div>
      ${await filtersBar()}<div id="list">${list(await repo.getResources(u, { section: id, ...OFOQ.F }), u)}</div>`;
    },
    async classes(u) {
      const cs = await repo.getClassesFor(u);
      return `<h1 class="h-page">الفصول الدراسية</h1>` + (cs.length ? `<div class="sec-grid cls-grid">${cs.map((c) => `<a class="card sec" href="#/classes/${c.id}"><span class="sec-ic">${icons("users", 24)}</span><h3>${e(c.name)}</h3><p>${ui.num(c.subjects.length)} مواد · ${ui.num(c.students)} طالبة</p><span class="sec-foot"><span>رمز الفصل: ${ui.num(c.code).replace(/٬/g, "")}</span><span class="go">${icons("arrow", 18)}</span></span></a>`).join("")}</div>` : empty("لا توجد فصول مسندة إليك."));
    },
    async cls(u, id) {
      const c = await repo.getClass(id); if (!c || !u.classes.includes(id)) return null;
      const tab = OFOQ.tab && c.subjects.includes(OFOQ.tab) ? OFOQ.tab : c.subjects[0];
      const rs = await repo.getResources(u, { classId: id, subject: tab, publishedOnly: true });
      const admin = OFOQ.mock.users.find((x) => x.id === c.admin);
      return `<a class="back" href="#/classes">${icons("arrow", 16)}الفصول</a><div class="page-head"><span class="sec-ic">${icons("users", 26)}</span><div><h1>${e(c.name)}</h1><p>رمز الفصل ${c.code.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d])} · ${ui.num(c.students)} طالبة · الإدارية: ${e(admin ? admin.name : "غير محددة")}</p></div></div>
      <div class="tabs" role="tablist">${c.subjects.map((s) => `<button role="tab" class="tab${s === tab ? " on" : ""}" aria-selected="${s === tab}" data-tab="${s}">${icons(repo.subject(s).icon, 16)}${e(repo.subject(s).name)}</button>`).join("")}</div>
      ${list(rs, u)}`;
    },
    async favorites(u) { const ids = repo.getFavs(u); return `<h1 class="h-page">المفضلة</h1>` + (ids.length ? list(await repo.getResources(u, { ids }), u) : empty("لم تضيفي موارد إلى المفضلة بعد. اضغطي على النجمة في أي مورد.")); },
    async review(u) {
      const rs = await repo.getResources(u, { status: "pending" });
      return `<h1 class="h-page">مراجعة المحتوى</h1><p class="lead">لا يظهر المورد للطالبات إلا بعد اعتماده.</p>` + (rs.length ? rs.map((r) => `<div class="card rev"><div><h3>${e(r.title)}</h3><p class="meta">${e(r.owner)} · ${e(s2(r))} · ${date(r.date)}</p></div>
        <div class="rev-act"><input id="why-${r.id}" placeholder="سبب الرفض (مطلوب عند الرفض)" aria-label="سبب الرفض"><button class="btn btn-sm" data-open="${r.id}">معاينة</button><button class="btn btn-sm" data-approve="${r.id}">اعتماد</button><button class="btn btn-sm btn-out" data-reject="${r.id}">رفض</button></div></div>`).join("") : empty("لا توجد موارد بانتظار المراجعة."));
    },
    login() {
      return `<div class="login"><div class="card login-box">${ui.logoMark("mark")}<h1>أُفُق | OFOQ</h1><p>اختاري بوابة الدخول المناسبة لحسابك.</p><div class="acc"><a class="acc-btn" href="student-login.html"><span class="avatar">${icons("user", 18)}</span><span><b>الطالبات</b><small>تسجيل الدخول أو إنشاء حساب</small></span></a><a class="acc-btn" href="staff-login.html"><span class="avatar">${icons("users", 18)}</span><span><b>الكادر التعليمي والإداري</b><small>دخول المعلمات والإداريات والقيادة</small></span></a></div></div></div>`;
    }
  };
})();
