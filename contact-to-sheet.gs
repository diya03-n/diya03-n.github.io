// Optional. In a Google Sheet: Extensions > Apps Script, paste this,
// Deploy as Web app (Execute as: Me, Access: Anyone), then copy the URL into main.js.
function doPost(e) {
  const p = e.parameter;
  const safe = v => String(v || '').replace(/^([=+\-@])/, "'$1").slice(0, 2000);
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), safe(p.name), safe(p.email), safe(p.subject), safe(p.message)]);
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
