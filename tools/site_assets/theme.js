/* Sets the theme before the page paints. A file, not inline, so the security policy can forbid inline scripts. */
(function () {
  try {
    var t = localStorage.getItem("fm-theme");
    if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
