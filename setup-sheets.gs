/**
 * SHRITEK ENERGY — Google Apps Script
 * File: setup-sheets.gs
 *
 * SETUP STEPS (one-time, ~5 minutes):
 *
 * 1. Open Google Sheets → create a new spreadsheet
 *    Name it: "SHRITEK ENERGY — Leads"
 *    Copy the Sheet ID from the URL (the long string between /d/ and /edit)
 *    Paste it below as SPREADSHEET_ID
 *
 * 2. Go to https://script.google.com → New Project
 *    Paste this entire file's contents into the editor
 *    Save the project (name it: SHRITEK ENERGY Form Handler)
 *
 * 3. Click Deploy → New Deployment
 *    Type: Web App
 *    Execute as: Me (your Google account)
 *    Who has access: Anyone
 *    Click Deploy → Authorize when prompted
 *
 * 4. Copy the Web App URL
 *    Open main.js → paste the URL as the value of SHEET_URL
 *    Push the updated main.js to GitHub
 *
 * That's it. Every form submission will now appear in your Google Sheet
 * AND send an email notification to NOTIFY_EMAIL.
 */

// ─── CONFIG ──────────────────────────────────────────────
const SPREADSHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME     = 'Leads';
const NOTIFY_EMAIL   = 'batterylinelaser@gmail.com';

// ─── HEADERS (columns in your sheet) ─────────────────────
const HEADERS = [
  'Timestamp',
  'Name',
  'Company',
  'Phone',
  'Email',
  'Product Required',
  'Quantity',
  'Timeline',
  'Message',
  'Source',
];

// ─── HANDLE POST REQUEST ──────────────────────────────────
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    // Append row
    sheet.appendRow([
      data.timestamp  || new Date().toLocaleString('en-IN'),
      data.name       || '',
      data.company    || '',
      data.phone      || '',
      data.email      || '',
      data.product    || '',
      data.quantity   || '',
      data.timeline   || '',
      data.message    || '',
      data.source     || 'Website',
    ]);

    // Send email notification
    sendNotification(data);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ─── GET OR CREATE SHEET ──────────────────────────────────
function getOrCreateSheet() {
  const ss    = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet   = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    // Add headers in first row
    sheet.appendRow(HEADERS);
    // Style header row
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#0D2137');
    headerRange.setFontColor('#00B8A2');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    sheet.setFrozenRows(1);
    // Set column widths
    sheet.setColumnWidth(1, 160); // Timestamp
    sheet.setColumnWidth(2, 140); // Name
    sheet.setColumnWidth(3, 160); // Company
    sheet.setColumnWidth(4, 130); // Phone
    sheet.setColumnWidth(5, 180); // Email
    sheet.setColumnWidth(6, 160); // Product
    sheet.setColumnWidth(7, 120); // Quantity
    sheet.setColumnWidth(8, 140); // Timeline
    sheet.setColumnWidth(9, 260); // Message
    sheet.setColumnWidth(10, 120); // Source
  }

  return sheet;
}

// ─── EMAIL NOTIFICATION ───────────────────────────────────
function sendNotification(data) {
  const subject = `New Lead: ${data.name} — ${data.company} (${data.product})`;
  const body = `
New enquiry received on SHRITEK ENERGY website.

NAME:      ${data.name}
COMPANY:   ${data.company}
PHONE:     ${data.phone}
EMAIL:     ${data.email || 'Not provided'}

PRODUCT:   ${data.product}
QUANTITY:  ${data.quantity}
TIMELINE:  ${data.timeline || 'Not specified'}

MESSAGE:
${data.message || 'No additional message'}

---
Received: ${data.timestamp}
Source: ${data.source}

---
View all leads: https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}
  `.trim();

  try {
    GmailApp.sendEmail(NOTIFY_EMAIL, subject, body);
  } catch (err) {
    // MailApp as fallback
    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
  }
}

// ─── HANDLE GET (health check) ────────────────────────────
function doGet(e) {
  return ContentService
    .createTextOutput('SHRITEK ENERGY Form Handler is running.')
    .setMimeType(ContentService.MimeType.TEXT);
}
