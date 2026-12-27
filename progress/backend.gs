/** Road to EGE 2027: storage for students, results and the teacher view.
 *  New Google Sheet > Extensions > Apps Script > paste this file > Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone) >
 *  put the web app URL into config.js. */
// The first key typed in the teacher view (8 characters or more) becomes the teacher key.
// To reset it: Project settings > Script properties > delete TEACHER_KEY.
function keyOk_(key) {
  const store = PropertiesService.getScriptProperties();
  const saved = store.getProperty('TEACHER_KEY');
  if (saved) return key === saved;
  if (String(key || '').length < 8) return false;
  store.setProperty('TEACHER_KEY', String(key));
  return true;
}
const HEAD = ['login', 'name', 'created', 'profile', 'state', 'pass'];
const LOGIN_RE = /^[a-z0-9а-яё._-]{2,30}$/;
// Passwords are stored only as "salt:hash". The hash is also the sign-in token the student's device keeps.
function hash_(salt, pw) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + pw, Utilities.Charset.UTF_8)); }
function signedIn_(row, q) { const p = String(row[5] || '').split(':'); return p.length === 2 && q.token === p[1]; }
const WORK = ['id', 'login', 'date', 'type', 'task', 'text', 'self', 'file', 'mime', 'score', 'max', 'comment', 'reviewed'];
function work_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('work');
  if (!sh) { sh = ss.insertSheet('work'); sh.appendRow(WORK); sh.setFrozenRows(1); sh.getRange('A:M').setNumberFormat('@'); }
  return sh;
}
function workList_() {
  return work_().getDataRange().getValues().slice(1).map(r => {
    const o = {}; WORK.forEach((k, i) => o[k] = String(r[i])); return o;
  });
}
function folder_() {
  const it = DriveApp.getFoldersByName('EGE speaking recordings');
  return it.hasNext() ? it.next() : DriveApp.createFolder('EGE speaking recordings');
}
const safe_ = s => String(s || '').replace(/^[=+@-]/, ' $&');
const public_ = w => { const o = Object.assign({}, w); delete o.file; return o; };
function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('students');
  if (!sh) { sh = ss.insertSheet('students'); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function parse_(s) { try { return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function doPost(e) {
  const q = JSON.parse(e.postData.contents), lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_(), rows = sh.getDataRange().getValues();
    const login = String(q.login || '').trim().toLowerCase();
    let at = -1;
    for (let i = 1; i < rows.length; i++) if (String(rows[i][0]) === login) at = i;
    const student = r => ({ login: String(r[0]), name: String(r[1]), profile: parse_(r[3]), state: parse_(r[4]) });
    if (q.action === 'login') {
      const cache = CacheService.getScriptCache(), k = 'f:' + login, fails = Number(cache.get(k) || 0);
      const p = at < 0 ? [] : String(rows[at][5] || '').split(':');
      let ok = at >= 0 && signedIn_(rows[at], q);
      if (!ok && q.password) {
        if (fails >= 10) return json_({ error: 'wait' });
        ok = p.length === 2 && hash_(p[0], String(q.password)) === p[1];
        if (!ok) cache.put(k, String(fails + 1), 600);
      }
      if (!ok) return json_({ error: 'password' });
      return json_(Object.assign(student(rows[at]), { token: p[1] }));
    }
    if (q.action === 'save') {
      if (at < 0 || !signedIn_(rows[at], q)) return json_({ error: 'password' });
      const v = JSON.stringify(q.state);
      if (v.length > 49000) return json_({ error: 'too long' });
      sh.getRange(at + 1, 5).setValue(v);
      return json_({ ok: 1 });
    }
    if (q.action === 'submit') {
      if (at < 0 || !signedIn_(rows[at], q)) return json_({ error: 'password' });
      if (['w37', 'w38', 'sp'].indexOf(q.type) < 0) return json_({ error: 'type' });
      const today = Utilities.formatDate(new Date(), 'Europe/Moscow', 'yyyy-MM-dd');
      if (workList_().filter(w => w.login === login && w.date === today).length >= 20) return json_({ error: 'limit' });
      const id = Utilities.getUuid();
      let file = '';
      if (q.audio) {
        if (q.audio.length > 8000000) return json_({ error: 'too long' });
        file = folder_().createFile(Utilities.newBlob(Utilities.base64Decode(q.audio), q.mime, login + '-' + today + '-task' + q.task)).getId();
      }
      work_().appendRow([id, login, today, q.type, safe_(q.task), safe_(String(q.text || '').slice(0, 20000)), safe_(q.self), file, safe_(q.mime), '', '', '', '']);
      return json_({ ok: 1, id: id });
    }
    const forStudent = who => workList_().filter(w => w.login === who).map(w => public_(Object.assign(w, { d: w.date })));
    if (q.action === 'mywork') return json_({ work: at < 0 || !signedIn_(rows[at], q) ? [] : forStudent(login) });
    if (q.action === 'parent') {
      const s = at < 0 ? null : student(rows[at]);
      if (!s || !s.profile || !s.profile.share || s.profile.share !== q.token) return json_({ error: 'link' });
      return json_({ student: s, work: forStudent(login).map(w => Object.assign(w, { text: '' })) });
    }
    if (!keyOk_(q.key)) return json_({ error: 'key' });
    if (q.action === 'work') return json_({ work: workList_().map(w => public_(Object.assign(w, { d: w.date }))) });
    if (q.action === 'audio') {
      const w = workList_().filter(x => x.id === q.id)[0];
      return json_(w && w.file ? { audio: Utilities.base64Encode(DriveApp.getFileById(w.file).getBlob().getBytes()) } : { error: 'unknown' });
    }
    if (q.action === 'review') {
      const sh2 = work_(), all = sh2.getDataRange().getValues();
      for (let i = 1; i < all.length; i++) if (String(all[i][0]) === q.id) {
        sh2.getRange(i + 1, 10, 1, 4).setValues([[Number(q.score), Number(q.max), safe_(String(q.comment || '').slice(0, 3000)), Utilities.formatDate(new Date(), 'Europe/Moscow', 'yyyy-MM-dd')]]);
        return json_({ ok: 1 });
      }
      return json_({ error: 'unknown' });
    }
    if (q.action === 'list') return json_({ students: rows.slice(1).map(r => Object.assign(student(r), { hasPassword: !!r[5] })) });
    if (q.action === 'access') {
      if (at < 0) return json_({ error: 'unknown' });
      const to = String(q.newLogin || login).trim().toLowerCase(), pw = String(q.password || '');
      if (!LOGIN_RE.test(to)) return json_({ error: 'login' });
      if (to !== login && rows.some((r, i) => i && String(r[0]) === to)) return json_({ error: 'taken' });
      if (pw && pw.length < 6) return json_({ error: 'short' });
      sh.getRange(1, 6).setValue('pass');
      if (q.name) sh.getRange(at + 1, 2).setValue(String(q.name).replace(/^[=+@-]+/, ''));
      if (pw) { const salt = Utilities.getUuid(); sh.getRange(at + 1, 6).setValue(salt + ':' + hash_(salt, pw)); CacheService.getScriptCache().remove('f:' + to); }
      if (to !== login) {
        sh.getRange(at + 1, 1).setValue("'" + to);
        const ws = work_(), all = ws.getDataRange().getValues();
        for (let i = 1; i < all.length; i++) if (String(all[i][1]) === login) ws.getRange(i + 1, 2).setValue(to);
      }
      return json_({ ok: 1, login: to });
    }
    if (q.action === 'put') {
      if (!LOGIN_RE.test(login)) return json_({ error: 'login' });
      const name = String(q.name || login).replace(/^[=+@-]+/, ''), prof = JSON.stringify(q.profile);
      if (prof.length > 49000) return json_({ error: 'too long' });
      if (at < 0) sh.appendRow(["'" + login, name, new Date().toISOString(), prof, '', '']);
      else { sh.getRange(at + 1, 2).setValue(name); sh.getRange(at + 1, 4).setValue(prof); }
      return json_({ ok: 1 });
    }
    return json_({ error: 'action' });
  } finally { lock.releaseLock(); }
}
