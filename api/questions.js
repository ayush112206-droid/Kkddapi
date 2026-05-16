export default async function handler(req, res) {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).json({ error: "url required" });

    // basic safety: only allow classx / appx domains
    const allowed = /^https?:\/\/[^/]*\.(classx\.co\.in|appx\.co\.in|classplus\.co)(\/|$)/;
    if (!allowed.test(url))
      return res.status(403).json({ error: "Domain not allowed" });

    const r = await fetch(url);
    const j = await r.json();
    res.json(j);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
