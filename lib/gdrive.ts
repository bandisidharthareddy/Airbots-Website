/**
 * Google Drive / Google Sheets Cloud Database Connector for Airbots Foundry
 * 
 * Supports connecting the Airbots Foundry website directly to the Club's Gmail Google Drive / Sheets.
 * 
 * Integration Modes:
 * 1. Apps Script Webhook (Recommended): A lightweight Google Apps Script deployed in the Club Google Drive
 *    under the club Gmail account (e.g. airbots@vnrvjiet.in). Set GDRIVE_DATABASE_URL in .env.local.
 * 2. Service Account: Google Cloud Console service account credentials with Drive/Sheets API enabled.
 */

export interface GDriveSyncStatus {
  enabled: boolean;
  mode: "APPS_SCRIPT" | "SERVICE_ACCOUNT" | "LOCAL_FALLBACK";
  endpointConfigured: boolean;
  lastSync?: string;
  folderId?: string;
  sheetUrl?: string;
}

export const APPS_SCRIPT_TEMPLATE = `/**
 * Airbots Robotics Foundry - Google Drive Database Bridge
 * Paste this into Google Sheets > Extensions > Apps Script in the Club Gmail account.
 * Deploy as: Web App (Execute as: Me, Who has access: Anyone)
 */

function doGet(e) {
  var action = e.parameter.action || "all";
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (action === "applications") {
    var sheet = getOrCreateSheet(ss, "Cadre_Applications", [
      "id", "fullName", "studentId", "email", "domain", "statement", "status", "created_at", "reviewed_by"
    ]);
    return jsonResponse({ applications: sheetToJson(sheet) });
  }
  
  if (action === "operatives") {
    var opSheet = getOrCreateSheet(ss, "Operatives_Ledger", [
      "id", "username", "role", "village_affiliation", "ninja_rank", "chakra_nature", "missions_completed", "club_projects", "created_at"
    ]);
    return jsonResponse({ operatives: sheetToJson(opSheet) });
  }

  // Return full database
  var appSheet = getOrCreateSheet(ss, "Cadre_Applications");
  var opSheet = getOrCreateSheet(ss, "Operatives_Ledger");
  return jsonResponse({
    status: "CONNECTED",
    club: "AIRBOTS FOUNDRY VNRVJIET",
    applications: sheetToJson(appSheet),
    operatives: sheetToJson(opSheet)
  });
}

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  
  if (data.type === "cadre_application") {
    var sheet = getOrCreateSheet(ss, "Cadre_Applications", [
      "id", "fullName", "studentId", "email", "domain", "statement", "status", "created_at", "reviewed_by"
    ]);
    sheet.appendRow([
      data.id || ("app_" + Utilities.getUuid().substring(0, 8)),
      data.fullName || "",
      data.studentId || "",
      data.email || "",
      data.domain || "",
      data.statement || "",
      data.status || "PENDING",
      data.created_at || new Date().toISOString(),
      data.reviewed_by || ""
    ]);
    return jsonResponse({ success: true, message: "Logged to Google Drive Sheet" });
  }

  if (data.type === "update_status") {
    var sheet = getOrCreateSheet(ss, "Cadre_Applications");
    var values = sheet.getDataRange().getValues();
    for (var i = 1; i < values.length; i++) {
      if (values[i][0] == data.id) {
        sheet.getRange(i + 1, 7).setValue(data.status); // Column 7 is status
        if (data.reviewed_by) sheet.getRange(i + 1, 9).setValue(data.reviewed_by);
        return jsonResponse({ success: true, message: "Status updated in Google Drive" });
      }
    }
  }

  return jsonResponse({ success: false, error: "Unknown action" });
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers) sheet.appendRow(headers);
  }
  return sheet;
}

function sheetToJson(sheet) {
  var data = sheet.getDataRange().getValues();
  if (data.length <= 1) return [];
  var headers = data[0];
  var rows = [];
  for (var i = 1; i < data.length; i++) {
    var obj = {};
    for (var j = 0; j < headers.length; j++) {
      obj[headers[j]] = data[i][j];
    }
    rows.push(obj);
  }
  return rows;
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
`;

/**
 * Get current Google Drive sync configuration status
 */
export function getGDriveStatus(): GDriveSyncStatus {
  const gdriveUrl = process.env.GDRIVE_DATABASE_URL;
  const serviceAccount = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

  if (gdriveUrl) {
    return {
      enabled: true,
      mode: "APPS_SCRIPT",
      endpointConfigured: true,
      sheetUrl: gdriveUrl,
    };
  }

  if (serviceAccount) {
    return {
      enabled: true,
      mode: "SERVICE_ACCOUNT",
      endpointConfigured: true,
      folderId: process.env.GOOGLE_DRIVE_FOLDER_ID,
    };
  }

  return {
    enabled: false,
    mode: "LOCAL_FALLBACK",
    endpointConfigured: false,
  };
}

/**
 * Sync incoming Cadre Application to Google Drive if configured
 */
export async function syncApplicationToDrive(app: Record<string, any>): Promise<boolean> {
  const gdriveUrl = process.env.GDRIVE_DATABASE_URL;
  if (!gdriveUrl) return false;

  try {
    const res = await fetch(gdriveUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "cadre_application",
        ...app,
      }),
    });
    return res.ok;
  } catch (err) {
    console.warn("Failed to sync application to Google Drive:", err);
    return false;
  }
}

/**
 * Sync status decision (APPROVED / REJECTED) to Google Drive
 */
export async function syncDecisionToDrive(id: string, status: string, reviewed_by?: string): Promise<boolean> {
  const gdriveUrl = process.env.GDRIVE_DATABASE_URL;
  if (!gdriveUrl) return false;

  try {
    const res = await fetch(gdriveUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "update_status",
        id,
        status,
        reviewed_by,
      }),
    });
    return res.ok;
  } catch (err) {
    console.warn("Failed to sync decision to Google Drive:", err);
    return false;
  }
}
