const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const DESIGN_DIR = path.join(__dirname, 'design-files');
const IMGS_DIR = path.join(__dirname, 'catalog-productdetail-imgs');

// Alias mapping from legacy relative image names in HTML prototypes to local .webp assets
const LEGACY_IMAGE_MAP = {
  'prod_blazer_1.jpg': 'ivory_linen_blazer_cover.webp',
  'prod_blazer_2.jpg': 'tailored_linen_blazer_cover.webp',
  'prod_coat_1.jpg': 'signature_wool_coat_cover.webp',
  'prod_trench_1.jpg': 'slate_trench_coat_cover.webp',
  'prod_shirt_1.jpg': 'organic_poplin_shirt_cover.webp',
  'prod_knit_1.jpg': 'merino_turtleneck_knit_cover.webp',
  'prod_dress_1.jpg': 'emerald_silk_dress_cover.webp',
  'prod_trouser_1.jpg': 'pleated_wide_trouser_cover.webp',
  'prod_bag_1.jpg': 'atelier_calfskin_bag_cover.webp',
  'coat_camel_side.jpg': 'signature_wool_coat_front.webp',
  'coat_black_side.jpg': 'signature_wool_coat_obsidian_black.webp',
  'coat_black_front.jpg': 'cashmere_black_coat_front.webp',
  'coat_emerald_side.jpg': 'signature_wool_coat_emerald_green.webp',
  'coat_emerald_front.jpg': 'cashmere_black_coat_emerald_green.webp',
  'cat_outerwear.jpg': 'signature_wool_coat_cover.webp',
  'col_timeless.jpg': 'signature_wool_coat_front.webp',
  'col_city.jpg': 'tailored_linen_blazer_front.webp',
  'bento_full_look.jpg': 'ivory_linen_blazer_front.webp',
  'look_elegance.jpg': 'draped_silk_midi_dress_cover.webp',
  'look_smart_casual.jpg': 'organic_poplin_shirt_front.webp',
  'look_weekend.jpg': 'merino_turtleneck_knit_front.webp',
  'look_real_office_1.jpg': 'ivory_linen_blazer_front.webp',
  'look_real_office_3.jpg': 'tailored_linen_blazer_front.webp',
  'look_real_office_5.jpg': 'signature_wool_coat_front.webp',
  'look_real_evening_2.jpg': 'emerald_silk_dress_front.webp',
  'look_real_evening_3.jpg': 'cashmere_black_coat_front.webp',
  'look_real_evening_4.jpg': 'draped_silk_midi_dress_front.webp',
  'look_real_street_3.jpg': 'slate_trench_coat_front.webp',
  'look_real_street_5.jpg': 'tailored_linen_blazer_cover.webp',
  'look_real_gathering_2.jpg': 'ivory_linen_blazer_cover.webp',
  'look_real_gathering_3.jpg': 'merino_turtleneck_knit_front.webp',
  'look_real_gathering_4.jpg': 'organic_poplin_shirt_front.webp',
};

const availableWebps = new Set(
  fs.existsSync(IMGS_DIR)
    ? fs.readdirSync(IMGS_DIR).filter((f) => f.toLowerCase().endsWith('.webp'))
    : []
);

function resolveImageToWebpUrl(rawPath) {
  if (!rawPath) return '/catalog-productdetail-imgs/signature_wool_coat_cover.webp';
  const clean = rawPath.split('?')[0].split('#')[0];
  const base = path.basename(clean);
  if (LEGACY_IMAGE_MAP[base]) {
    return '/catalog-productdetail-imgs/' + LEGACY_IMAGE_MAP[base];
  }
  if (availableWebps.has(base)) {
    return '/catalog-productdetail-imgs/' + base;
  }
  const asWebp = base.replace(/\.(jpg|jpeg|png)$/i, '.webp');
  if (availableWebps.has(asWebp)) {
    return '/catalog-productdetail-imgs/' + asWebp;
  }
  return '/catalog-productdetail-imgs/signature_wool_coat_cover.webp';
}

