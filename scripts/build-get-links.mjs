// Tagged store links, one page per channel (2026-12-09, NEXT.md "Track which
// social posts bring installs"). foundersplot.com/get/<channel> sends iPhones
// and iPads to the App Store with Apple's campaign tags (pt = Long Watch's
// provider token, ct = channel) and Android phones to Google Play with a
// referrer (utm_source = channel). Computers see both official store badges (never plain buttons; Charles,
// 2026-12-10). Installs
// per channel then show in App Store Connect (Analytics, Acquisition,
// Campaigns) and Play Console (acquisition by UTM source), and each page is
// its own row under Paths in Cloudflare Web Analytics.
//
// Add a channel: add it to CHANNELS and run `node scripts/build-get-links.mjs`.
import { mkdirSync, writeFileSync } from 'node:fs';

const CHANNELS = ['facebook', 'youtube', 'tiktok', 'press', 'website', 'creators'];
const APPLE_PT = '121257875';
const APPLE_ID = '6791411652';
const PLAY_ID = 'com.longwatch.foundersplot';

function page(ch) {
  const apple = `https://apps.apple.com/app/apple-store/id${APPLE_ID}?pt=${APPLE_PT}&ct=${encodeURIComponent(ch)}&mt=8`;
  const play = `https://play.google.com/store/apps/details?id=${PLAY_ID}&referrer=${encodeURIComponent(`utm_source=${ch}&utm_medium=link&utm_campaign=get`)}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<title>Get Founder's Plot: Orchard Tycoon</title>
<link rel="canonical" href="https://www.foundersplot.com/">
<link rel="icon" href="/assets/img/icon-192.png">
<link rel="stylesheet" href="/assets/css/refinements.css">
<link rel="stylesheet" href="/assets/css/content.css">
<style>
  .get { max-width: 520px; margin: 0 auto; padding: 48px 20px; text-align: center; }
  .get > img { display: block; width: 120px; height: 120px; border-radius: 24px; margin: 0 auto; }
  .get .badges { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; align-items: center; margin-top: 24px; }
  .get .badges a { display: inline-block; transition: transform .15s, filter .15s; }
  .get .badges a:hover { filter: brightness(1.12); transform: translateY(-2px); }
  .get .badges img { height: 60px; width: auto; }
  .get .site-link { margin-top: 28px; }
</style>
</head>
<body>
<main id="main" class="get">
  <img src="/assets/img/icon-192.png" alt="Founder's Plot app icon">
  <h1>Founder's Plot: Orchard Tycoon</h1>
  <p id="status">Grow apples, make cider and pies, and build your own orchard business. Free on iPhone, iPad and Android.</p>
  <div class="badges">
    <a href="${apple}" rel="noopener"><img src="/assets/img/app-store-badge.svg" width="179" height="60" alt="Download on the App Store"></a>
    <a href="${play}" rel="noopener"><img src="/assets/img/google-play-badge.png" width="200" height="60" alt="Get it on Google Play"></a>
  </div>
  <p class="site-link"><a href="/">See the full Founder's Plot website</a></p>
</main>
<script>
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  if (!ios && !android) return;
  document.getElementById('status').textContent = ios ? 'Opening the App Store...' : 'Opening Google Play...';
  var go = function () { location.replace(ios ? ${JSON.stringify(apple)} : ${JSON.stringify(play)}); };
  // A short pause so the visit is counted before the store opens.
  window.addEventListener('load', function () { setTimeout(go, 400); });
  setTimeout(go, 2500);
})();
</script>
<!-- Cloudflare Web Analytics --><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "995e2e1098e746f1bab699c5ea7b5f7f"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}

mkdirSync('get', { recursive: true });
for (const ch of CHANNELS) writeFileSync(`get/${ch}.html`, page(ch));
console.log(`Wrote ${CHANNELS.length} pages: ${CHANNELS.map((c) => `/get/${c}`).join(', ')}`);
