// Open a parameter's <details> box when a link to it is clicked (e.g. <a href="#oscp-mode">),
// or when a page is opened with its id in the URL (e.g. setup/#oscp-mode).
// Used by the PX4 and ArduPilot "Setup & Config" parameter tables.
(function () {
  function openDetails(id, smooth) {
    var el = id && document.getElementById(id);
    if (!el || el.tagName !== "DETAILS") return false;
    el.open = true;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "center" });
    return true;
  }

  // Capture phase, so this runs before Material's instant navigation, which otherwise
  // takes over in-page links and jumps back to the top.
  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target instanceof Element ? e.target.closest("a[href]") : null;
    // Only links to a spot on this page. Material rewrites "#id" links to full URLs
    // after instant navigation, so compare the page rather than the raw href.
    if (!link || !link.hash || link.target) return;
    if (link.origin + link.pathname !== location.origin + location.pathname) return;
    var id = decodeURIComponent(link.hash.slice(1));
    if (openDetails(id, true)) {
      e.preventDefault();
      e.stopPropagation();
      history.replaceState(history.state, "", "#" + id);
    }
  }, true);

  function openFromHash() {
    openDetails(decodeURIComponent(location.hash.slice(1)), false);
  }

  // document$ (Material) fires on the first load and after every instant navigation.
  if (typeof document$ !== "undefined") {
    document$.subscribe(function () { setTimeout(openFromHash, 0); });
  } else {
    document.addEventListener("DOMContentLoaded", openFromHash);
  }
  window.addEventListener("hashchange", openFromHash);
})();
