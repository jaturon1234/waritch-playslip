function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('E-Payslip - โรงพยาบาลวาริชภูมิ')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ฟังก์ชันดึงรายชื่อ Sheet ทั้งหมดในไฟล์มาทำ Dropdown
function getSheetNames() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheets = ss.getSheets();
  return sheets.map(sheet => sheet.getName());
}

function checkLogin(username, password, selectedMonth) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(selectedMonth);
  
  if (!sheet) return { status: 'error', message: 'ไม่พบข้อมูลเดือนที่เลือก' };
  
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    let row = data[i];
    if (row[0].toString() === username && row[1].toString() === password) {
      return {
        status: 'success',
        data: {
          name: row[2],
          position: row[3],
          salary: row[4],
          month: selectedMonth
        }
      };
    }
  }
  
  return {
    status: 'error',
    message: 'Username หรือ Password ไม่ถูกต้อง'
  };
}