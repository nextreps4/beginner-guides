/**
 * Loads GA4 only when NEXTREP_GA_MEASUREMENT_ID is a real G- ID.
 * Page views + standard referrer reporting. No advertising features enabled here.
 */
(function () {
  var id = window.NEXTREP_GA_MEASUREMENT_ID;
  if (typeof id !== "string") return;
  id = id.trim();
  if (!/^G-[A-Z0-9]+$/i.test(id)) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", id, {
    anonymize_ip: true,
    send_page_view: true
  });

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
})();
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href*="testflight.apple.com"]');if(a&&window.gtag){window.gtag("event","testflight_click",{link_url:a.href,page_path:location.pathname});}});

