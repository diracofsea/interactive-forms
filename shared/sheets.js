const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxaYjc0BGBrVVwzOjVpLwC9-ntoWkr_Q2unQDWgGzH8AO05sRSIWhv__i3tChTQX9eX/exec";

async function submitToSheets({ sheetName, data }) {
  try {
    await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sheetName, data }),
    });
  } catch (err) {
    throw new Error("Sheet submission failed: " + err.message);
  }
}
