// Saves each pre-order to this Google Sheet and emails you about it.
// Setup steps are in README.md.
// New order emails go to the Google account that sets this up. To use another
// address, put it here in quotes instead.
const NOTIFY = Session.getEffectiveUser().getEmail();

const COLUMNS = ["design", "inspiration", "slides", "extraPoms", "total", "size", "wantedBy", "name", "email", "phone"];
const HEADERS = ["Received", "Status", "Design", "Photos they like", "Slides with poms", "Extra poms", "Total", "Size", "Wanted by", "Name", "Email", "Phone"];

function doPost(e) {
  try {
    const o = JSON.parse(e.postData.contents);
    if (o.website) return reply({ ok: true }); // hidden field: only bots fill it in
    if (!o.name || !/^\S+@\S+\.\S+$/.test(o.email || "")) return reply({ ok: false });

    const values = COLUMNS.map(k => clean(o[k]));
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const book = SpreadsheetApp.getActiveSpreadsheet();
      const sheet = book.getSheetByName("Pre-orders") || book.insertSheet("Pre-orders");
      if (sheet.getLastRow() === 0) { sheet.appendRow(HEADERS); sheet.setFrozenRows(1); }
      sheet.appendRow([new Date(), "New"].concat(values));
    } finally { lock.releaseLock(); }

    // The order is already saved, so a mail problem should not tell the customer it failed.
    try {
      MailApp.sendEmail({
        to: NOTIFY, replyTo: String(o.email).slice(0, 150),
        subject: "New pre-order from " + String(o.name).slice(0, 100).replace(/[\r\n]/g, " "),
        body: COLUMNS.map((k, i) => HEADERS[i + 2] + ": " + String(o[k] == null ? "" : o[k]).slice(0, 1500)).join("\n")
      });
    } catch (err) { console.error(err); }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  }
}

// Stops text that starts like a formula from running in the sheet.
function clean(v) {
  const s = String(v == null ? "" : v).slice(0, 1500);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}
function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
