/*
 * Ranks On Fire: Google + Meta tracking
 * Fill in the IDs below. Anything left empty is skipped, so nothing loads
 * until a real ID is set. Use either GTM (recommended, manages GA4 + Ads
 * inside Tag Manager) or GA4 directly; not both for the same property.
 */
(() => {
  const CONFIG = {
    GTM_ID: '',        // e.g. 'GTM-XXXXXXX'
    GA4_ID: '',        // e.g. 'G-XXXXXXXXXX' (only if not using GTM)
    GOOGLE_ADS_ID: '', // e.g. 'AW-XXXXXXXXX' (optional, only if not using GTM)
    META_PIXEL_ID: ''  // e.g. '123456789012345'
  };

  const w = window;
  const d = document;
  const loadScript = (src) => {
    const s = d.createElement('script');
    s.async = true;
    s.src = src;
    d.head.appendChild(s);
  };

  // Google Tag Manager
  if (CONFIG.GTM_ID) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(CONFIG.GTM_ID));
  }

  // GA4 / Google Ads via gtag.js
  const gtagId = !CONFIG.GTM_ID && (CONFIG.GA4_ID || CONFIG.GOOGLE_ADS_ID);
  if (gtagId) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date());
    if (CONFIG.GA4_ID) w.gtag('config', CONFIG.GA4_ID);
    if (CONFIG.GOOGLE_ADS_ID) w.gtag('config', CONFIG.GOOGLE_ADS_ID);
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gtagId));
  }

  // Meta (Facebook) Pixel
  if (CONFIG.META_PIXEL_ID) {
    const fbq = function () {
      fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
    };
    if (!w.fbq) {
      w.fbq = w._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
    }
    w.fbq('init', CONFIG.META_PIXEL_ID);
    w.fbq('track', 'PageView');
  }

  // Click events for every element with data-track="name"
  d.addEventListener('click', (e) => {
    const el = e.target.closest('[data-track]');
    if (!el) return;
    const name = el.getAttribute('data-track');
    const params = { link_text: el.textContent.trim(), link_url: el.href || '' };

    if (CONFIG.GTM_ID) w.dataLayer.push(Object.assign({ event: 'cta_click', cta_name: name }, params));
    else if (w.gtag) w.gtag('event', name, params);

    if (w.fbq) {
      if (name.indexOf('audit') !== -1) w.fbq('track', 'InitiateCheckout', { content_name: 'AI SEO Audit', value: 397, currency: 'USD' });
      else w.fbq('track', 'Contact', { content_name: name });
    }
  });
})();
