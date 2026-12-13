/* =========================================================================
   10. PUBLISHED GOOGLE SHEET (CSV) LOADER WITH AUTOMATIC OFFLINE FALLBACK
   ========================================================================= */
function normalizeSheetUrl(rawUrl) {
  const s = String(rawUrl || "").trim();
  if (!s || /^PASTE_LINK_HERE$/i.test(s)) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s.replace(/^\/+/, "")}`;
}

function extractDriveFileId(singleUrl) {
  const s = String(singleUrl || "").trim();
  if (!s) return "";
  const fileMatch = s.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/i);
  if (fileMatch && fileMatch[1]) return fileMatch[1];
  const shortDMatch = s.match(/\/d\/([a-zA-Z0-9_-]{10,})/i);
  if (shortDMatch && shortDMatch[1]) return shortDMatch[1];
  const idParamMatch = s.match(/[?&]id=([a-zA-Z0-9_-]{10,})/i);
  if (idParamMatch && idParamMatch[1]) return idParamMatch[1];
  return "";
}

function toDriveThumbnailUrl(rawLink) {
  const text = String(rawLink || "").trim();
  if (!text) return "";
  /* Use the first valid Drive link when multiple are present */
  const parts = text.split(",");
  for (let i = 0; i < parts.length; i++) {
    const fileId = extractDriveFileId(parts[i]);
    if (fileId) {
      return `https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w800`;
    }
  }
  return "";
}

function toDriveThumbnailUrls(rawLinks, maxCount) {
  const text = String(rawLinks || "").trim();
  if (!text) return [];
  const limit = typeof maxCount === "number" && maxCount > 0 ? maxCount : 3;
  const parts = text.split(",");
  const urls = [];
  const seen = new Set();
  for (let i = 0; i < parts.length && urls.length < limit; i++) {
    const fileId = extractDriveFileId(parts[i]);
    if (!fileId || seen.has(fileId)) continue;
    seen.add(fileId);
    urls.push(`https://drive.google.com/thumbnail?id=${encodeURIComponent(fileId)}&sz=w800`);
  }
  return urls;
}

function parseSheetDate(rawStr, endOfDayIfDateOnly) {
  const s = String(rawStr || "").trim();
  if (!s) return null;

  /* ISO format: YYYY-MM-DD or YYYY-MM-DD HH:mm:ss */
  const isoMatch = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (isoMatch) {
    const y = parseInt(isoMatch[1], 10);
    const m = parseInt(isoMatch[2], 10) - 1;
    const d = parseInt(isoMatch[3], 10);
    const hasTime = isoMatch[4] !== undefined;
    const hh = hasTime ? parseInt(isoMatch[4], 10) : (endOfDayIfDateOnly ? 23 : 0);
    const mm = hasTime ? parseInt(isoMatch[5], 10) : (endOfDayIfDateOnly ? 59 : 0);
    const ss = hasTime ? parseInt(isoMatch[6] || "0", 10) : (endOfDayIfDateOnly ? 59 : 0);
    const dt = new Date(y, m, d, hh, mm, ss, endOfDayIfDateOnly && !hasTime ? 999 : 0);
    return isNaN(dt.getTime()) ? null : dt;
  }

  /* Google Forms US format: M/D/YYYY or M/D/YYYY H:mm:ss (optional AM/PM) */
  const slashMatch = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?)?/i);
  if (slashMatch) {
    const m = parseInt(slashMatch[1], 10) - 1;
    const d = parseInt(slashMatch[2], 10);
    const y = parseInt(slashMatch[3], 10);
    const hasTime = slashMatch[4] !== undefined;
    let hh = hasTime ? parseInt(slashMatch[4], 10) : (endOfDayIfDateOnly ? 23 : 0);
    const mm = hasTime ? parseInt(slashMatch[5], 10) : (endOfDayIfDateOnly ? 59 : 0);
    const ss = hasTime ? parseInt(slashMatch[6] || "0", 10) : (endOfDayIfDateOnly ? 59 : 0);
    const ampm = slashMatch[7] ? slashMatch[7].toUpperCase() : "";
    if (ampm === "PM" && hh < 12) hh += 12;
    if (ampm === "AM" && hh === 12) hh = 0;
    const dt = new Date(y, m, d, hh, mm, ss, endOfDayIfDateOnly && !hasTime ? 999 : 0);
    return isNaN(dt.getTime()) ? null : dt;
  }

  /* Fallback native parser */
  const parsed = new Date(s);
  if (isNaN(parsed.getTime())) return null;
  if (endOfDayIfDateOnly && !/:/.test(s)) {
    parsed.setHours(23, 59, 59, 999);
  }
  return parsed;
}

function formatBilingualDate(dateObj) {
  const monthsFil = ["Ene", "Peb", "Mar", "Abr", "May", "Hun", "Hul", "Ago", "Set", "Okt", "Nob", "Dis"];
  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const m = dateObj.getMonth();
  const d = String(dateObj.getDate()).padStart(2, "0");
  const y = dateObj.getFullYear();
  return {
    fil: `${monthsFil[m]} ${d}, ${y}`,
    en: `${monthsEn[m]} ${d}, ${y}`
  };
}

function formatBilingualDateTime(dateObj, includeTime) {
  const base = formatBilingualDate(dateObj);
  if (!includeTime) return base;
  let hh = dateObj.getHours();
  const mm = String(dateObj.getMinutes()).padStart(2, "0");
  const ampm = hh >= 12 ? "PM" : "AM";
  hh = hh % 12 || 12;
  const timeStr = `${hh}:${mm} ${ampm}`;
  return {
    fil: `${base.fil} · ${timeStr}`,
    en: `${base.en} · ${timeStr}`
  };
}

function syncLastUpdatedFromAnnouncements() {
  const list = Array.isArray(BARANGAY_CONFIG.announcements) ? BARANGAY_CONFIG.announcements : [];
  let newestMs = 0;
  let newestHasTime = false;

  list.forEach((ann) => {
    if (!ann || !ann.isLive) return;
    let ms = typeof ann.timestampMs === "number" && !isNaN(ann.timestampMs) ? ann.timestampMs : 0;
    let hasTime = Boolean(ann.hasTime);
    if (!ms) {
      const rawDate = (ann.date && (ann.date.en || ann.date.fil)) || "";
      const parsed = parseSheetDate(rawDate, false);
      if (parsed) {
        ms = parsed.getTime();
        hasTime = /:/.test(rawDate);
      }
    }
    if (ms > newestMs) {
      newestMs = ms;
      newestHasTime = hasTime;
    }
  });

  if (newestMs > 0) {
    BARANGAY_CONFIG.lastUpdated = formatBilingualDateTime(new Date(newestMs), newestHasTime);
  }
}

