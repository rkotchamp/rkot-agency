/**
 * Rkot Designs: instant lead alerts
 * ---------------------------------
 * Paste this whole file into your Google Apps Script project (the one your
 * contact form already posts to), as a new file named "leadAlerts".
 *
 * Then, inside your EXISTING doPost function, add this one line just before
 * the line that returns the response:
 *
 *     notifyNewLead(e.parameter);
 *
 * Your keys are NOT stored in this file. Add them in Apps Script under
 * Project Settings (gear icon) > Script Properties:
 *     TELEGRAM_TOKEN    your bot key from @BotFather
 *     TELEGRAM_CHAT_ID  your chat id (see setup steps)
 */

function notifyNewLead(p) {
  p = p || {};
  // Each alert runs on its own, so one failing never blocks the others
  // or stops the row being saved to your Sheet.
  try { sendTelegramAlert_(p); } catch (err) { console.error("Telegram alert failed: " + err); }
  try { emailOwner_(p); } catch (err) { console.error("Owner email failed: " + err); }
  try { emailCustomer_(p); } catch (err) { console.error("Customer email failed: " + err); }
}

/* ---------- 1. Telegram push to your phone ---------- */
function sendTelegramAlert_(p) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty("TELEGRAM_TOKEN");
  var chatId = props.getProperty("TELEGRAM_CHAT_ID");
  if (!token || !chatId) throw new Error("Add TELEGRAM_TOKEN and TELEGRAM_CHAT_ID in Script Properties");

  var lines = [
    "🔔 <b>New lead from rkotdesigns.com</b>",
    "",
    "<b>Name:</b> " + esc_(fullName_(p)),
    "<b>Phone:</b> " + esc_(p.PhoneNumber || "-"),
    "<b>Email:</b> " + esc_(p.Email || "-"),
    "<b>Needs:</b> " + esc_(p.Services || "-"),
  ];
  if (p.Plan) lines.push("<b>Plan picked:</b> " + esc_(p.Plan));
  if (p.ProjectDescription) lines.push("", "<b>What's going on:</b> " + esc_(p.ProjectDescription));
  if (p.AboutProject) lines.push("<b>More details:</b> " + esc_(p.AboutProject));
  if (p.KickDate) lines.push("<b>When:</b> " + esc_(p.KickDate));
  lines.push("", "⏱ Reply fast: you promised a quick response!");

  var res = UrlFetchApp.fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ chat_id: chatId, text: lines.join("\n"), parse_mode: "HTML" }),
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) {
    throw new Error("Telegram said: " + res.getContentText());
  }
}

/* ---------- 2. Email to you (the Google account running this script) ---------- */
function emailOwner_(p) {
  var me = Session.getEffectiveUser().getEmail();
  var body = [
    "New lead from rkotdesigns.com",
    "",
    "Name: " + fullName_(p),
    "Phone: " + (p.PhoneNumber || "-"),
    "Email: " + (p.Email || "-"),
    "Needs: " + (p.Services || "-"),
    "Plan picked: " + (p.Plan || "None (didn't click a plan)"),
    "What's going on: " + (p.ProjectDescription || "-"),
    "More details: " + (p.AboutProject || "-"),
    "When: " + (p.KickDate || "-"),
  ].join("\n");

  MailApp.sendEmail({
    to: me,
    replyTo: isEmail_(p.Email) ? p.Email : me, // hit Reply to answer the customer directly
    subject: "🔔 New lead: " + fullName_(p) + " (" + (p.Plan ? p.Plan.split(" – ")[0] : p.Services || "enquiry") + ")",
    body: body,
  });
}

/* ---------- 3. Automatic confirmation to the customer ---------- */
function emailCustomer_(p) {
  if (!isEmail_(p.Email)) return;
  var first = p.FirstName ? p.FirstName.trim() : "there";

  MailApp.sendEmail({
    to: p.Email,
    name: "Rkot Designs",
    subject: "We got your request ✅",
    body: [
      "Hi " + first + ",",
      "",
      "Thanks for reaching out to Rkot Designs. We've received your request and a real person will get back to you within 1 business hour.",
      "",
      "If it's urgent, just reply to this email.",
      "",
      "Talk soon,",
      "The Rkot Designs team",
      "https://www.rkotdesigns.com",
    ].join("\n"),
  });
}

/* ---------- helpers ---------- */
function fullName_(p) {
  return ((p.FirstName || "") + " " + (p.Surname || "")).trim() || "Unknown";
}
function isEmail_(s) {
  return typeof s === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());
}
function esc_(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* ---------- Run this once by hand to test (select it, then press Run) ---------- */
function testLeadAlert() {
  notifyNewLead({
    FirstName: "Test",
    Surname: "Lead",
    PhoneNumber: "+1 214 555 0100",
    Email: "", // left blank so no customer email goes out during the test
    Services: "IT Support & Website Care",
    Plan: "Home Care (Home) – $39/month",
    ProjectDescription: "This is a test alert",
  });
}
