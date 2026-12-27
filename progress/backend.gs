/** Road to EGE 2027: storage for students, results and the teacher view.
 *  New Google Sheet > Extensions > Apps Script > paste this file > change TEACHER_KEY >
 *  Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone) >
 *  put the web app URL into config.js. */
const TEACHER_KEY = 'change-me';
const HEAD = ['login', 'name', 'created', 'profile', 'state'];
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
    if (q.action === 'login') return json_(at < 0 ? { error: 'unknown' } : student(rows[at]));
    if (q.action === 'save') {
      if (at < 0) return json_({ error: 'unknown' });
      const v = JSON.stringify(q.state);
      if (v.length > 49000) return json_({ error: 'too long' });
      sh.getRange(at + 1, 5).setValue(v);
      return json_({ ok: 1 });
    }
    if (q.key !== TEACHER_KEY || TEACHER_KEY === 'change-me') return json_({ error: 'key' });
    if (q.action === 'list') return json_({ students: rows.slice(1).map(student) });
    if (q.action === 'put') {
      if (!/^[a-z0-9а-яё._-]{2,30}$/.test(login)) return json_({ error: 'login' });
      const name = String(q.name || login).replace(/^[=+@-]+/, ''), prof = JSON.stringify(q.profile);
      if (prof.length > 49000) return json_({ error: 'too long' });
      if (at < 0) sh.appendRow(["'" + login, name, new Date().toISOString(), prof, '']);
      else { sh.getRange(at + 1, 2).setValue(name); sh.getRange(at + 1, 4).setValue(prof); }
      return json_({ ok: 1 });
    }
    return json_({ error: 'action' });
  } finally { lock.releaseLock(); }
}
