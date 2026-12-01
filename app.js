/* التوجيه والجلسة التجريبية (في الذاكرة فقط) */
(function () {
  const { ui, repo, icons, pages } = OFOQ, $ = (s) => document.querySelector(s);
  OFOQ.F = { q: "", subject: "" }; OFOQ.tab = null;
  let user = null, nav = [];
  const toggle = (o) => document.body.classList.toggle("drawer-open", o);
  const toast = (t, bad) => { const n = document.createElement("div"); n.className = "toast" + (bad ? " bad" : ""); n.setAttribute("role", "status"); n.textContent = t; document.body.append(n); setTimeout(() => n.remove(), 2800); };

  function shell(idn) {
    $("#app").innerHTML = `<div class="demo-bar">${icons("info", 16)}<span>نموذج تجريبي بحسابات وبيانات مثال تصميمي.</span></div>
    <div class="app"><aside class="sidebar"><div class="side-brand">${ui.logoMark("mark")}<div><b>${idn.nameAr}</b><span>${idn.nameEn}</span></div></div><nav id="nav"></nav><div class="side-foot">${ui.logoMark("mark-bg")}<p>${idn.tagline}</p></div></aside>
    <div class="scrim" id="scrim"></div><div class="main"><header class="top"><button class="icon-btn menu" id="menuBtn" aria-label="القائمة">${icons("menu", 22)}</button>
    <div class="brand">${ui.logoMark("mark")}<div><b>${idn.nameAr} | ${idn.nameEn}</b><span>${idn.subtitle}</span></div><i class="sep"></i><span class="school"><em>٧</em>${idn.school}</span></div>
    <div class="top-actions"><a class="profile" href="#/login" title="تبديل الحساب"><span class="avatar">${icons("user", 20)}</span><span><small>${e2(repo.roleLabel(user.role))}</small><b>${e2(user.name)}</b></span></a></div></header><main id="view" tabindex="-1"></main></div></div>
    <dialog id="dlg"></dialog>`;
    $("#menuBtn").onclick = () => toggle(true); $("#scrim").onclick = () => toggle(false);
    $("#nav").innerHTML = nav.map((n) => ui.navItem(n, false)).join("");
  }
  const e2 = ui.esc;

  async function render() {
    const parts = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean), top = parts[0] || "home";
    if (top === "login") { $("#app").innerHTML = pages.login(); document.title = "بوابات الدخول | أُفُق"; return; }
    if (!user) user = { id: "public", name: "زائرة", role: "student", classes: (await repo.getClassesFor({ role: "student", classes: OFOQ.mock.classes.map(c => c.id) })).map(c => c.id) };
    if (!$("#view")) { nav = await repo.getNavFor(user.role); if (user.id === "public") nav = nav.filter(n => n.id !== "classes"); shell(await repo.getIdentity()); }
    const item = nav.find((n) => n.route === "/" + (parts[0] || ""));
    let html = null;
    if (item) {
      if (top === "home") html = await pages.home(user);
      else if (top === "sections") html = parts[1] ? await pages.section(user, parts[1]) : await pages.sections();
      else if (top === "classes") html = parts[1] ? await pages.cls(user, parts[1]) : await pages.classes(user);
      else html = await pages[top](user);
    }
    if (html === null) html = `<div class="empty">${icons("shield", 28)}<h2>لا تتوفر هذه الصفحة لحسابك</h2><p>الصفحة غير موجودة أو لا تملكين صلاحية الوصول إليها.</p><a class="btn" href="#/">العودة إلى الرئيسية</a></div>`;
    document.querySelectorAll("[data-nav]").forEach((a) => { const on = item && a.dataset.nav === item.id; a.classList.toggle("is-active", !!on); on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    $("#view").innerHTML = html; toggle(false);
  }
  const refreshList = async () => { const l = $("#list"); if (l) { const id = location.hash.split("/")[2]; l.innerHTML = pages.list(await repo.getResources(user, { section: id, ...OFOQ.F }), user); } };

  document.addEventListener("click", async (ev) => {
    const t = ev.target.closest("[data-login],[data-fav],[data-open],[data-tab],[data-approve],[data-reject]"); if (!t) return;
    const d = t.dataset;
    if (d.login) { user = (await repo.getUsers()).find((x) => x.id === d.login); OFOQ.F = { q: "", subject: "" }; $("#app").innerHTML = ""; location.hash = "#/"; if (location.hash === "#/") render(); }
    else if (d.fav) { const on = repo.toggleFav(user, d.fav); toast(on ? "أُضيف المورد إلى المفضلة" : "أُزيل المورد من المفضلة"); render(); }
    else if (d.tab) { OFOQ.tab = d.tab; render(); }
    else if (d.open) { const r = OFOQ.mock.resources.find((x) => x.id === d.open); $("#dlg").innerHTML = `<h2>${e2(r.title)}</h2><p>${e2(r.owner)} · ${e2(repo.subject(r.subject).name)} · ${e2(r.type)}</p><p>معاينة تصميمية: يظهر هنا محتوى المورد الفعلي عند الربط بالملفات.</p>${r.reason ? `<p><b>سبب الرفض:</b> ${e2(r.reason)}</p>` : ""}<button class="btn" onclick="this.closest('dialog').close()">إغلاق</button>`; $("#dlg").showModal(); }
    else if (d.approve) { await repo.setStatus(d.approve, "published"); toast("اعتُمد المورد ونُشر (محاكاة)"); render(); }
    else if (d.reject) { const w = $("#why-" + d.reject); if (!w.value.trim()) { w.focus(); return toast("اكتبي سبب الرفض أولًا", true); } await repo.setStatus(d.reject, "rejected", w.value.trim()); toast("رُفض المورد وسُجّل السبب (محاكاة)"); render(); }
  });
  document.addEventListener("input", (ev) => { if (ev.target.id === "fq") { OFOQ.F.q = ev.target.value; refreshList(); } });
  document.addEventListener("change", (ev) => { if (ev.target.id === "fs") { OFOQ.F.subject = ev.target.value; refreshList(); } });
  document.addEventListener("keydown", (ev) => ev.key === "Escape" && toggle(false));
  window.addEventListener("hashchange", () => { OFOQ.tab = null; render(); });
  render();
})();
