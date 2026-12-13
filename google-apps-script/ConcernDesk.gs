/**
 * Barangay Poblacion, City of Bacoor — Concern Desk & Ticket Tracker Backend
 * Deploy as a Google Apps Script Web App (Execute as: Me | Who has access: Anyone)
 *
 * Setup:
 * 1. Open your Barangay Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Optional: Set NOTIFY_EMAIL for email alerts.
 * 4. Optional: Set PHOTO_FOLDER_ID to a dedicated private Google Drive Folder ID
 *    if you want to accept concern photos (photos are skipped if left blank).
 * 5. Click Deploy -> New deployment -> Web app -> Execute as: Me -> Who has access: Anyone.
 * 6. Copy the Web App URL and paste it into `REPORT_API_URL` in assets/config.js
 *    (or into the `Settings` sheet tab under key `report_api_url`).
 */

const CONCERNS_SHEET_NAME = "Concerns_Inbox";
const NOTIFY_EMAIL = "";     // Optional: Barangay Action Desk email to notify on new concern
const PHOTO_FOLDER_ID = "";  // Required to store uploaded photos; never falls back to Drive root

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Unambiguous chars (no 0/O/1/I)
const REF_CODE_LENGTH = 6;
const MAX_PHOTO_BYTES = 1500000; // ~1.5 MB decoded (resized 1280px JPEG @ 0.7 is typically 80–250 KB)
const RATE_LIMIT_GLOBAL_PER_MIN = 25;
const RATE_LIMIT_USER_PER_10MIN = 5;
const RATE_LIMIT_TRACK_PER_MIN = 120;

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONCERNS_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONCERNS_SHEET_NAME);
    sheet.appendRow([
      "Timestamp",
      "Ref ID",
      "Status",
      "Assigned To",
      "Public Notes",
      "Last Updated",
      "Category",
      "Location (Private)",
      "Description",
      "Resident Name (Private)",
      "Resident Contact (Private)",
      "Photo Link (Private)",
      "RA 10173 Consent"
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Prevent spreadsheet formula injection by prefixing values starting with
 * =, +, -, @, tab, or carriage return with a leading single quote.
 */
function sanitizeSheetCell_(val, maxLen) {
  const raw = String(val == null ? "" : val).trim();
  const sliced = maxLen ? raw.slice(0, maxLen) : raw;
  if (!sliced) return "";
  if (/^[=+\-@\t\r]/.test(sliced)) {
    return "'" + sliced;
  }
  return sliced;
}

/**
 * Generate a random, non-sequential reference ID (e.g., POB-7K3QX9)
 * and guarantee uniqueness against existing column B entries.
 */
function generateUniqueRefId_(sheet) {
  const existing = {};
  const lastRow = sheet.getLastRow();
  if (lastRow >= 2) {
    const colVals = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
    for (let i = 0; i < colVals.length; i++) {
      const id = String(colVals[i][0] || "").trim().toUpperCase();
      if (id) existing[id] = true;
    }
  }
  for (let attempt = 0; attempt < 25; attempt++) {
    let code = "";
    for (let j = 0; j < REF_CODE_LENGTH; j++) {
      const idx = Math.floor(Math.random() * REF_ALPHABET.length);
      code += REF_ALPHABET.charAt(idx);
    }
    const candidate = "POB-" + code;
    if (!existing[candidate]) return candidate;
  }
  // Fallback with 8 chars if space ever gets dense
  let extra = "";
  for (let k = 0; k < 8; k++) {
    extra += REF_ALPHABET.charAt(Math.floor(Math.random() * REF_ALPHABET.length));
  }
  return "POB-" + extra;
}

/**
 * Simple sliding-bucket rate limiter backed by CacheService.
 */
function checkRateLimit_(key, maxHits, ttlSeconds) {
  try {
    const cache = CacheService.getScriptCache();
    const current = Number(cache.get(key) || "0");
    if (current >= maxHits) {
      return false;
    }
    cache.put(key, String(current + 1), ttlSeconds);
    return true;
  } catch (err) {
    return true;
  }
}

function hashFingerprint_(text) {
  const bytes = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(text || "").toLowerCase().trim(),
    Utilities.Charset.UTF_8
  );
  return bytes
    .slice(0, 12)
    .map(function (b) { return ("0" + (b & 0xff).toString(16)).slice(-2); })
    .join("");
}

/**
 * Save uploaded concern photo ONLY when PHOTO_FOLDER_ID is explicitly configured.
 * Never falls back to DriveApp.getRootFolder().
 */
function savePhotoToDrive_(dataUrl, fileName, refId) {
  const folderId = String(PHOTO_FOLDER_ID || "").trim();
  if (!folderId) return "";
  if (!dataUrl || typeof dataUrl !== "string" || !dataUrl.startsWith("data:image/")) return "";
  try {
    const match = dataUrl.match(/^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=\s]+)$/i);
    if (!match) return "";
    const mimeType = match[1].toLowerCase() === "image/jpg" ? "image/jpeg" : match[1].toLowerCase();
    const bytes = Utilities.base64Decode(match[2].replace(/\s+/g, ""));
    if (!bytes || !bytes.length || bytes.length > MAX_PHOTO_BYTES) return "";
    const ext = mimeType === "image/png" ? "png" : (mimeType === "image/webp" ? "webp" : "jpg");
    const baseName = String(fileName || ("photo." + ext)).replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
    const safeName = refId + "_" + baseName;
    const blob = Utilities.newBlob(bytes, mimeType, safeName);
    const folder = DriveApp.getFolderById(folderId);
    const file = folder.createFile(blob);
    return file.getUrl();
  } catch (err) {
    return "";
  }
}