function resolveImageByAlt(altText) {
  const alt = (altText || '').toLowerCase();
  if (alt.includes('cashmere') || alt.includes('dạ cashmere')) {
    return alt.includes('xanh') ? '/catalog-productdetail-imgs/cashmere_black_coat_emerald_green.webp' : '/catalog-productdetail-imgs/cashmere_black_coat_cover.webp';
  }
  if (alt.includes('trench') || alt.includes('minh thư') || alt.includes('giao mùa')) {
    return '/catalog-productdetail-imgs/slate_trench_coat_cover.webp';
  }
  if (alt.includes('signature') || alt.includes('dáng suông') || alt.includes('lạc đà') || alt.includes('taupe') || alt.includes('vượt thời gian') || alt.includes('merino hai mặt')) {
    if (alt.includes('đen')) return '/catalog-productdetail-imgs/signature_wool_coat_obsidian_black.webp';
    if (alt.includes('xanh')) return '/catalog-productdetail-imgs/signature_wool_coat_emerald_green.webp';
    if (alt.includes('cận cảnh') || alt.includes('chi tiết')) return '/catalog-productdetail-imgs/signature_wool_coat_detail.webp';
    if (alt.includes('phối đồ') || alt.includes('chính diện')) return '/catalog-productdetail-imgs/signature_wool_coat_front.webp';
    return '/catalog-productdetail-imgs/signature_wool_coat_cover.webp';
  }
  if (alt.includes('linen cắt may') || alt.includes('dáng rộng') || alt.includes('nhịp sống đô thị') || alt.includes('cắt may tinh xảo')) {
    return '/catalog-productdetail-imgs/tailored_linen_blazer_cover.webp';
  }
  if (alt.includes('blazer') || alt.includes('lanh') || alt.includes('công sở') || alt.includes('suit')) {
    return (alt.includes('chi tiết') || alt.includes('cận cảnh'))
      ? '/catalog-productdetail-imgs/ivory_linen_blazer_detail.webp'
      : '/catalog-productdetail-imgs/ivory_linen_blazer_cover.webp';
  }
  if (alt.includes('poplin') || alt.includes('sơ mi')) {
    return '/catalog-productdetail-imgs/organic_poplin_shirt_cover.webp';
  }
  if (alt.includes('cổ lọ') || alt.includes('len merino') || alt.includes('yến mạch') || alt.includes('cuối tuần') || alt.includes('cà phê')) {
    return '/catalog-productdetail-imgs/merino_turtleneck_knit_cover.webp';
  }
  if (alt.includes('xếp nếp') || alt.includes('satin') || alt.includes('đường nét mềm mại') || alt.includes('dạ tiệc') || alt.includes('thảo vân') || alt.includes('tơ tằm')) {
    return '/catalog-productdetail-imgs/draped_silk_midi_dress_cover.webp';
  }
  if (alt.includes('đầm lụa') || alt.includes('ngọc bích')) {
    return '/catalog-productdetail-imgs/emerald_silk_dress_cover.webp';
  }
  if (alt.includes('xếp ly')) {
    return '/catalog-productdetail-imgs/pleated_wide_trouser_cover.webp';
  }
  if (alt.includes('quần âu') || alt.includes('cạp cao')) {
    return '/catalog-productdetail-imgs/high_waist_tailored_trouser_cover.webp';
  }
  if (alt.includes('túi') || alt.includes('da bê') || alt.includes('hộp quà') || alt.includes('packaging')) {
    return (alt.includes('chi tiết') || alt.includes('hộp quà') || alt.includes('packaging'))
      ? '/catalog-productdetail-imgs/atelier_calfskin_bag_detail.webp'
      : '/catalog-productdetail-imgs/atelier_calfskin_bag_cover.webp';
  }
  if (alt.includes('áo khoác') || alt.includes('thu đông') || alt.includes('tủ đồ')) {
    return '/catalog-productdetail-imgs/cashmere_black_coat_front.webp';
  }
  return '/catalog-productdetail-imgs/ivory_linen_blazer_front.webp';
}

// Build global aida -> local asset map from data-stitch-original-script metadata across design-files
const htmlFiles = fs.existsSync(DESIGN_DIR)
  ? fs.readdirSync(DESIGN_DIR).filter((f) => f.toLowerCase().endsWith('.html'))
  : [];

const aidaToLocalMap = new Map();
const htmlLookup = new Map();

