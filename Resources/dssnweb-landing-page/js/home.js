/* Landing page: loading screen and phone menu. */
(function () {
    "use strict";
    var root = document.documentElement;
    var page = document.getElementById("page");

    /* ---------- loading screen ---------- */
    var MIN_TIME = 4600;   // shortest time the photos play, in ms
    var HOLD = 350;         // pause on the last photo before it opens
    var MAX_WAIT = 8000;   // give up waiting for slow photos after this
    var FIRST_YEAR = 1916;

    function startLoader() {
        var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        var opener = document.getElementById("opener");
        var yearEl = document.getElementById("year");
        var track = document.getElementById("track");
        var frames = Array.prototype.slice.call(document.querySelectorAll(".pile > .holder"));
        var thisYear = new Date().getFullYear();
        var finished = false;

        // The last photo is the hero itself, so it opens straight into the page.
        opener.innerHTML = document.getElementById("hero-media").innerHTML;
        page.inert = true;
        scrollTo(0, 0);

        // Real progress: fonts plus every photo in the loading screen and the hero.
        var waits = [document.fonts ? document.fonts.ready : Promise.resolve()];
        document.querySelectorAll(".loader img, .hero-media img").forEach(function (img) {
            waits.push(img.complete ? Promise.resolve() : new Promise(function (done) {
                img.addEventListener("load", done, { once: true });
                img.addEventListener("error", done, { once: true });
            }));
        });
        var loaded = 0;
        waits.forEach(function (w) { w.then(function () { loaded++; }, function () { loaded++; }); });

        var minTime = calm ? 700 : MIN_TIME;
        var start = performance.now();

        function tick(now) {
            if (finished) return;
            var elapsed = Math.max(0, now - start);
            var real = elapsed > MAX_WAIT ? 1 : loaded / waits.length;
            var shown = Math.min(1, elapsed / minTime, 0.15 + 0.85 * real);

            var year = Math.floor(FIRST_YEAR + (thisYear - FIRST_YEAR) * shown);

            yearEl.textContent = year;
            track.style.transform = "scaleX(" + shown + ")";
            if (!calm) {
                frames.forEach(function (f) { if (Number(f.dataset.year) <= year) f.classList.add("on"); });
                if (shown >= 1) opener.classList.add("on");
            }
            if (shown >= 1) setTimeout(finish, calm ? 0 : HOLD); else requestAnimationFrame(tick);
        }

        function finish() {
            if (finished) return;
            finished = true;
            opener.classList.add("on");
            opener.getBoundingClientRect(); // settle the start position before animating
            root.classList.add("opening");
            setTimeout(function () {
                root.classList.remove("loading", "opening");
                page.inert = false;
            }, calm ? 0 : 960);
        }

        document.getElementById("skip").addEventListener("click", finish);
        addEventListener("keydown", function (e) { if (e.key === "Escape") finish(); });
        // Matches the safety net in index.html
        setTimeout(function () { page.inert = false; }, 12000);
        requestAnimationFrame(tick);
    }
    if (root.classList.contains("loading")) startLoader();

    /* ---------- phone menu ---------- */
    var button = document.getElementById("menu-button");
    function setMenu(open) {
        root.classList.toggle("menu-open", open);
        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? "Close" : "Menu";
    }
    button.addEventListener("click", function () { setMenu(!root.classList.contains("menu-open")); });
    addEventListener("keydown", function (e) {
        if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); button.focus(); }
    });
    matchMedia("(min-width: 1081px)").addEventListener("change", function (e) { if (e.matches) setMenu(false); });
})();