function shouldShowFormRow(rawVal) {
  const s = String(rawVal || "").trim().toLowerCase();
  /* Blank or Yes/Oo/TRUE means show; No/Hindi/FALSE/0 means hide */
  if (!s) return true;
  if (s === "no" || s === "hindi" || s === "false" || s === "0") return false;
  return true;
}

function parseAnnouncementsFormRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return [];

  /* Detect whether the published CSV includes an Email column.
     If it does NOT (recommended privacy-safe filtered sheet tab), rows are
     already filtered server-side inside Google Sheets and need no email check. */
  const hasEmailColumn = rows.some((r) => (
    Object.prototype.hasOwnProperty.call(r, "email_address") ||
    Object.prototype.hasOwnProperty.call(r, "email")
  ));

  const allowedPlainSet = new Set(
    (Array.isArray(ALLOWED_POSTERS) ? ALLOWED_POSTERS : [])
      .map((em) => String(em || "").trim().toLowerCase())
      .filter(Boolean)
  );
  const allowedHashSet = new Set(
    (Array.isArray(ALLOWED_POSTER_HASHES) ? ALLOWED_POSTER_HASHES : [])
      .map((h) => String(h || "").trim().toLowerCase())
      .filter(Boolean)
  );

  if (hasEmailColumn && allowedPlainSet.size === 0 && allowedHashSet.size === 0) {
    return [];
  }

  const now = Date.now();
  const validItems = [];

  rows.forEach((r, idx) => {
    try {
      /* Exact Google Form headers normalized by parseCsv:
         "Timestamp" -> timestamp
         "Email Address" -> email_address (optional if pre-filtered tab omits it)
         "Pamagat / Title" -> pamagat_title
         "Detalye / Details" -> detalye_details
         "Urgent?" -> urgent
         "Expiry date" -> expiry_date
         "Larawan / Photo" -> larawan_photo
         "Show on website?" -> show_on_website */
      const email = pick(r, ["email_address", "email"]).toLowerCase();
      const title = pick(r, ["pamagat_title", "title_fil", "title"]);
      const details = pick(r, ["detalye_details", "body_fil", "summary_fil", "details"]);
      const rawTs = pick(r, ["timestamp", "date"]);

      /* Skip incomplete rows instead of breaking the page */
      if (!title || !details || !rawTs) return;

      if (hasEmailColumn) {
        if (!email) return;
        const isAllowed = allowedPlainSet.has(email) || allowedHashSet.has(sha256Hex(email));
        if (!isAllowed) return;
      }

      /* Optional "Show on website?" moderation column */
      if (!shouldShowFormRow(pick(r, ["show_on_website"]))) return;

      /* Parse Timestamp (skip if invalid) */
      const tsDate = parseSheetDate(rawTs, false);
      if (!tsDate) return;

      /* Hide rows past their Expiry date */
      const rawExpiry = pick(r, ["expiry_date"]);
      let expiryMs = null;
      if (rawExpiry) {
        const expiryDate = parseSheetDate(rawExpiry, true);
        if (expiryDate) {
          expiryMs = expiryDate.getTime();
          if (now > expiryMs) return;
        }
      }

      const isUrgent = toBool(pick(r, ["urgent"]));
      const photoUrl = toDriveThumbnailUrl(pick(r, ["larawan_photo", "photo"]));

      validItems.push({
        id: `form-ann-${idx + 1}`,
        urgent: isUrgent,
        isLive: true,
        timestampMs: tsDate.getTime(),
        hasTime: /:/.test(rawTs),
        expiryMs,
        date: formatBilingualDate(tsDate),
        category: { fil: "Anunsyo", en: "Advisory" },
        title: { fil: title, en: title },
        summary: { fil: details, en: details },
        photoUrl
      });
    } catch (err) {
      /* Skip malformed row safely */
    }
  });

  /* Sort newest first by Timestamp */
  validItems.sort((a, b) => b.timestampMs - a.timestampMs);
  return validItems;
}

function parseCsv(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else if (ch === "\r" && next === "\n") {
        field += "\n";
        i++;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(field.trim());
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""));
  const records = [];
  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    if (!cells.some((c) => c !== "")) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      if (h) obj[h] = cells[idx] !== undefined ? cells[idx] : "";
    });
    records.push(obj);
  }
  return records;
}

function pick(row, keys) {
  for (let i = 0; i < keys.length; i++) {
    const val = row[keys[i]];
    if (val !== undefined && String(val).trim() !== "") return String(val).trim();
  }
  return "";
}

function toBool(val) {
  if (typeof val === "boolean") return val;
  const s = String(val || "").trim().toLowerCase();
  if (s === "true" || s === "yes" || s === "1" || s === "oo" || s === "checked") return true;
  return false;
}

