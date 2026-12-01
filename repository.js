/* طبقة البيانات الوحيدة التي تقرؤها الواجهات. عند الربط الحقيقي يُستبدل جسم كل دالة بطلب لخدمة. */
(function () {
  const m = OFOQ.mock, ok = (v) => Promise.resolve(v);
  const sub = (id) => m.subjects.find((s) => s.id === id);
  OFOQ.repo = {
    getIdentity: () => ok(m.identity), getSections: () => ok(m.sections), getStats: () => ok(m.stats),
    getUsers: () => ok(m.users), getSubjects: () => ok(m.subjects), subject: sub,
    getNavFor: (role) => ok(m.nav.filter((n) => m.roles[role].nav.includes(n.id))),
    roleLabel: (r) => m.roles[r].label,
    getClassesFor: (u) => ok(m.classes.filter((c) => u.classes.includes(c.id))),
    getClass: (id) => ok(m.classes.find((c) => c.id === id)),
    /* الطالبة والمعلمة تريان المنشور فقط؛ الجهات المراجعة ترى الكل */
    getResources: (u, f = {}) => ok(m.resources.filter((r) =>
      (r.status === "published" || (m.roles[u.role].nav.includes("review") && !f.publishedOnly)) &&
      (!f.status || r.status === f.status) && (!f.section || r.section === f.section) && (!f.classId || r.classId === f.classId) &&
      (!f.subject || r.subject === f.subject) && (!f.type || r.type === f.type) &&
      (!f.ids || f.ids.includes(r.id)) && (!f.q || (r.title + r.owner).includes(f.q)) && u.classes.includes(r.classId))),
    getFavs: (u) => (m.favorites[u.id] = m.favorites[u.id] || []),
    toggleFav: (u, id) => { const f = OFOQ.repo.getFavs(u), i = f.indexOf(id); i < 0 ? f.push(id) : f.splice(i, 1); return i < 0; },
    setStatus: (id, status, reason) => { const r = m.resources.find((x) => x.id === id); r.status = status; r.reason = reason || ""; return ok(r); }
  };
})();
