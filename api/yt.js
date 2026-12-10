// Busca de vídeos de karaokê no YouTube, sem chave de API: /api/yt?q=texto -> [{ id, t, c, len, embed }]
// Se o vídeo toca fora do YouTube é testado no celular, num player escondido.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36';
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

async function page(url) {
  const r = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'pt-BR,pt;q=0.9,en;q=0.8' } });
  return r.text();
}

module.exports = async (req, res) => {
  const q = req.query || {};
  try {
    // Busca do karaokê: /api/yt?q=texto -> [{ id, t, c, len, embed }]
    if (q.q) {
      const text = String(q.q).slice(0, 120);
      const h = await page('https://www.youtube.com/results?sp=EgIQAQ%253D%253D&search_query=' + encodeURIComponent(text));
      const m = h.match(/var ytInitialData = (\{.*?\});<\/script>/s) || h.match(/ytInitialData"\]\s*=\s*(\{.*?\});/s);
      const found = [];
      if (m) {
        const walk = o => {
          if (!o || typeof o !== 'object' || found.length >= 15) return;
          if (o.videoRenderer && o.videoRenderer.videoId) {
            const v = o.videoRenderer;
            found.push({
              id: v.videoId,
              t: (v.title && (v.title.runs || []).map(r => r.text).join('')) || '',
              c: (v.ownerText && v.ownerText.runs && v.ownerText.runs[0] && v.ownerText.runs[0].text) || '',
              len: (v.lengthText && v.lengthText.simpleText) || ''
            });
            return;
          }
          for (const k in o) walk(o[k]);
        };
        try { walk(JSON.parse(m[1])); } catch (e) {}
      }
      // se toca fora do YouTube quem testa é o celular (o YouTube só diz de verdade na hora de tocar)
      const out = found;
      res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate=604800');
      return res.status(200).json(out);
    }
    return res.status(200).json([]);
  } catch (e) {
    res.status(200).json([]);
  }
};
