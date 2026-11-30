/**
 * Google Analytics 4 (G-TY01DX6HRL) med strikt GDPR-samtycke (Consent Mode v2)
 * Sätter inga cookies förrän besökaren godkänner statistik.
 */
(function () {
  const GA_ID = 'G-TY01DX6HRL';
  const STORAGE_KEY = 'ranelid_cookie_consent_v1';

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  // Standardläge: nekat tills användaren godkänner
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  let gaLoaded = false;
  function loadGoogleAnalytics() {
    if (gaLoaded) return;
    gaLoaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true });

    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }

  function removeBanner() {
    const existing = document.getElementById('ranelid-cookie-banner');
    if (existing) existing.remove();
  }

  function showBanner() {
    if (document.getElementById('ranelid-cookie-banner')) return;

    const banner = document.createElement('div');
    banner.id = 'ranelid-cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Inställningar för besöksstatistik');
    banner.className = 'fixed bottom-20 md:bottom-5 right-4 left-4 md:left-auto md:max-w-md z-50 bg-warm-linen/98 backdrop-blur-md border border-parchment-border rounded-xl p-4 shadow-[0_18px_42px_-10px_rgba(46,28,20,0.28)] text-burnt-umber';
    banner.innerHTML = `
      <div class="flex items-start gap-3">
        <span class="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5">cookie</span>
        <div class="flex-1 min-w-0">
          <p class="font-headline-sm text-[15px] font-bold text-burnt-umber leading-snug mb-1">Besöksstatistik &amp; kakor</p>
          <p class="font-body-sm text-[12.5px] text-on-surface-variant leading-relaxed mb-3">
            Vi använder Google Analytics för att förstå hur hemsidan besöks och förbättra innehållet. Inga annonscookies används.
          </p>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" id="cookie-accept-btn"
              class="px-3.5 py-2 bg-primary hover:bg-deep-bordeaux text-on-primary font-label-uppercase text-[11px] uppercase rounded-lg transition-colors cursor-pointer">
              Godkänn statistik
            </button>
            <button type="button" id="cookie-decline-btn"
              class="px-3.5 py-2 bg-surface-container hover:bg-surface-container-high text-burnt-umber border border-parchment-border font-label-uppercase text-[11px] uppercase rounded-lg transition-colors cursor-pointer">
              Endast nödvändiga
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(banner);

    document.getElementById('cookie-accept-btn').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'granted'); } catch (e) {}
      removeBanner();
      loadGoogleAnalytics();
    });

    document.getElementById('cookie-decline-btn').addEventListener('click', function () {
      try { localStorage.setItem(STORAGE_KEY, 'denied'); } catch (e) {}
      gtag('consent', 'update', { analytics_storage: 'denied' });
      removeBanner();
    });
  }

  window.openCookieSettings = function () {
    showBanner();
  };

  function init() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}

    if (saved === 'granted') {
      loadGoogleAnalytics();
    } else if (saved === 'denied') {
      // Håll statistik avstängd
    } else {
      showBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
