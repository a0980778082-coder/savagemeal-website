function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Public endpoint: expose only fields actually rendered by the storefront.
  const menu = readRows_("菜單", 8).filter(r => r[3] === "上架").map(r => r.slice(0, 6));
  const franchise = readRows_("加盟資訊", 7).filter(r => r[5] === "顯示").map(r => r.slice(0, 7));
  // No current storefront consumer needs website settings; deny by default.
  const settings = {};
  return ContentService
    .createTextOutput(JSON.stringify({ menu, franchise, settings }))
    .setMimeType(ContentService.MimeType.JSON);
}
function readRows_(sheetName, width) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sh || sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, width).getDisplayValues();
}