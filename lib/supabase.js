// Helper kecil untuk memanggil REST API Supabase dari serverless function.
function configured() {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

async function sb(path, { method = "GET", body, prefer } = {}) {
  const key = process.env.SUPABASE_SECRET_KEY;
  const headers = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("eyJ")) headers.Authorization = "Bearer " + key; // key lama (service_role)
  if (prefer) headers.Prefer = prefer;

  const res = await fetch(process.env.SUPABASE_URL.replace(/\/+$/, "") + "/rest/v1" + path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });

  const text = await res.text();
  let data = null;
  if (text) { try { data = JSON.parse(text); } catch { data = text; } }

  if (!res.ok) {
    throw new Error((data && data.message) || "Database error (" + res.status + ")");
  }
  return data;
}

module.exports = { sb, configured };