/**
 * POST handler: receives new concern reports from the Barangay website.
 * Protected by honeypot check, CacheService rate limiting, LockService, and
 * formula-injection sanitization.
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    // Honeypot trap: real visitors leave this hidden field blank
    if (String(data.website || data.hp_field || "").trim() !== "") {
      return jsonOut_({ ok: false, error: "Invalid submission." });
    }

    if (!data.categoryLabel || !data.location || !data.description || !data.consentRa10173) {
      return jsonOut_({ ok: false, error: "Missing required fields." });
    }

    // Simple CacheService rate limits (global per-minute + per-submitter 10-minute bucket)
    const minuteBucket = Math.floor(Date.now() / 60000);
    if (!checkRateLimit_("rl_post_g_" + minuteBucket, RATE_LIMIT_GLOBAL_PER_MIN, 90)) {
      return jsonOut_({ ok: false, error: "Too many submissions right now. Please try again in a few minutes." });
    }
    const tenMinBucket = Math.floor(Date.now() / 600000);
    const submitterSeed = String(data.contact || data.name || (String(data.categoryLabel) + "|" + String(data.location)));
    const userKey = "rl_post_u_" + tenMinBucket + "_" + hashFingerprint_(submitterSeed);
    if (!checkRateLimit_(userKey, RATE_LIMIT_USER_PER_10MIN, 660)) {
      return jsonOut_({ ok: false, error: "Too many submissions from this contact. Please wait a few minutes before sending another report." });
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
      return jsonOut_({ ok: false, error: "Concern desk is busy. Please try again shortly." });
    }

    let refId = "";
    let nowStr = "";
    let photoUrl = "";
    const safeCategory = sanitizeSheetCell_(data.categoryLabel, 120);
    const safeLocation = sanitizeSheetCell_(data.location, 250);
    const safeDescription = sanitizeSheetCell_(data.description, 2000);
    const safeName = sanitizeSheetCell_(data.name || "Anonymous", 120);
    const safeContact = sanitizeSheetCell_(data.contact || "", 120);

    try {
      const sheet = getOrCreateSheet_();
      const tz = "Asia/Manila";
      const now = new Date();
      nowStr = Utilities.formatDate(now, tz, "yyyy-MM-dd hh:mm a");
      refId = generateUniqueRefId_(sheet);
      photoUrl = savePhotoToDrive_(data.photoDataUrl, data.photoName, refId);

      sheet.appendRow([
        nowStr,
        refId,
        "Received",
        "Barangay Action Desk",
        "Natanggap na ang inyong ulat at nakapila para sa inspeksyon. / Received and queued for review.",
        nowStr,
        safeCategory,
        safeLocation,
        safeDescription,
        safeName,
        safeContact,
        photoUrl,
        "YES"
      ]);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      try {
        MailApp.sendEmail({
          to: NOTIFY_EMAIL,
          subject: "[Barangay Poblacion] New Concern " + refId + " — " + String(data.categoryLabel || "").slice(0, 80),
          body: [
            "Reference: " + refId,
            "Category: " + String(data.categoryLabel || "").slice(0, 120),
            "Location: " + String(data.location || "").slice(0, 250),
            "Details: " + String(data.description || "").slice(0, 2000),
            "Resident: " + String(data.name || "Anonymous").slice(0, 120) + " (" + String(data.contact || "No contact").slice(0, 120) + ")",
            photoUrl ? "Photo: " + photoUrl : ""
          ].filter(Boolean).join("\n")
        });
      } catch (mailErr) {}
    }

    return jsonOut_({ ok: true, refId: refId, status: "Received", updatedAt: nowStr });
  } catch (err) {
    return jsonOut_({ ok: false, error: "Unable to process submission." });
  }
}

/**
 * GET handler: public privacy-safe Ticket Status lookup (?action=track&ref=POB-7K3QX9)
 * Returns ONLY status, notes, category, and last updated (never location, name, contact, or photo).
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    if (params.action !== "track" || !params.ref) {
      return jsonOut_({ ok: true, service: "Barangay Poblacion Concern Desk API" });
    }

    const minuteBucket = Math.floor(Date.now() / 60000);
    if (!checkRateLimit_("rl_track_g_" + minuteBucket, RATE_LIMIT_TRACK_PER_MIN, 90)) {
      return jsonOut_({ ok: false, error: "Too many lookup requests. Please wait a minute." });
    }

    const targetRef = String(params.ref || "").trim().toUpperCase();
    if (!/^POB-[A-Z0-9-]{4,16}$/.test(targetRef)) {
      return jsonOut_({ ok: true, found: false });
    }

    const sheet = getOrCreateSheet_();
    const values = sheet.getDataRange().getValues();
    for (let i = values.length - 1; i >= 1; i--) {
      const row = values[i];
      if (String(row[1] || "").trim().toUpperCase() === targetRef) {
        return jsonOut_({
          ok: true,
          found: true,
          ticket: {
            refId: String(row[1] || ""),
            status: String(row[2] || "Received"),
            notes: String(row[4] || ""),
            updatedAt: String(row[5] || row[0] || ""),
            category: String(row[6] || "")
          }
        });
      }
    }
    return jsonOut_({ ok: true, found: false });
  } catch (err) {
    return jsonOut_({ ok: false, error: "Lookup failed." });
  }
}
