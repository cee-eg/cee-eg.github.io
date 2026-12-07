// Paste this in Google Sheets: Extensions > Apps Script. Then Deploy > New deployment > Web app.
function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var c = data.customer || {};
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Orders") || ss.insertSheet("Orders");
  if (sh.getLastRow() === 0) {
    sh.appendRow(["Order", "Date", "Name", "Phone", "City", "Address", "Notes", "Items", "Total", "Payment", "Status"]);
    sh.setFrozenRows(1);
  }
  var items = data.items.map(function (i) {
    return i.name + " (" + [i.size, i.color].filter(Boolean).join(" / ") + ") x" + i.qty;
  }).join("\n");
  sh.appendRow([data.ref, new Date(data.createdAt), c.name, "'" + c.phone, c.city, c.address, c.notes || "", items, data.total + " " + data.currency, data.payment, "New"]);
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "New order " + data.ref,
    "Name: " + c.name + "\nPhone: " + c.phone + "\nCity: " + c.city + "\nAddress: " + c.address +
    "\nNotes: " + (c.notes || "-") + "\n\n" + items + "\n\nTotal: " + data.total + " " + data.currency);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
