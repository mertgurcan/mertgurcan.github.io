(function () {
  var p = new URLSearchParams(location.search).get("lang");
  var nav = (navigator.language || "").toLowerCase();
  var lang = p === "tr" || p === "en" ? p : (nav.indexOf("tr") === 0 ? "tr" : "en");
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);
})();
