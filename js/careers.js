/* Instant, local filtering. Every organization remains available without JS. */
(function () {
    "use strict";
    var bar = document.getElementById("company-filter-bar");
    var list = document.getElementById("company-results");
    var count = document.getElementById("company-filter-count");
    if (!bar || !list || !count) return;
    var buttons = Array.from(bar.querySelectorAll("[data-company-filter]"));
    var entries = Array.from(list.querySelectorAll("[data-company-categories]"));
    function filter(category) {
        var visible = 0;
        entries.forEach(function (entry) {
            var categories = entry.dataset.companyCategories.split(" ");
            entry.hidden = category !== "All" && !categories.includes(category);
            if (!entry.hidden) visible++;
        });
        buttons.forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.dataset.companyFilter === category));
        });
        count.textContent = visible + (visible === 1 ? " organization" : " organizations") + (category === "All" ? "" : " in " + category);
    }
    buttons.forEach(function (button) {
        button.addEventListener("click", function () { filter(button.dataset.companyFilter); });
    });
    filter("All");
    bar.hidden = false;
})();
