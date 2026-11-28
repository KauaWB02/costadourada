/*
  Cookies e Google Analytics (GA4) com consentimento.
  - Antes de qualquer escolha: o Analytics NÃO é carregado e o consentimento fica "negado".
  - Aceitar: carrega o Google Analytics e libera a análise.
  - Recusar: nada de análise é carregado. A escolha fica salva para não perguntar de novo.
  - Preferências: o link "Preferências de cookies" reabre o aviso.
*/
(function () {
  // TROCAR pelo ID do GA4 (formato G-XXXXXXX). Enquanto estiver vazio, o Analytics não é carregado.
  var GA_ID = "";
  var CONSENT_KEY = "cd-cookies";
  var CONSENT_VERSION = "1";

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  // Padrão: tudo negado até o visitante decidir (Google Consent Mode v2)
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  var banner = document.getElementById("cookieBanner");
  var btnYes = document.getElementById("cookieYes");
  var btnNo = document.getElementById("cookieNo");
  var btnPrefs = document.getElementById("cookiePrefs");

  // Eventos (ex.: clique no WhatsApp) só são enviados depois do aceite e com o ID configurado
  var analyticsOn = false;
  window.cdTrack = function (name, params) {
    if (analyticsOn && GA_ID) gtag("event", name, params || {});
  };

  function loadAnalytics() {
    if (!GA_ID || document.getElementById("ga-script")) return;
    analyticsOn = true;
    var s = document.createElement("script");
    s.id = "ga-script";
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
  }

  function readConsent() {
    try {
      var c = JSON.parse(localStorage.getItem(CONSENT_KEY));
      return c && c.v === CONSENT_VERSION ? c : null;
    } catch (err) {
      return null;
    }
  }

  function saveConsent(accepted) {
    // Registro da escolha, para comprovar o consentimento se for preciso (LGPD)
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({
        v: CONSENT_VERSION,
        analytics: accepted,
        date: new Date().toISOString()
      }));
    } catch (err) { /* navegador sem armazenamento: a escolha vale só nesta página */ }

    gtag("consent", "update", { analytics_storage: accepted ? "granted" : "denied" });
    if (accepted) loadAnalytics();
    else analyticsOn = false;
    if (banner) banner.hidden = true;
  }

  // Estado inicial
  var saved = readConsent();
  if (saved && saved.analytics) {
    gtag("consent", "update", { analytics_storage: "granted" });
    loadAnalytics();
  } else if (!saved && banner) {
    banner.hidden = false;
  }

  if (btnYes) btnYes.addEventListener("click", function () { saveConsent(true); });
  if (btnNo) btnNo.addEventListener("click", function () { saveConsent(false); });
  if (btnPrefs && banner) {
    btnPrefs.addEventListener("click", function () {
      banner.hidden = false;
      btnYes.focus();
    });
  }
})();
