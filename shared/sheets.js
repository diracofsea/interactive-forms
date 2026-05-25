const APPS_SCRIPT_URL = 'YOUR_APPS_SCRIPT_URL_HERE';

async function submitToSheets({ sheetName, data }) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ sheetName, data }),
  });
}
