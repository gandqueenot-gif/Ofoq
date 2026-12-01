# نموذج البيانات المقترح

- `users/{uid}`: internalLoginId, personalEmail, displayName, role, status, classIds, subjectIds, graduationYear, createdAt.
- `studentRegistrationRequests/{id}`: الاسم، البريد، grade، classId، classCode، graduationYear، status=pending، reviewedBy، reviewedAt.
- `classes/{classId}`: name, grade, fixedClassCodeHash, adminUids, subjectIds, active.
- `subjects/{subjectId}`: name, icon, themeColor.
- `assignments/{id}`: teacherUid, classId, subjectId, active, startedAt, endedAt. لا تُحذف السجلات التاريخية.
- `resources/{id}`: title, sectionId, classId, subjectId, ownerUid, ownerDisplayNameSnapshot, filePath, status, createdAt, reviewedBy, reviewedAt.
- `recoveryChallenges/{id}`: uid, codeHash, expiresAt, attempts, consumedAt. الوصول من الخادم فقط.
- `auditLogs/{id}`: actorUid, action, targetId, timestamp.

كل فصل يملك رمزًا ثابتًا واحدًا مشتركًا بين معلماته، ويُدخل عند تسجيل الطالبة فقط. لا يُعرض الرمز للعموم. تُراجع صلاحيات الإدارية على فصولها المحددة، بينما الدعم التقني العام صلاحية إضافية تمنح لحساب إداري محدد دون كشف كلمات المرور.
