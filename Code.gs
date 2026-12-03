/**
 * Dash to the Doors — teacher tracking backend (Google Apps Script).
 * 1) Open a NEW Google Sheet  2) Extensions → Apps Script  3) paste this file
 * 4) Change TEACHER_KEY below  5) Deploy → New deployment → Web app
 *    Execute as: Me · Who has access: Anyone  6) copy the Web app URL into config.js (SYNC_URL)
 */
const TEACHER_KEY = 'change-me-1234';
const HEAD = ['key','user','cls','door','task','score','total','att','star','text','ts'];
function sheet_(){
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName('results');
  if (!sh){ sh = ss.insertSheet('results'); sh.appendRow(HEAD); sh.getRange('A:A').setNumberFormat('@'); sh.getRange('E:E').setNumberFormat('@'); sh.setFrozenRows(1); }
  return sh;
}
function doPost(e){
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try{
    const rows = (JSON.parse(e.postData.contents).rows) || [];
    const sh = sheet_(); const data = sh.getDataRange().getValues(); const idx = {};
    for (let i = 1; i < data.length; i++) idx[data[i][0]] = i + 1;
    rows.forEach(r => {
      const key = [r.cls, r.user, r.door, r.task].join('|');
      const v = [key, r.user, r.cls, r.door, String(r.task), r.score, r.total, r.att, r.star, String(r.text || '').slice(0, 3000), r.ts];
      if (idx[key]) sh.getRange(idx[key], 1, 1, v.length).setValues([v]);
      else { sh.appendRow(v); idx[key] = sh.getLastRow(); }
    });
    return ContentService.createTextOutput('ok');
  } finally { lock.releaseLock(); }
}
function doGet(e){
  const p = e.parameter || {}; const data = sheet_().getDataRange().getValues(); const rows = [];
  for (let i = 1; i < data.length; i++){ const r = data[i];
    rows.push({user:String(r[1]), cls:String(r[2]), door:Number(r[3]), task:String(r[4]), score:r[5], total:r[6], att:r[7], star:r[8], text:r[9], ts:r[10]}); }
  let out = {ok:1};
  if (p.mode === 'all') out = (p.key === TEACHER_KEY) ? {rows} : {error:'wrong teacher key'};
  else if (p.mode === 'me') out = {rows: rows.filter(r => r.user === p.user && r.cls === p.cls)};
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
