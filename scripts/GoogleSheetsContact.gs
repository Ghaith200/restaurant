const SPREADSHEET_ID = "1yQuy2Nu7b4c6dl3s0_JNDmGAJ_A3oLCpUrbFwxmQtqM";
const SHEET_NAME = "Contact Us";

function jsonOutput(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function doGet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);

    return jsonOutput({
      success: true,
      sheetFound: Boolean(sheet),
      sheetName: SHEET_NAME,
    });
  } catch (error) {
    return jsonOutput({
      success: false,
      error: String(error),
    });
  }
}

function validateContactPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("Invalid submission");
  }

  const textField = (value, maxLength, required) => {
    if (value == null && !required) return "";
    if (typeof value !== "string") throw new Error("Invalid submission");

    const text = value.trim();
    if ((required && !text) || text.length > maxLength) {
      throw new Error("Invalid submission");
    }
    return text;
  };

  const validated = {
    fullName: textField(payload.fullName, 120, true),
    email: textField(payload.email, 254, true),
    phone: textField(payload.phone, 40, false),
    subject: textField(payload.subject, 200, true),
    message: textField(payload.message, 5000, true),
    language: textField(payload.language, 2, false),
  };

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(validated.email)) {
    throw new Error("Invalid submission");
  }
  if (validated.language && !["en", "ar"].includes(validated.language)) {
    throw new Error("Invalid submission");
  }

  return validated;
}

function literalContactCellText(value) {
  return /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
}

function doPost(event) {
  try {
    const parameters = event && event.parameter ? event.parameter : {};
    const payload = parameters.payload
      ? JSON.parse(parameters.payload)
      : parameters;
    const validatedPayload = validateContactPayload(payload);

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }

    const headers = [
      "Timestamp",
      "Name",
      "Email",
      "Phone",
      "Subject",
      "Message",
      "Language",
    ];

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(headers);
    }

    sheet.appendRow([
      new Date(),
      literalContactCellText(validatedPayload.fullName),
      literalContactCellText(validatedPayload.email),
      literalContactCellText(validatedPayload.phone),
      literalContactCellText(validatedPayload.subject),
      literalContactCellText(validatedPayload.message),
      literalContactCellText(validatedPayload.language),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true }),
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    console.error("Contact form processing failed:", error);
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: "Invalid submission" }),
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
