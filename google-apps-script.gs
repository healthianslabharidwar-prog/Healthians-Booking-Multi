// Google Sheet के Extensions → Apps Script में यह पूरा कोड paste करें
const SECRET = "यहाँ_कोई_भी_गुप्त_शब्द_डालें"; // वही शब्द Vercel में SHEET_SECRET में डालें

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return ContentService.createTextOutput("denied");
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName("Bookings");
    if (!sh) {
      sh = ss.insertSheet("Bookings");
      sh.appendRow(["समय", "Booking ID", "नाम", "उम्र", "मोबाइल", "पता", "लैंडमार्क", "तारीख", "स्लॉट", "टेस्ट/पैकेज", "कुल रेट", "स्टेटस"]);
      sh.setFrozenRows(1);
    }
    sh.appendRow([new Date(), d.id, d.name, d.age, "'" + d.mobile, d.address, d.landmark, d.date, d.slot, d.tests, d.total, "नई बुकिंग"]);
    return ContentService.createTextOutput("ok");
  } catch (err) {
    return ContentService.createTextOutput("error");
  }
}
