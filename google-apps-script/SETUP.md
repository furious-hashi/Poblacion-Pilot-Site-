# Barangay Poblacion Concern Desk & CMS Setup Guide

## 1. Enable Live Concern Reporting & Ticket Tracker ($0 / Free)
1. Open your Barangay Poblacion Google Sheet.
2. Go to **Extensions → Apps Script**.
3. Copy the entire contents of `ConcernDesk.gs` and paste it into `Code.gs`.
4. *(Optional)* Set `NOTIFY_EMAIL` to your Barangay Action Desk email.
5. *(Required for photo uploads)* Create a private Google Drive folder, copy its Folder ID from the URL (`drive.google.com/drive/folders/<FOLDER_ID>`), and paste it into `PHOTO_FOLDER_ID`. If left blank, uploaded photos are safely skipped (never saved to your Drive root).
6. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
7. Copy the generated Web App URL (`https://script.google.com/macros/s/.../exec`).
8. Paste that URL into either:
   - Your **Settings** Google Sheet tab as key `report_api_url`, **OR**
   - `const REPORT_API_URL = "..."` in `assets/config.js`.

**Built-in protections:** `ConcernDesk.gs` generates random non-sequential reference IDs (e.g. `POB-7K3QX9`), wraps writes in `LockService`, sanitizes formula prefixes (`=`, `+`, `-`, `@`), validates a hidden honeypot field, applies `CacheService` rate limits, and returns **only** `status`, `notes`, `category`, and `updatedAt` in public ticket lookups (never exposing `location`, resident name, contact, or photo links).

---

## 2. Optional Google Sheet Tabs Supported by the Portal
Optional sections (`Transparency`, `Evacuation`, `Charter`, `Ordinances`, `GarbageSchedule`, `Puroks`) stay **automatically hidden** from menus, pages, and site search until you publish their CSV tab (**File → Share → Publish to web → CSV**) and paste the URL into `SHEET_URLS` in `assets/config.js`:

| Tab Name | Recommended Columns |
| :--- | :--- |
| **Transparency** | `id`, `category` (`budget`/`utilization`/`funds`/`procurement`/`sk`), `type_fil`, `type_en`, `title_fil`, `title_en`, `period_fil`, `period_en`, `amount`, `summary_fil`, `summary_en`, `file_url` |
| **Ordinances** | `id`, `code`, `year`, `topic`, `title_fil`, `title_en`, `summary_fil`, `summary_en`, `penalty_fil`, `penalty_en`, `file_url` |
| **GarbageSchedule** | `id`, `purok`, `bio_days_fil`, `bio_days_en`, `non_bio_days_fil`, `non_bio_days_en`, `recyclable_days_fil`, `recyclable_days_en`, `time`, `sweeping_fil`, `sweeping_en` |
| **Puroks** | `id`, `name`, `coverage_fil`, `coverage_en`, `leader`, `desk_fil`, `desk_en` |
| **Evacuation** | `id`, `name_fil`, `name_en`, `address_fil`, `address_en`, `capacity_fil`, `capacity_en`, `notes_fil`, `notes_en`, `status` (`standby`/`open`/`near_full`/`full`), `map_directions_url` |
| **Charter** | `step`, `client_action_fil`, `client_action_en`, `agency_action_fil`, `agency_action_en`, `time_fil`, `time_en`, `desk_fil`, `desk_en` |
| **TicketStatus** *(optional CSV fallback)* | `ref_id`, `status`, `notes`, `updated_at`, `category` |

---

## 3. Supported `Settings` Tab Keys
* `report_api_url` — Deployed Apps Script Web App URL for live Concern submission & tracking.
* `barangay_seal_url` — Google Drive / hosted image URL for the official Barangay seal.
* `hotline` / `hotline_tel`, `email`, `address` (`value_fil` / `value_en`), `office_hours` — Verified Barangay Hall contact info.
* `alert_level` — `normal` (hidden), `advisory`, `flood_watch`, `signal_1`, `signal_2`, `signal_3`, or `evacuation`.
* `alert_title` (`value_fil` / `value_en`), `alert_message` (`value_fil` / `value_en`), `alert_source`, `alert_updated` — Controls the live Emergency Alert Banner.
* `open_days` (e.g. `1,2,3,4,5`), `open_hour` (e.g. `8`), `close_hour` (e.g. `17`), `holiday_dates` (comma-separated `YYYY-MM-DD`) — Controls the live PH-time Open/Closed status badge.
* `dpo_name`, `dpo_email`, `dpo_phone` — Data Protection Officer contact shown in the RA 10173 Data Privacy & FOI modal.
* `vision`, `mission`, `history` (`value_fil` / `value_en`) — Updates the Barangay Profile section.
* `fact_district`, `fact_zip`, `fact_puroks`, `fact_fiesta` — Updates the Barangay Profile quick facts (blank facts are automatically hidden).
* `lupon_hours`, `lupon_fee_note` (`value_fil` / `value_en`) — Updates the Katarungang Pambarangay (Lupong Tagapamayapa) filing hours and fee note.

---

## 4. Privacy-Safe `Announcements_Public` Tab Using `QUERY` (Excludes Email Address)
Instead of publishing your raw Google Form Responses tab (which contains staff `Email Address` values in the public CSV), create a filtered public tab:

1. **Check your Form Responses columns** (usually on `'Form Responses 1'`):
   - `A` = Timestamp
   - `B` = Email Address *(private — we will filter on this, then exclude it)*
   - `C` = Pamagat / Title
   - `D` = Detalye / Details
   - `E` = Urgent?
   - `F` = Expiry date
   - `G` = Larawan / Photo
   - `H` = Show on website? *(optional moderation column)*
2. **Create a new tab** in the same spreadsheet and name it **`Announcements_Public`**.
3. **Paste this formula into cell `A1`** of `Announcements_Public` (replace the sample emails with your real authorized staff emails separated by `|`, all lowercase):
   ```excel
   =QUERY('Form Responses 1'!A:H, "SELECT A, C, D, E, F, G, H WHERE lower(B) matches 'staff1@gmail.com|staff2@gmail.com' AND C IS NOT NULL", 1)
   ```
   - *(Tip: If your form has no Column H, change `A:H` to `A:G` and omit `H` from `SELECT`.)*
   - *(Tip: To manage authorized emails in a separate private `Staff_Allowlist` tab instead of hardcoding them in the formula, list one lowercase email per row in `Staff_Allowlist!A2:A` and use:)*
     ```excel
     =QUERY('Form Responses 1'!A:H, "SELECT A, C, D, E, F, G, H WHERE lower(B) matches '" & TEXTJOIN("|", TRUE, Staff_Allowlist!A2:A) & "' AND C IS NOT NULL", 1)
     ```
4. **Verify** that `Announcements_Public` shows the approved announcements and has **no Email Address column**.
5. **Publish ONLY `Announcements_Public` as CSV:**
   - Go to **File → Share → Publish to web**.
   - Under **Link**, choose **`Announcements_Public`** and **`Comma-separated values (.csv)`** → click **Publish** and copy the CSV URL.
   - *(Important)* Stop publishing the raw `'Form Responses 1'` tab so staff emails are never publicly downloadable.
6. **Paste the new CSV URL** into `SHEET_URLS.announcementsForm` in `assets/config.js` (you can also clear `ALLOWED_POSTER_HASHES` to `[]` once switched over, because the site automatically trusts pre-filtered tabs that omit the Email Address column).

