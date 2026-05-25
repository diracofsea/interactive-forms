const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';

async function submitToSheets({ sheetName, data }) {
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sheetName, data }),
    });
  } catch (err) {
    throw new Error('Sheet submission failed: ' + err.message);
  }
}
