// Cloudflare Worker for RedOrbit. Configure ABUSE_KEY and APP_PASS as Worker secrets.
export default {
  async fetch(req, env) {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "x-pass",
      "Access-Control-Max-Age": "86400",
      "Content-Type": "application/json; charset=utf-8"
    };
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    const json = (body, status) => new Response(JSON.stringify(body), { status, headers });
    if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    if (!env.APP_PASS || req.headers.get("x-pass") !== env.APP_PASS)
      return json({ error: "wrong_password" }, 401);
    if (!env.ABUSE_KEY) return json({ error: "abuseipdb_key_not_configured" }, 500);

    const url = new URL(req.url);
    const ip = (url.searchParams.get("ip") || "").trim();
    if (url.pathname !== "/abuse" || ip.length < 3 || ip.length > 45 || !/^[0-9a-fA-F:.]+$/.test(ip))
      return json({ error: "invalid_request_or_ip" }, 400);

    try {
      const upstream = await fetch(
        "https://api.abuseipdb.com/api/v2/check?verbose&maxAgeInDays=90&ipAddress=" + encodeURIComponent(ip),
        { headers: { Key: env.ABUSE_KEY, Accept: "application/json" } }
      );
      return new Response(upstream.body, {
        status: upstream.status,
        headers: { ...headers, "Cache-Control": "no-store" }
      });
    } catch (err) {
      return json({ error: "upstream_unavailable", detail: "AbuseIPDB request could not be completed" }, 502);
    }
  }
};
