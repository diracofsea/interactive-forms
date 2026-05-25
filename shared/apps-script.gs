/**
 * Apps Script Web App — Sheets recorder for interactive-forms
 *
 * 部署步驟：
 * 1. 開啟 Google Sheets，建立新試算表（建議命名 interactive-forms-responses）
 * 2. 選單 Extensions → Apps Script
 * 3. 將本檔內容複製到 Apps Script 編輯器（取代預設的 myFunction）
 * 4. 儲存後，點右上 Deploy → New deployment
 *    - Type: Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. 複製 Web App URL，貼到 shared/sheets.js 的 APPS_SCRIPT_URL
 *
 * 行為：
 * - 每次 POST 寫入一行到 payload.sheetName 對應的 tab
 * - 若 tab 不存在會自動建立
 * - 若 tab 為空會自動以 data 的 keys 建立 header row
 * - 各 survey 的 data 欄位順序需固定（key 順序）
 *
 * 更新此檔後請手動同步到 Apps Script 編輯器並重新 Deploy（或 Manage deployments → New version）
 */

function doPost(e) {
  const payload = JSON.parse(e.postData.contents);
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let sheet = ss.getSheetByName(payload.sheetName);
  if (!sheet) sheet = ss.insertSheet(payload.sheetName);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(Object.keys(payload.data));
  }
  sheet.appendRow(Object.values(payload.data));

  return ContentService.createTextOutput(
    JSON.stringify({ ok: true })
  ).setMimeType(ContentService.MimeType.JSON);
}