for (const file of htmlFiles) {
  const normalized = file.toLowerCase().replace(/[-_]/g, '');
  htmlLookup.set(normalized, file);

  const raw = fs.readFileSync(path.join(DESIGN_DIR, file), 'utf8');
  const scriptMatch = raw.match(/<script data-stitch-original-script="([^"]*)">([\s\S]*?)<\/script>/);
  if (scriptMatch) {
    const origPaths = scriptMatch[1]
      .split('|||')
      .map((pair) => pair.split('===')[1])
      .filter(Boolean);
    const aidaUrls = [...scriptMatch[2].matchAll(/https:\/\/lh3\.googleusercontent\.com\/aida\/[^"'\s)]+/g)].map(
      (m) => m[0]
    );
    const count = Math.min(origPaths.length, aidaUrls.length);
    for (let i = 0; i < count; i++) {
      if (!aidaToLocalMap.has(aidaUrls[i])) {
        aidaToLocalMap.set(aidaUrls[i], resolveImageToWebpUrl(origPaths[i]));
      }
    }
  }
}

// Pre-transform and cache HTML pages so broken external Stitch AIDA URLs resolve to local crisp images
const htmlCache = new Map();

function getProcessedHtml(filename) {
  if (htmlCache.has(filename)) return htmlCache.get(filename);

  let html = fs.readFileSync(path.join(DESIGN_DIR, filename), 'utf8');

  // 1. Replace script AIDA URLs using exact 1-to-1 data-stitch-original-script mapping
  html = html.replace(
    /(<script data-stitch-original-script="([^"]*)">)([\s\S]*?)(<\/script>)/g,
    (_, openTag, origAttr, body, closeTag) => {
      const origPaths = origAttr
        .split('|||')
        .map((pair) => pair.split('===')[1])
        .filter(Boolean);
      let idx = 0;
      const updatedBody = body.replace(/https:\/\/lh3\.googleusercontent\.com\/aida\/[^"'\s)]+/g, (url) => {
        const orig = origPaths[idx++];
        if (orig) return resolveImageToWebpUrl(orig);
        return aidaToLocalMap.get(url) || url;
      });
      return openTag + updatedBody + closeTag;
    }
  );

  // 2. Replace <img ... src="https://lh3.googleusercontent.com/aida/..."> tags
  html = html.replace(/<img\b[^>]*>/gi, (imgTag) => {
    const srcMatch = imgTag.match(/\bsrc="(https:\/\/lh3\.googleusercontent\.com\/aida\/[^"]+)"/i);
    if (!srcMatch) return imgTag;
    const aidaUrl = srcMatch[1];
    const altMatch = imgTag.match(/\balt="([^"]*)"/i);
    const altText = altMatch ? altMatch[1] : '';
    const replacement = aidaToLocalMap.get(aidaUrl) || resolveImageByAlt(altText);
    return imgTag.replace(aidaUrl, replacement);
  });

  // 3. Replace any remaining known AIDA URLs anywhere in the document
  html = html.replace(/https:\/\/lh3\.googleusercontent\.com\/aida\/[^"'\s)]+/g, (url) => {
    return aidaToLocalMap.get(url) || '/catalog-productdetail-imgs/signature_wool_coat_cover.webp';
  });

  htmlCache.set(filename, html);
  return html;
}

// Serve product images directly
app.use('/catalog-productdetail-imgs', express.static(IMGS_DIR, { maxAge: '7d' }));

// Map any ../../images/... or /images/... reference (at any path depth) to local .webp assets
app.get(/(?:^|\/)images\/(.+)$/i, (req, res) => {
  const rel = req.params[0] || '';
  const target = resolveImageToWebpUrl(rel);
  const absPath = path.join(__dirname, target.replace(/^\//, ''));
  if (fs.existsSync(absPath)) {
    return res.sendFile(absPath);
  }
  return res.status(404).send('Image not found');
});

// Root route -> AURELLE Homepage
app.get('/', (req, res) => {
  const home = htmlLookup.get('aurellehomepagedesktop.html') || 'aurellehomepagedesktop.html';
  res.type('html').send(getProcessedHtml(home));
});

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', pages: htmlFiles.length, images: availableWebps.size });
});

// Resolve any .html route (e.g., ../aurelle-catalog-desktop/AurelleCatalogDesktop.html, AurelleProductDetailDesktop.html, etc.)
app.get(/\.html$/i, (req, res) => {
  const base = path.basename(req.path).toLowerCase().replace(/[-_]/g, '');
  const matched = htmlLookup.get(base);
  if (matched) {
    return res.type('html').send(getProcessedHtml(matched));
  }
  return res.status(404).send('Page not found');
});

// Fallback for extensionless page routes like /catalog or /cart
app.get('/:page', (req, res, next) => {
  const slug = req.params.page.toLowerCase().replace(/[-_]/g, '');
  const candidates = [
    `aurelle${slug}desktop.html`,
    `aurelle${slug}.html`,
    `${slug}.html`,
  ];
  for (const c of candidates) {
    if (htmlLookup.has(c)) {
      return res.type('html').send(getProcessedHtml(htmlLookup.get(c)));
    }
  }
  next();
});

app.listen(PORT, HOST, () => {
  console.log(`AURELLE server running at http://${HOST}:${PORT}`);
});
