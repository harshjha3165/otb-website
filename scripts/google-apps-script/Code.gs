/**
 * Out of the Box: website enquiries → Google Sheet + email.
 *
 * Receives each submission from the Connect page form, adds it as a row to
 * this spreadsheet (a "Brands" tab and a "Creators" tab, created on first
 * use), and emails the details to NOTIFY_EMAIL with a copy to CC_EMAIL.
 * Replying to that email goes straight to the person who filled in the form.
 *
 * SETUP (once)
 *  1. Create a Google Sheet, e.g. "OTB website enquiries".
 *  2. In the sheet: Extensions → Apps Script. Select everything in the
 *     editor and delete it, paste this whole file, and save (Cmd/Ctrl+S).
 *  3. Click Deploy → New deployment. Choose type "Web app".
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, then Authorise access and allow the permissions.
 *  4. Copy the Web app URL (ends in /exec) and put it in the website's
 *     lib/form-service.ts.
 *  5. Choose "checkSetup" in the menu next to Debug and click Run. Allow
 *     the permissions; the Execution log says who emails will come from.
 *
 * SENDER: emails come from SENDER_EMAIL when the script runs as that account,
 * or when that address is set up under "Send mail as" in the Gmail of the
 * account the script runs as. Otherwise they come from the account itself,
 * so enquiries never stop arriving.
 *
 * CHANGING THIS SCRIPT LATER: after editing and saving, use Deploy → Manage
 * deployments → edit (pencil) → Version: New version → Deploy. This keeps the
 * same URL. "New deployment" would create a new URL the website doesn't know.
 */

const SENDER_EMAIL = "work@otbhouse.in";
const SENDER_NAME = "Out of the Box website";
const NOTIFY_EMAIL = "work@otbhouse.in";
const CC_EMAIL = "harsh@otbhouse.in";
const MAX_LENGTH = 3000; // per answer, to keep junk out of the sheet

function doPost(e) {
  try {
    const enquiry = JSON.parse(e.postData.contents);

    // Bots fill in the hidden field; quietly accept and discard them.
    if (enquiry.botcheck) return reply_(true);

    const type = enquiry.type === "Creator" ? "Creator" : "Brand";
    const fields = (enquiry.fields || [])
      .filter((pair) => Array.isArray(pair) && pair.length === 2)
      .map(([label, value]) => [clean_(label, 60), clean_(value, MAX_LENGTH)]);
    if (!fields.length) return reply_(false);

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      saveRow_(type === "Creator" ? "Creators" : "Brands", fields);
    } finally {
      lock.releaseLock();
    }

    sendEmail_(type, clean_(enquiry.subject, 200), clean_(enquiry.replyTo, 200), fields);
    return reply_(true);
  } catch (error) {
    console.error(error);
    return reply_(false);
  }
}

/** Adds one row, creating the tab and any new column headings as needed. */
function saveRow_(tabName, fields) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(tabName) || spreadsheet.insertSheet(tabName);

  let headers = sheet.getLastColumn()
    ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0]
    : [];
  if (!headers.length) {
    headers = ["Received"];
    sheet.setFrozenRows(1);
  }
  fields.forEach(([label]) => {
    if (headers.indexOf(label) === -1) headers.push(label);
  });
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");

  const row = headers.map((heading) => {
    if (heading === "Received") return new Date();
    const match = fields.find(([label]) => label === heading);
    return match ? safeForSheet_(match[1]) : "";
  });
  sheet.appendRow(row);
}

function sendEmail_(type, subject, replyTo, fields) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const answered = fields.filter(([, value]) => value);
  const rows = answered
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6E6E6E;vertical-align:top;white-space:nowrap">${escape_(label)}</td>` +
        `<td style="padding:6px 0;color:#0B0B0B">${escape_(value).replace(/\n/g, "<br>")}</td></tr>`
    )
    .join("");

  const options = {
    name: SENDER_NAME,
    cc: CC_EMAIL,
    htmlBody:
      `<div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">` +
      `<p style="margin:0 0 16px">New ${type.toLowerCase()} submission from the website.</p>` +
      `<table style="border-collapse:collapse">${rows}</table>` +
      `<p style="margin:24px 0 0;color:#6E6E6E;font-size:13px">Reply to this email to answer them directly. ` +
      `All submissions: <a href="${spreadsheet.getUrl()}">${escape_(spreadsheet.getName())}</a></p></div>`,
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) options.replyTo = replyTo;

  const to = NOTIFY_EMAIL;
  const title = subject || `New ${type.toLowerCase()} submission`;
  const text = answered.map(([label, value]) => `${label}: ${value}`).join("\n");

  // Send as SENDER_EMAIL when this account is allowed to. If that fails for
  // any reason, send from the account the script runs as, so no enquiry is
  // lost.
  try {
    if (canSendAs_(SENDER_EMAIL)) options.from = SENDER_EMAIL;
    GmailApp.sendEmail(to, title, text, options);
  } catch (error) {
    console.warn(`Sending as ${SENDER_EMAIL} failed, sending from the script's account: ${error}`);
    delete options.from;
    MailApp.sendEmail(to, title, text, options);
  }
}

/** True if this script's account may put `address` in the From line. */
function canSendAs_(address) {
  const runningAs = Session.getEffectiveUser().getEmail();
  return runningAs !== address && GmailApp.getAliases().indexOf(address) !== -1;
}

/**
 * Run this once from the editor (choose "checkSetup" next to Debug, then
 * Run). It asks for any permissions the script still needs, then reports in
 * the Execution log who the enquiry emails will come from.
 */
function checkSetup() {
  const runningAs = Session.getEffectiveUser().getEmail();
  const sender =
    runningAs === SENDER_EMAIL || canSendAs_(SENDER_EMAIL) ? SENDER_EMAIL : runningAs;
  console.log(
    `Sheet: ${SpreadsheetApp.getActiveSpreadsheet().getName()}\n` +
      `Script runs as: ${runningAs}\n` +
      `Enquiry emails will come from: ${sender}\n` +
      `They go to ${NOTIFY_EMAIL}, with a copy to ${CC_EMAIL}.`
  );
  if (sender !== SENDER_EMAIL) {
    console.warn(
      `To send from ${SENDER_EMAIL}, add it under Gmail → Settings → Accounts → ` +
        `"Send mail as" for ${runningAs}, confirm it, then run this again.`
    );
  }
}

function reply_(success) {
  return ContentService.createTextOutput(JSON.stringify({ success })).setMimeType(
    ContentService.MimeType.JSON
  );
}

function clean_(value, max) {
  return String(value == null ? "" : value).trim().slice(0, max);
}

/** Stops answers like "=HYPERLINK(...)" being run as spreadsheet formulas. */
function safeForSheet_(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function escape_(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
