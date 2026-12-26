/**
 * Harmless CSP Demo: Stage 2 Payload
 * Served as real JavaScript so browsers don't trigger ORB on baseline tests.
 * Renders a bright red banner instead of an alert() for cleaner screenshots.
 */
(function () {
  console.warn(
    "%c[Stage 2 Payload] EXECUTED — CSP script-src did not block this external script!",
    "color: #dc2626; font-weight: bold;"
  );

  function showBanner() {
    if (document.getElementById("csp-demo-stage2-banner")) return;

    const banner = document.createElement("div");
    banner.id = "csp-demo-stage2-banner";
    banner.textContent =
      "CSP Demo: Stage 2 external payload executed! If you see this banner, script-src did NOT block it.";
    banner.style.cssText = [
      "position: fixed",
      "top: 0",
      "left: 0",
      "right: 0",
      "z-index: 99999",
      "padding: 14px 20px",
      "background-color: #dc2626",
      "color: #ffffff",
      "font-family: system-ui, -apple-system, sans-serif",
      "font-size: 15px",
      "font-weight: 600",
      "text-align: center",
      "box-shadow: 0 2px 8px rgba(0,0,0,0.25)",
    ].join(";");

    document.body.prepend(banner);
    document.body.style.paddingTop = "52px";
  }

  if (document.body) {
    showBanner();
  } else {
    document.addEventListener("DOMContentLoaded", showBanner);
  }
})();