function safeUrl(val, fallback) {
  const s = String(val || "").trim();
  if (!s) return fallback || "";
  if (/^(https?:\/\/|#)/i.test(s)) return s;
  if (/^[a-z0-9.-]+\.[a-z]{2,}\//i.test(s)) return `https://${s}`;
  return fallback || "";
}

function safeTel(val) {
  return String(val || "").replace(/[^0-9+*#-]/g, "");
}

function splitList(val) {
  const s = String(val || "").trim();
  if (!s) return [];
  const sep = s.includes("|") ? "|" : (s.includes("\n") ? "\n" : ";");
  return s.split(sep).map((x) => x.trim()).filter(Boolean);
}

function biPair(filVal, enVal) {
  const f = String(filVal || "").trim();
  const e = String(enVal || "").trim();
  return { fil: f || e, en: e || f };
}

function applySheetTab(tabName, rows) {
  if (!Array.isArray(rows) || rows.length === 0) return false;

  if (tabName === "announcementsForm") {
    const items = parseAnnouncementsFormRows(rows);
    if (items.length) {
      BARANGAY_CONFIG.announcements = items;
      state.liveTabs.Announcements = true;
      return true;
    }
    return false;
  }

  if (tabName === "Settings") {
    const map = {};
    rows.forEach((r) => {
      const k = pick(r, ["key", "setting", "field", "name"]).toLowerCase().replace(/[^a-z0-9]+/g, "_");
      if (k) map[k] = biPair(pick(r, ["value_fil", "fil", "value"]), pick(r, ["value_en", "en", "value"]));
    });
    if (map.barangay_name && map.barangay_name.fil) BARANGAY_CONFIG.barangayName = map.barangay_name.fil;
    if (map.city_province && map.city_province.fil) BARANGAY_CONFIG.cityProvince = map.city_province.fil;
    if (map.barangay_name || map.city_province) {
      document.title = `${BARANGAY_CONFIG.barangayName}, ${BARANGAY_CONFIG.cityProvince} — Official Website`;
    }
    if (map.region && map.region.fil) BARANGAY_CONFIG.region = map.region.fil;
    if (map.last_updated && map.last_updated.fil) BARANGAY_CONFIG.lastUpdated = map.last_updated;
    if (map.barangay_seal_url || map.seal_url) {
      const rawSeal = (map.barangay_seal_url && map.barangay_seal_url.fil) || (map.seal_url && map.seal_url.fil) || "";
      const resolvedSeal = toDriveThumbnailUrl(rawSeal) || safeUrl(rawSeal, "");
      if (resolvedSeal && resolvedSeal !== "#") BARANGAY_CONFIG.sealUrl = resolvedSeal;
    }
    if (map.official_banner || map.alert_banner) {
      BARANGAY_CONFIG.officialBanner = map.official_banner || map.alert_banner;
    }
    if (map.official_banner_alert || map.alert_banner_urgent) {
      BARANGAY_CONFIG.officialBannerAlert = toBool(
        (map.official_banner_alert && map.official_banner_alert.fil) ||
        (map.alert_banner_urgent && map.alert_banner_urgent.fil)
      );
    }
    if (map.hall_address && map.hall_address.fil) BARANGAY_CONFIG.hall.address = map.hall_address;
    if (map.address && map.address.fil && !map.hall_address) BARANGAY_CONFIG.hall.address = map.address;
    if (map.hall_hotline_display && map.hall_hotline_display.fil) BARANGAY_CONFIG.hall.hotlineDisplay = map.hall_hotline_display.fil;
    if (map.hotline && map.hotline.fil && !map.hall_hotline_display) BARANGAY_CONFIG.hall.hotlineDisplay = map.hotline.fil;
    if (map.hall_hotline_tel && map.hall_hotline_tel.fil) BARANGAY_CONFIG.hall.hotlineTel = safeTel(map.hall_hotline_tel.fil);
    if (map.hall_email && map.hall_email.fil) BARANGAY_CONFIG.hall.email = map.hall_email.fil;
    if (map.email && map.email.fil && !map.hall_email) BARANGAY_CONFIG.hall.email = map.email.fil;
    if (map.office_hours && map.office_hours.fil) BARANGAY_CONFIG.hall.officeHours = map.office_hours;
    if (map.holiday_note && map.holiday_note.fil) BARANGAY_CONFIG.hall.holidayNote = map.holiday_note;
    if (map.facebook_name && map.facebook_name.fil) BARANGAY_CONFIG.hall.facebookName = map.facebook_name.fil;
    if (map.facebook_url && map.facebook_url.fil) BARANGAY_CONFIG.hall.facebookUrl = safeUrl(map.facebook_url.fil, "#facebook-placeholder");
    if (map.hall_map_embed_url) BARANGAY_CONFIG.hall.mapEmbedUrl = safeUrl(map.hall_map_embed_url.fil, "");
    if (map.hall_map_directions_url || map.map_directions_url) {
      const dir = (map.hall_map_directions_url && map.hall_map_directions_url.fil) || (map.map_directions_url && map.map_directions_url.fil) || "";
      BARANGAY_CONFIG.hall.mapDirectionsUrl = safeUrl(dir, "");
    }
    if (map.evacuation_map_embed_url) {
      BARANGAY_CONFIG.hall.evacuationMapEmbedUrl = safeUrl(map.evacuation_map_embed_url.fil, "");
    }
    if (map.evacuation_map_directions_url) {
      BARANGAY_CONFIG.hall.evacuationMapDirectionsUrl = safeUrl(map.evacuation_map_directions_url.fil, "");
    }
    if (map.report_api_url) {
      BARANGAY_CONFIG.reportApiUrl = safeUrl(map.report_api_url.fil, "");
    }
    if (map.alert_level && map.alert_level.fil) {
      BARANGAY_CONFIG.emergencyAlert.level = map.alert_level.fil;
    }
    if (map.alert_title && map.alert_title.fil) {
      BARANGAY_CONFIG.emergencyAlert.title = map.alert_title;
    }
    if (map.alert_message && map.alert_message.fil) {
      BARANGAY_CONFIG.emergencyAlert.message = map.alert_message;
    }
    if (map.alert_source && map.alert_source.fil) {
      BARANGAY_CONFIG.emergencyAlert.source = map.alert_source.fil;
    }
    if (map.alert_updated && map.alert_updated.fil) {
      BARANGAY_CONFIG.emergencyAlert.updated = map.alert_updated.fil;
    }
    if (map.open_days && map.open_days.fil) {
      const parsedDays = map.open_days.fil.split(/[,\s;]+/).map((n) => parseInt(n, 10)).filter((n) => !isNaN(n) && n >= 0 && n <= 6);
      if (parsedDays.length) BARANGAY_CONFIG.hallSchedule.openDays = parsedDays;
    }
    if (map.open_hour && map.open_hour.fil) {
      const oh = parseInt(map.open_hour.fil, 10);
      if (!isNaN(oh) && oh >= 0 && oh <= 23) BARANGAY_CONFIG.hallSchedule.openHour = oh;
    }
    if (map.close_hour && map.close_hour.fil) {
      const ch = parseInt(map.close_hour.fil, 10);
      if (!isNaN(ch) && ch >= 1 && ch <= 24) BARANGAY_CONFIG.hallSchedule.closeHour = ch;
    }
    if (map.holiday_dates && map.holiday_dates.fil) {
      BARANGAY_CONFIG.hallSchedule.holidayDates = map.holiday_dates.fil.split(/[,\s;]+/).map((s) => s.trim()).filter(Boolean);
    }
    if (map.dpo_name && map.dpo_name.fil) BARANGAY_CONFIG.dpo.name = map.dpo_name.fil;
    if (map.dpo_email && map.dpo_email.fil) BARANGAY_CONFIG.dpo.email = map.dpo_email.fil;
    if (map.dpo_phone && map.dpo_phone.fil) BARANGAY_CONFIG.dpo.phone = map.dpo_phone.fil;
    if (map.vision && map.vision.fil) BARANGAY_CONFIG.profile.vision = map.vision;
    if (map.mission && map.mission.fil) BARANGAY_CONFIG.profile.mission = map.mission;
    if (map.history && map.history.fil) BARANGAY_CONFIG.profile.history = map.history;
    if (!BARANGAY_CONFIG.profile.facts) BARANGAY_CONFIG.profile.facts = {};
    if (Object.prototype.hasOwnProperty.call(map, "fact_district")) {
      BARANGAY_CONFIG.profile.facts.cityDistrict = map.fact_district;
    }
    if (Object.prototype.hasOwnProperty.call(map, "fact_zip")) {
      BARANGAY_CONFIG.profile.facts.zipCode = (map.fact_zip.fil || map.fact_zip.en || "").trim();
    }
    if (Object.prototype.hasOwnProperty.call(map, "fact_puroks")) {
      BARANGAY_CONFIG.profile.facts.purokCount = map.fact_puroks;
    }
    if (Object.prototype.hasOwnProperty.call(map, "fact_fiesta")) {
      BARANGAY_CONFIG.profile.facts.fiesta = map.fact_fiesta;
    }
    if (!BARANGAY_CONFIG.luponGuide) BARANGAY_CONFIG.luponGuide = { hours: { fil: "", en: "" }, feeNote: { fil: "", en: "" }, steps: [] };
    if (Object.prototype.hasOwnProperty.call(map, "lupon_hours")) {
      BARANGAY_CONFIG.luponGuide.hours = map.lupon_hours;
    }
    if (Object.prototype.hasOwnProperty.call(map, "lupon_fee_note")) {
      BARANGAY_CONFIG.luponGuide.feeNote = map.lupon_fee_note;
    }
    if (Object.keys(map).length > 0) {
      state.liveTabs.Settings = true;
      return true;
    }
    return false;
  }

  if (tabName === "Announcements") {
    const items = rows
      .filter((r) => pick(r, ["title_fil", "title_en", "title"]))
      .map((r, i) => {
        const rawTs = pick(r, ["timestamp", "date_en", "date_fil", "date"]);
        const parsedTs = parseSheetDate(rawTs, false);
        return {
          id: pick(r, ["id"]) || `ann-${i + 1}`,
          urgent: toBool(pick(r, ["urgent", "is_urgent"])),
          isLive: true,
          timestampMs: parsedTs ? parsedTs.getTime() : 0,
          hasTime: /:/.test(rawTs),
          date: biPair(pick(r, ["date_fil", "date"]), pick(r, ["date_en", "date"])),
          category: biPair(pick(r, ["category_fil", "category"]), pick(r, ["category_en", "category"])),
          title: biPair(pick(r, ["title_fil", "title"]), pick(r, ["title_en", "title"])),
          summary: biPair(
            pick(r, ["summary_fil", "body_fil", "description_fil", "summary", "body"]),
            pick(r, ["summary_en", "body_en", "description_en", "summary", "body"])
          ),
          photoUrl: toDriveThumbnailUrl(pick(r, ["larawan_photo", "photo", "photo_url"]))
        };
      });
    if (items.length) {
      if (items.some((it) => it.timestampMs > 0)) {
        items.sort((a, b) => (b.timestampMs || 0) - (a.timestampMs || 0));
      }
      BARANGAY_CONFIG.announcements = items;
      state.liveTabs.Announcements = true;
      return true;
    }
    return false;
  }

  if (tabName === "Hotlines") {
    const items = rows
      .filter((r) => pick(r, ["name_fil", "name_en", "name"]) && pick(r, ["display", "number", "phone", "hotline", "tel"]))
      .map((r, i) => {
        const display = pick(r, ["display", "number", "phone", "hotline", "tel"]);
        return {
          id: pick(r, ["id"]) || `hl-${i + 1}`,
          isRealNational: toBool(pick(r, ["is_real_national", "is_national", "real"])),
          isLive: true,
          name: biPair(pick(r, ["name_fil", "name"]), pick(r, ["name_en", "name"])),
          desc: biPair(
            pick(r, ["desc_fil", "description_fil", "notes_fil", "desc", "description"]),
            pick(r, ["desc_en", "description_en", "notes_en", "desc", "description"])
          ),
          display,
          tel: safeTel(pick(r, ["tel", "dial", "phone", "number", "display"]))
        };
      });
    if (items.length) {
      BARANGAY_CONFIG.hotlines = items;
      state.liveTabs.Hotlines = true;
      return true;
    }
    return false;
  }

  if (tabName === "Officials") {
    const items = rows
      .filter((r) => pick(r, ["name", "full_name"]))
      .map((r) => ({
        name: pick(r, ["name", "full_name"]),
        position: biPair(pick(r, ["position_fil", "role_fil", "position", "role"]), pick(r, ["position_en", "role_en", "position", "role"])),
        committee: biPair(pick(r, ["committee_fil", "committee"]), pick(r, ["committee_en", "committee"])),
        location: biPair(pick(r, ["location_fil", "office_location_fil", "location", "office"]), pick(r, ["location_en", "office_location_en", "location", "office"])),
        officePhone: pick(r, ["office_phone", "phone", "hotline", "contact"]),
        photoUrl: toDriveThumbnailUrl(pick(r, ["photo_url", "photo", "larawan", "image_url"])),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.officials = items;
      state.liveTabs.Officials = true;
      return true;
    }
    return false;
  }

  if (tabName === "Projects") {
    const validStatuses = ["planned", "ongoing", "completed"];
    const validTypes = ["daycare", "road", "drainage", "lights"];
    const items = rows
      .filter((r) => pick(r, ["name_fil", "name_en", "title_fil", "title_en", "name", "title"]))
      .map((r, i) => {
        const st = pick(r, ["status"]).toLowerCase();
        const svg = pick(r, ["svg_type", "type", "icon"]).toLowerCase();
        const progRaw = pick(r, ["progress", "percent", "percentage"]).replace("%", "");
        const prog = Math.max(0, Math.min(100, parseInt(progRaw, 10) || 0));
        return {
          id: pick(r, ["id"]) || `proj-${i + 1}`,
          status: validStatuses.includes(st) ? st : "ongoing",
          progress: prog,
          svgType: validTypes.includes(svg) ? svg : "daycare",
          name: biPair(pick(r, ["name_fil", "title_fil", "name", "title"]), pick(r, ["name_en", "title_en", "name", "title"])),
          description: biPair(
            pick(r, ["description_fil", "body_fil", "summary_fil", "description", "body"]),
            pick(r, ["description_en", "body_en", "summary_en", "description", "body"])
          ),
          startDate: biPair(pick(r, ["start_date_fil", "start_date"]), pick(r, ["start_date_en", "start_date"])),
          targetDate: biPair(pick(r, ["target_date_fil", "end_date_fil", "target_date", "end_date"]), pick(r, ["target_date_en", "end_date_en", "target_date", "end_date"])),
          photoUrls: toDriveThumbnailUrls(pick(r, ["photo_url", "photo_urls", "photos", "photo", "larawan"]), 3),
          isLive: true
        };
      });
    if (items.length) {
      BARANGAY_CONFIG.projects = items;
      state.liveTabs.Projects = true;
      return true;
    }
    return false;
  }

  if (tabName === "Services") {
    const items = rows
      .filter((r) => pick(r, ["title_fil", "title_en", "name_fil", "name_en", "title", "name"]))
      .map((r, i) => {
        const reqFil = splitList(pick(r, ["requirements_fil", "requirements"]));
        const reqEn = splitList(pick(r, ["requirements_en", "requirements"]));
        return {
          id: pick(r, ["id"]) || `srv-${i + 1}`,
          keywords: pick(r, ["keywords", "tags"]),
          title: biPair(pick(r, ["title_fil", "name_fil", "title", "name"]), pick(r, ["title_en", "name_en", "title", "name"])),
          summary: biPair(
            pick(r, ["summary_fil", "description_fil", "body_fil", "summary", "description"]),
            pick(r, ["summary_en", "description_en", "body_en", "summary", "description"])
          ),
          requirements: {
            fil: reqFil.length ? reqFil : reqEn,
            en: reqEn.length ? reqEn : reqFil
          },
          fee: biPair(pick(r, ["fee_fil", "fee"]), pick(r, ["fee_en", "fee"])),
          processingTime: biPair(pick(r, ["processing_time_fil", "time_fil", "processing_time", "time"]), pick(r, ["processing_time_en", "time_en", "processing_time", "time"])),
          whereToGo: biPair(pick(r, ["where_to_go_fil", "location_fil", "where_to_go", "location"]), pick(r, ["where_to_go_en", "location_en", "where_to_go", "location"])),
          isLive: true
        };
      });
    if (items.length) {
      BARANGAY_CONFIG.services = items;
      state.liveTabs.Services = true;
      return true;
    }
    return false;
  }

  if (tabName === "Facilities") {
    const items = rows
      .filter((r) => pick(r, ["name_fil", "name_en", "title_fil", "title_en", "name", "title"]))
      .map((r, i) => {
        const hl = pick(r, ["hotline_display", "hotline", "phone", "number"]);
        return {
          id: pick(r, ["id"]) || `fac-${i + 1}`,
          name: biPair(pick(r, ["name_fil", "title_fil", "name", "title"]), pick(r, ["name_en", "title_en", "name", "title"])),
          address: biPair(pick(r, ["address_fil", "address"]), pick(r, ["address_en", "address"])),
          hotlineDisplay: hl,
          hotlineTel: safeTel(pick(r, ["hotline_tel", "tel", "hotline_display", "hotline", "phone"])),
          hours: biPair(pick(r, ["hours_fil", "operating_hours_fil", "hours", "operating_hours"]), pick(r, ["hours_en", "operating_hours_en", "hours", "operating_hours"])),
          notes: biPair(pick(r, ["notes_fil", "description_fil", "notes", "description"]), pick(r, ["notes_en", "description_en", "notes", "description"])),
          mapEmbedUrl: safeUrl(pick(r, ["map_embed_url", "map_url", "map"]), ""),
          mapDirectionsUrl: safeUrl(pick(r, ["map_directions_url", "directions_url", "google_maps_link"]), ""),
          photoUrl: toDriveThumbnailUrl(pick(r, ["photo_url", "photo", "larawan", "image_url"])),
          isLive: true
        };
      });
    if (items.length) {
      BARANGAY_CONFIG.facilities = items;
      state.liveTabs.Facilities = true;
      return true;
    }
    return false;
  }

  if (tabName === "Programs") {
    const items = rows
      .filter((r) => pick(r, ["title_fil", "title_en", "name_fil", "name_en", "title", "name"]))
      .map((r) => ({
        title: biPair(pick(r, ["title_fil", "name_fil", "title", "name"]), pick(r, ["title_en", "name_en", "title", "name"])),
        offers: biPair(pick(r, ["offers_fil", "description_fil", "offers", "description"]), pick(r, ["offers_en", "description_en", "offers", "description"])),
        approach: biPair(pick(r, ["approach_fil", "who_to_approach_fil", "contact_fil", "approach", "contact"]), pick(r, ["approach_en", "who_to_approach_en", "contact_en", "approach", "contact"])),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.programs = items;
      state.liveTabs.Programs = true;
      return true;
    }
    return false;
  }

  if (tabName === "Events") {
    const now = Date.now();
    let hasValidRow = false;
    const upcoming = [];
    rows.forEach((r, i) => {
      const rawDate = pick(r, ["date", "event_date"]);
      const titleFil = pick(r, ["title_fil", "title", "name_fil", "name"]);
      const titleEn = pick(r, ["title_en", "title", "name_en", "name"]);
      if (!rawDate || (!titleFil && !titleEn)) return;
      const endDt = parseSheetDate(rawDate, true);
      if (!endDt) return;
      hasValidRow = true;
      if (endDt.getTime() < now) return;
      upcoming.push({
        id: pick(r, ["id"]) || `evt-${i + 1}`,
        date: rawDate,
        eventEndMs: endDt.getTime(),
        time: pick(r, ["time", "event_time", "oras"]),
        title: biPair(titleFil, titleEn),
        location: biPair(pick(r, ["location_fil", "location", "lugar"]), pick(r, ["location_en", "location", "lugar"])),
        details: biPair(pick(r, ["details_fil", "details", "description_fil", "description"]), pick(r, ["details_en", "details", "description_en", "description"])),
        isLive: true
      });
    });
    if (hasValidRow) {
      BARANGAY_CONFIG.events = upcoming;
      state.liveTabs.Events = true;
      return true;
    }
    return false;
  }

  if (tabName === "Downloads") {
    const items = rows
      .filter((r) => pick(r, ["title", "title_fil", "title_en", "name"]) && pick(r, ["file_url", "url", "link", "file"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `dl-${i + 1}`,
        title: biPair(pick(r, ["title_fil", "title", "name_fil", "name"]), pick(r, ["title_en", "title", "name_en", "name"])),
        description: biPair(pick(r, ["description_fil", "description", "details_fil", "details"]), pick(r, ["description_en", "description", "details_en", "details"])),
        fileUrl: safeUrl(pick(r, ["file_url", "url", "link", "file"]), "#download-placeholder"),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.downloads = items;
      state.liveTabs.Downloads = true;
      return true;
    }
    return false;
  }

  if (tabName === "Transparency") {
    const items = rows
      .filter((r) => pick(r, ["title_fil", "title_en", "title", "document_title"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `tr-${i + 1}`,
        category: pick(r, ["category", "bfdp_category"]).toLowerCase(),
        type: biPair(pick(r, ["type_fil", "category_fil", "type", "category"]), pick(r, ["type_en", "category_en", "type", "category"])),
        title: biPair(pick(r, ["title_fil", "title", "document_title"]), pick(r, ["title_en", "title", "document_title"])),
        period: biPair(pick(r, ["period_fil", "period", "quarter", "year"]), pick(r, ["period_en", "period", "quarter", "year"])),
        amount: pick(r, ["amount", "budget", "abc"]),
        summary: biPair(
          pick(r, ["summary_fil", "description_fil", "details_fil", "summary", "description"]),
          pick(r, ["summary_en", "description_en", "details_en", "summary", "description"])
        ),
        fileUrl: safeUrl(pick(r, ["file_url", "pdf_url", "url", "link", "document_url"]), ""),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.transparency = items;
      state.liveTabs.Transparency = true;
      return true;
    }
    return false;
  }

  if (tabName === "Evacuation") {
    const items = rows
      .filter((r) => pick(r, ["name_fil", "name_en", "name", "title"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `evac-${i + 1}`,
        name: biPair(pick(r, ["name_fil", "title_fil", "name", "title"]), pick(r, ["name_en", "title_en", "name", "title"])),
        address: biPair(pick(r, ["address_fil", "location_fil", "address", "location"]), pick(r, ["address_en", "location_en", "address", "location"])),
        capacity: biPair(pick(r, ["capacity_fil", "capacity"]), pick(r, ["capacity_en", "capacity"])),
        notes: biPair(pick(r, ["notes_fil", "details_fil", "notes", "details"]), pick(r, ["notes_en", "details_en", "notes", "details"])),
        status: pick(r, ["status"]) || "standby",
        mapDirectionsUrl: safeUrl(pick(r, ["map_directions_url", "directions_url", "google_maps_link", "map_url"]), ""),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.evacuationCenters = items;
      state.liveTabs.Evacuation = true;
      return true;
    }
    return false;
  }

  if (tabName === "Charter") {
    const items = rows
      .filter((r) => pick(r, ["client_action_fil", "client_action_en", "client_action", "agency_action_fil", "agency_action"]))
      .map((r, i) => ({
        step: pick(r, ["step", "step_no", "number"]) || String(i + 1),
        clientAction: biPair(pick(r, ["client_action_fil", "client_fil", "client_action"]), pick(r, ["client_action_en", "client_en", "client_action"])),
        agencyAction: biPair(pick(r, ["agency_action_fil", "agency_fil", "agency_action"]), pick(r, ["agency_action_en", "agency_en", "agency_action"])),
        time: biPair(pick(r, ["time_fil", "duration_fil", "time", "duration"]), pick(r, ["time_en", "duration_en", "time", "duration"])),
        desk: biPair(pick(r, ["desk_fil", "office_fil", "desk", "office"]), pick(r, ["desk_en", "office_en", "desk", "office"])),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.citizensCharter = items;
      state.liveTabs.Charter = true;
      return true;
    }
    return false;
  }

  if (tabName === "Ordinances") {
    const items = rows
      .filter((r) => pick(r, ["title_fil", "title_en", "title"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `ord-${i + 1}`,
        code: pick(r, ["code", "ordinance_no", "number"]),
        year: pick(r, ["year"]),
        topic: pick(r, ["topic", "category"]),
        title: biPair(pick(r, ["title_fil", "title"]), pick(r, ["title_en", "title"])),
        summary: biPair(pick(r, ["summary_fil", "description_fil", "summary", "description"]), pick(r, ["summary_en", "description_en", "summary", "description"])),
        penalty: biPair(pick(r, ["penalty_fil", "penalty"]), pick(r, ["penalty_en", "penalty"])),
        fileUrl: safeUrl(pick(r, ["file_url", "pdf_url", "url", "link"]), ""),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.ordinances = items;
      state.liveTabs.Ordinances = true;
      return true;
    }
    return false;
  }

  if (tabName === "GarbageSchedule") {
    const items = rows
      .filter((r) => pick(r, ["purok", "area", "zone", "name"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `garb-${i + 1}`,
        purok: pick(r, ["purok", "area", "zone", "name"]),
        bioDays: biPair(pick(r, ["bio_days_fil", "bio_fil", "bio_days", "biodegradable"]), pick(r, ["bio_days_en", "bio_en", "bio_days", "biodegradable"])),
        nonBioDays: biPair(pick(r, ["non_bio_days_fil", "non_bio_fil", "non_bio_days", "non_biodegradable"]), pick(r, ["non_bio_days_en", "non_bio_en", "non_bio_days", "non_biodegradable"])),
        recyclableDays: biPair(pick(r, ["recyclable_days_fil", "recyclable_fil", "recyclable_days", "recyclables"]), pick(r, ["recyclable_days_en", "recyclable_en", "recyclable_days", "recyclables"])),
        time: pick(r, ["time", "collection_time", "oras"]),
        sweeping: biPair(pick(r, ["sweeping_fil", "street_sweeping_fil", "sweeping"]), pick(r, ["sweeping_en", "street_sweeping_en", "sweeping"])),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.garbageSchedule = items;
      state.liveTabs.GarbageSchedule = true;
      return true;
    }
    return false;
  }

  if (tabName === "Puroks") {
    const items = rows
      .filter((r) => pick(r, ["name", "purok"]))
      .map((r, i) => ({
        id: pick(r, ["id"]) || `prk-${i + 1}`,
        name: pick(r, ["name", "purok"]),
        coverage: biPair(pick(r, ["coverage_fil", "streets_fil", "coverage", "streets"]), pick(r, ["coverage_en", "streets_en", "coverage", "streets"])),
        leader: pick(r, ["leader", "coordinator", "kagawad"]),
        desk: biPair(pick(r, ["desk_fil", "outpost_fil", "desk", "outpost"]), pick(r, ["desk_en", "outpost_en", "desk", "outpost"])),
        isLive: true
      }));
    if (items.length) {
      BARANGAY_CONFIG.puroks = items;
      state.liveTabs.Puroks = true;
      return true;
    }
    return false;
  }

  if (tabName === "TicketStatus") {
    const items = rows
      .filter((r) => pick(r, ["ref_id", "reference", "ticket_id"]))
      .map((r) => ({
        refId: pick(r, ["ref_id", "reference", "ticket_id"]).toUpperCase(),
        status: pick(r, ["status"]) || "Received",
        notes: pick(r, ["notes", "public_notes", "remarks"]),
        updatedAt: pick(r, ["updated_at", "last_updated", "timestamp"]),
        category: pick(r, ["category", "category_label"])
      }));
    if (items.length) {
      BARANGAY_CONFIG.ticketStatuses = items;
      state.liveTabs.TicketStatus = true;
      return true;
    }
    return false;
  }

  return false;
}

const OPTIONAL_SHEET_TABS = new Set([
  "Transparency",
  "Evacuation",
  "Charter",
  "Ordinances",
  "GarbageSchedule",
  "Puroks"
]);

function isOptionalTabEnabled(tabName) {
  if (!OPTIONAL_SHEET_TABS.has(tabName)) return true;
  return normalizeSheetUrl(SHEET_URLS[tabName]) !== "";
}

async function fetchCsvFromUrl(url, timeoutMs) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(url, {
      signal: controller ? controller.signal : undefined,
      cache: "no-store"
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (!text.trim()) return [];
    /* Guard against Google returning an HTML sign-in page instead of CSV */
    if (text.trim().startsWith("<")) throw new Error("Published URL returned HTML instead of CSV");
    return parseCsv(text);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

const SHEET_CACHE_KEY = "brgy_poblacion_sheet_cache_v6";

function hasConfiguredSheetUrls() {
  return Object.values(SHEET_URLS).some((raw) => normalizeSheetUrl(raw) !== "");
}

function loadCachedSheetData() {
  try {
    const raw = localStorage.getItem(SHEET_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.v !== 6 || !parsed.sections || typeof parsed.sections !== "object") {
      return false;
    }
    const s = parsed.sections;
    const now = Date.now();
    let restoredAny = false;

    if (parsed.liveTabs && typeof parsed.liveTabs === "object") {
      state.liveTabs = Object.assign({}, parsed.liveTabs);
    }

    if (typeof s.barangayName === "string" && s.barangayName) {
      BARANGAY_CONFIG.barangayName = s.barangayName;
      restoredAny = true;
    }
    if (typeof s.cityProvince === "string" && s.cityProvince) {
      BARANGAY_CONFIG.cityProvince = s.cityProvince;
      restoredAny = true;
    }
    if (typeof s.region === "string" && s.region) {
      BARANGAY_CONFIG.region = s.region;
    }
    if (typeof s.sealUrl === "string" && s.sealUrl.trim()) {
      BARANGAY_CONFIG.sealUrl = s.sealUrl;
    }
    if (typeof s.reportApiUrl === "string") {
      BARANGAY_CONFIG.reportApiUrl = s.reportApiUrl;
    }
    if (s.lastUpdated && typeof s.lastUpdated === "object" && (s.lastUpdated.fil || s.lastUpdated.en)) {
      BARANGAY_CONFIG.lastUpdated = s.lastUpdated;
    }
    if (s.officialBanner && typeof s.officialBanner === "object") {
      BARANGAY_CONFIG.officialBanner = s.officialBanner;
    }
    if (typeof s.officialBannerAlert === "boolean") {
      BARANGAY_CONFIG.officialBannerAlert = s.officialBannerAlert;
    }
    if (s.emergencyAlert && typeof s.emergencyAlert === "object") {
      BARANGAY_CONFIG.emergencyAlert = Object.assign({}, BARANGAY_CONFIG.emergencyAlert, s.emergencyAlert);
    }
    if (s.hallSchedule && typeof s.hallSchedule === "object") {
      BARANGAY_CONFIG.hallSchedule = Object.assign({}, BARANGAY_CONFIG.hallSchedule, s.hallSchedule);
    }
    if (s.dpo && typeof s.dpo === "object") {
      BARANGAY_CONFIG.dpo = Object.assign({}, BARANGAY_CONFIG.dpo, s.dpo);
    }
    if (s.profile && typeof s.profile === "object") {
      BARANGAY_CONFIG.profile = Object.assign({}, BARANGAY_CONFIG.profile, s.profile);
      if (s.profile.facts && typeof s.profile.facts === "object") {
        BARANGAY_CONFIG.profile.facts = Object.assign({}, BARANGAY_CONFIG.profile.facts, s.profile.facts);
      }
    }
    if (s.luponGuide && typeof s.luponGuide === "object") {
      BARANGAY_CONFIG.luponGuide = Object.assign({}, BARANGAY_CONFIG.luponGuide, s.luponGuide);
    }
    if (s.hall && typeof s.hall === "object") {
      BARANGAY_CONFIG.hall = Object.assign({}, BARANGAY_CONFIG.hall, s.hall);
      restoredAny = true;
    }
    if (Array.isArray(s.announcements) && s.announcements.length > 0) {
      const activeAnns = s.announcements.filter((ann) => !(ann && ann.expiryMs && now > ann.expiryMs));
      if (activeAnns.length > 0) {
        BARANGAY_CONFIG.announcements = activeAnns;
        restoredAny = true;
      }
    }
    if (Array.isArray(s.hotlines) && s.hotlines.length > 0) {
      BARANGAY_CONFIG.hotlines = s.hotlines;
      restoredAny = true;
    }
    if (Array.isArray(s.officials) && s.officials.length > 0) {
      BARANGAY_CONFIG.officials = s.officials;
      restoredAny = true;
    }
    if (Array.isArray(s.projects) && s.projects.length > 0) {
      BARANGAY_CONFIG.projects = s.projects;
      restoredAny = true;
    }
    if (Array.isArray(s.services) && s.services.length > 0) {
      BARANGAY_CONFIG.services = s.services;
      restoredAny = true;
    }
    if (Array.isArray(s.facilities) && s.facilities.length > 0) {
      BARANGAY_CONFIG.facilities = s.facilities;
      restoredAny = true;
    }
    if (Array.isArray(s.programs) && s.programs.length > 0) {
      BARANGAY_CONFIG.programs = s.programs;
      restoredAny = true;
    }
    if (Array.isArray(s.events)) {
      const activeEvents = s.events.filter((ev) => {
        if (!ev) return false;
        const endDt = ev.eventEndMs ? new Date(ev.eventEndMs) : parseSheetDate(ev.date, true);
        return endDt && endDt.getTime() >= now;
      });
      if (activeEvents.length > 0) {
        BARANGAY_CONFIG.events = activeEvents;
        restoredAny = true;
      }
    }
    if (Array.isArray(s.downloads) && s.downloads.length > 0) {
      BARANGAY_CONFIG.downloads = s.downloads;
      restoredAny = true;
    }
    if (Array.isArray(s.transparency) && s.transparency.length > 0) {
      BARANGAY_CONFIG.transparency = s.transparency;
      restoredAny = true;
    }
    if (Array.isArray(s.evacuationCenters) && s.evacuationCenters.length > 0) {
      BARANGAY_CONFIG.evacuationCenters = s.evacuationCenters;
      restoredAny = true;
    }
    if (Array.isArray(s.citizensCharter) && s.citizensCharter.length > 0) {
      BARANGAY_CONFIG.citizensCharter = s.citizensCharter;
      restoredAny = true;
    }
    if (Array.isArray(s.ordinances) && s.ordinances.length > 0) {
      BARANGAY_CONFIG.ordinances = s.ordinances;
      restoredAny = true;
    }
    if (Array.isArray(s.garbageSchedule) && s.garbageSchedule.length > 0) {
      BARANGAY_CONFIG.garbageSchedule = s.garbageSchedule;
      restoredAny = true;
    }
    if (Array.isArray(s.puroks) && s.puroks.length > 0) {
      BARANGAY_CONFIG.puroks = s.puroks;
      restoredAny = true;
    }
    if (Array.isArray(s.ticketStatuses) && s.ticketStatuses.length > 0) {
      BARANGAY_CONFIG.ticketStatuses = s.ticketStatuses;
    }

    if (restoredAny) {
      document.title = `${BARANGAY_CONFIG.barangayName}, ${BARANGAY_CONFIG.cityProvince} — Official Website`;
      state.hasCachedData = true;
    }
    return restoredAny;
  } catch (e) {
    return false;
  }
}

function saveCachedSheetData() {
  try {
    const snapshot = {
      v: 6,
      savedAt: Date.now(),
      liveTabs: state.liveTabs,
      sections: {
        barangayName: BARANGAY_CONFIG.barangayName,
        cityProvince: BARANGAY_CONFIG.cityProvince,
        region: BARANGAY_CONFIG.region,
        sealUrl: BARANGAY_CONFIG.sealUrl,
        reportApiUrl: BARANGAY_CONFIG.reportApiUrl,
        lastUpdated: BARANGAY_CONFIG.lastUpdated,
        officialBanner: BARANGAY_CONFIG.officialBanner,
        officialBannerAlert: BARANGAY_CONFIG.officialBannerAlert,
        emergencyAlert: BARANGAY_CONFIG.emergencyAlert,
        hallSchedule: BARANGAY_CONFIG.hallSchedule,
        dpo: BARANGAY_CONFIG.dpo,
        profile: BARANGAY_CONFIG.profile,
        luponGuide: BARANGAY_CONFIG.luponGuide,
        hall: BARANGAY_CONFIG.hall,
        announcements: BARANGAY_CONFIG.announcements,
        hotlines: BARANGAY_CONFIG.hotlines,
        officials: BARANGAY_CONFIG.officials,
        projects: BARANGAY_CONFIG.projects,
        services: BARANGAY_CONFIG.services,
        facilities: BARANGAY_CONFIG.facilities,
        programs: BARANGAY_CONFIG.programs,
        events: BARANGAY_CONFIG.events,
        downloads: BARANGAY_CONFIG.downloads,
        transparency: BARANGAY_CONFIG.transparency,
        evacuationCenters: BARANGAY_CONFIG.evacuationCenters,
        citizensCharter: BARANGAY_CONFIG.citizensCharter,
        ordinances: BARANGAY_CONFIG.ordinances,
        garbageSchedule: BARANGAY_CONFIG.garbageSchedule,
        puroks: BARANGAY_CONFIG.puroks,
        ticketStatuses: BARANGAY_CONFIG.ticketStatuses
      }
    };
    localStorage.setItem(SHEET_CACHE_KEY, JSON.stringify(snapshot));
    state.hasCachedData = true;
  } catch (e) {
    /* Ignore storage quota or private browsing errors */
  }
}

async function loadFromGoogleSheets() {
  const formUrl = normalizeSheetUrl(SHEET_URLS.announcementsForm);
  const legacyAnnUrl = normalizeSheetUrl(SHEET_URLS.Announcements);
  const otherTabs = Object.entries(SHEET_URLS)
    .filter(([tab]) => tab !== "announcementsForm" && tab !== "Announcements")
    .map(([tab, rawUrl]) => ({ tab, url: normalizeSheetUrl(rawUrl) }))
    .filter((entry) => entry.url !== "");

  const hasAnnSource = Boolean(formUrl || legacyAnnUrl);
  const totalExpectedSections = otherTabs.length + (hasAnnSource ? 1 : 0);

  if (totalExpectedSections === 0) {
    state.isInitialLoading = false;
    state.dataStatus = "offline";
    syncLastUpdatedFromAnnouncements();
    renderAll();
    return;
  }

  state.dataStatus = "loading";
  let loadedSections = 0;

  /* Fetch announcements sources + all other configured tabs in parallel */
  const tasks = otherTabs.map(({ tab, url }) =>
    fetchCsvFromUrl(url, 8000).then((rows) => ({ tab, rows }))
  );
  if (formUrl) {
    tasks.push(fetchCsvFromUrl(formUrl, 8000).then((rows) => ({ tab: "announcementsForm", rows })));
  }
  if (legacyAnnUrl) {
    tasks.push(fetchCsvFromUrl(legacyAnnUrl, 8000).then((rows) => ({ tab: "Announcements", rows })));
  }

  const results = await Promise.allSettled(tasks);
  const fulfilledMap = {};
  results.forEach((result) => {
    if (result.status === "fulfilled") {
      fulfilledMap[result.value.tab] = result.value.rows;
    }
  });

  /* Announcements priority chain: announcementsForm -> Announcements -> cached / BARANGAY_CONFIG */
  if (hasAnnSource) {
    let annLoaded = false;
    if (fulfilledMap.announcementsForm) {
      annLoaded = applySheetTab("announcementsForm", fulfilledMap.announcementsForm);
    }
    if (!annLoaded && fulfilledMap.Announcements) {
      annLoaded = applySheetTab("Announcements", fulfilledMap.Announcements);
    }
    if (annLoaded) loadedSections++;
  }

  /* Apply remaining sections */
  otherTabs.forEach(({ tab }) => {
    if (fulfilledMap[tab] && applySheetTab(tab, fulfilledMap[tab])) {
      loadedSections++;
    }
  });

  state.isInitialLoading = false;
  syncLastUpdatedFromAnnouncements();

  if (loadedSections > 0) {
    saveCachedSheetData();
  }

  if (loadedSections === totalExpectedSections) {
    state.dataStatus = "live";
  } else if (loadedSections > 0) {
    state.dataStatus = "partial";
  } else {
    state.dataStatus = "offline";
  }

  renderAll();
  if (state.subSection && state.subSection.startsWith("announcement-")) {
    handlePostRenderScroll(state.activeView, state.subSection);
  }
}
