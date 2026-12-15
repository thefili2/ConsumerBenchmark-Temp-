/* Consumer Bench — shared <head> extras: social cards, canonical URLs, analytics.
   Every page includes this with <script src="assets/seo.js"></script>.
   Per-page description/keywords are read from <meta name="description"> / <meta name="keywords">,
   so each page only has to write its own description once. */
(function () {
  var SITE = 'https://consumerbenchmark.xyz';
  var ORIGIN = (location.protocol === 'http:' || location.protocol === 'https:') ? location.origin : SITE;
  var path = location.pathname.replace(/\/index\.html$/, '/');
  var live = location.protocol === 'http:' || location.protocol === 'https:';
  var url = live ? ORIGIN.replace(/\/$/, '') + path : SITE + path.replace(/^.*\//, '/');

  var title = document.title;
  var descEl = document.querySelector('meta[name="description"]');
  var desc = descEl ? descEl.content : '';
  var image = SITE + '/assets/og-image.png';

  function meta(attr, key, value) {
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.content = value;
  }

  function link(rel, href) {
    var el = document.createElement('link');
    el.rel = rel;
    el.href = href;
    document.head.appendChild(el);
  }

  meta('name', 'description', desc);
  meta('property', 'og:type', 'website');
  meta('property', 'og:site_name', 'Consumer Bench');
  meta('property', 'og:title', title);
  meta('property', 'og:description', desc);
  meta('property', 'og:url', url);
  meta('property', 'og:image', image);
  meta('property', 'og:image:width', '1200');
  meta('property', 'og:image:height', '630');
  meta('name', 'twitter:card', 'summary_large_image');
  meta('name', 'twitter:site', '@filicodes');
  meta('name', 'twitter:title', title);
  meta('name', 'twitter:description', desc);
  meta('name', 'twitter:image', image);
  link('canonical', url);

  // --- Analytics ( GoatCounter ) ---
  if (location.hostname !== 'localhost' && location.protocol !== 'file:') {
    var s = document.createElement('script');
    s.async = true;
    s.src = '//gc.zgo.at/count.js';
    s.dataset.goatcounter = 'https://filicodes.goatcounter.com/count';
    document.head.appendChild(s);
  }
})();