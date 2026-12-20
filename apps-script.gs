const SHEET_ID = 'ВСТАВЬ_ID_ТАБЛИЦЫ';
const TOKEN = 'СМЕНИ_НА_СЛУЧАЙНУЮ_СТРОКУ';

function sheet() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName('log');
  if (!sh) {
    sh = ss.insertSheet('log');
    sh.appendRow(['time','sid','event','target','duration','device','ua','ref']);
  }
  return sh;
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.token !== TOKEN) return ContentService.createTextOutput('forbidden');
    sheet().appendRow([
      new Date(), d.sid||'', d.event||'', d.target||'', d.duration||'',
      d.device||'', d.ua||'', d.ref||''
    ]);
    return ContentService.createTextOutput('ok');
  } catch (err) { return ContentService.createTextOutput('err: '+err); }
}

function doGet(e) {
  if (e.parameter.token !== TOKEN) return ContentService.createTextOutput('forbidden');
  const rows = sheet().getDataRange().getValues();
  const cb = e.parameter.callback;
  const json = JSON.stringify(rows);
  if (cb) return ContentService.createTextOutput(cb+'('+json+')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  return ContentService.createTextOutput(json).setMimeType(ContentService.MimeType.JSON);
}
