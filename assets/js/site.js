// LiTrans — the only script on the site: mobile menu + copy-BibTeX button.
document.addEventListener("click", function (e) {
  var toggle = e.target.closest("[data-nav-toggle]");
  if (toggle) {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    document.getElementById(toggle.getAttribute("aria-controls")).setAttribute("data-open", String(open));
    return;
  }

  var copy = e.target.closest("[data-copy]");
  if (copy && navigator.clipboard) {
    var code = copy.parentElement.querySelector("code");
    navigator.clipboard.writeText(code.textContent.trim()).then(function () {
      copy.textContent = "Copied";
      setTimeout(function () { copy.textContent = "Copy"; }, 1500);
    });
  }
});
