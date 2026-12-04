const MESSAGES_SHEET_NAME = 'Messages'

function setupMessagesSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = spreadsheet.getSheetByName(MESSAGES_SHEET_NAME)

  if (!sheet) {
    sheet = spreadsheet.insertSheet(MESSAGES_SHEET_NAME)
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Received At', 'Message'])
  }

  return sheet.getName()
}

function doPost(event) {
  let payload

  try {
    payload = JSON.parse(event.postData.contents)
  } catch {
    return jsonResponse({ error: 'Invalid JSON body.' })
  }

  const message =
    typeof payload.message === 'string' ? payload.message.trim() : ''
  if (message.length < 2 || message.length > 2000) {
    return jsonResponse({ error: 'Message length is invalid.' })
  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(
    MESSAGES_SHEET_NAME,
  )
  if (!sheet) {
    return jsonResponse({ error: 'Run setupMessagesSheet() first.' })
  }

  const safeMessage = /^[=+\-@\t\r]/.test(message) ? `'${message}` : message
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)

  try {
    sheet.appendRow([new Date(payload.receivedAt), safeMessage])
  } finally {
    lock.releaseLock()
  }

  return jsonResponse({ ok: true })
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  )
}
