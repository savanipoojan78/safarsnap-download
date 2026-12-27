// Theme choice: "system" (follows the OS), "light" or "dark", kept in
// localStorage. Loaded in <head> without defer, after the theme-color metas,
// so the chosen theme applies before the first paint.
(function () {
  var KEY = "theme";
  var ORDER = ["system", "light", "dark"];
  var LABEL = { system: "System", light: "Light", dark: "Dark" };
  var BAR = { light: "#ffffff", dark: "#0f0f10" };
  var root = document.documentElement;

  function stored() {
    var value = null;
    try {
      value = localStorage.getItem(KEY);
    } catch (e) {}
    return value === "light" || value === "dark" ? value : "system";
  }

  function apply(choice) {
    if (choice === "system") delete root.dataset.theme;
    else root.dataset.theme = choice;

    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      metas[i].content = BAR[choice] || metas[i].dataset.system;
    }

    var button = document.querySelector(".theme-toggle");
    if (button) {
      var next = ORDER[(ORDER.indexOf(choice) + 1) % ORDER.length];
      button.dataset.choice = choice;
      button.setAttribute(
        "aria-label",
        "Theme: " + LABEL[choice] + ". Switch to " + LABEL[next] + "."
      );
      button.title = "Theme: " + LABEL[choice];
    }
  }

  var current = stored();
  root.classList.add("js");
  apply(current);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".theme-toggle");
    apply(current);
    button.addEventListener("click", function () {
      current = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
      try {
        if (current === "system") localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, current);
      } catch (e) {}
      apply(current);
    });
  });
})();
