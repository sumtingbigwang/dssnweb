/* Landing page: loading screen and phone menu. */
(function () {
    "use strict";
    var root = document.documentElement;
    var page = document.getElementById("page");

    /* ---------- loading screen ---------- */
    var MIN_TIME = 4600;   // shortest time the photos play, in ms
    var HOLD = 600;         // pause on the last photo before it opens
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
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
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
                if (shown >= 1) { opener.classList.add("on"); document.getElementById("loader").classList.add("final"); }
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

    /* ---------- hero: open the landscape behind the knight as you scroll ---------- */
    var hero = document.getElementById("hero");
    if (root.classList.contains("scrolls")) {
        var queued = false;

        /* The landscape finishes opening well before the end of the pinned
           section, so the completed picture holds still for a good stretch of
           scrolling before the page moves on. REVEAL is the fraction of the
           available scroll spent opening it; the rest is the hold. */
        var REVEAL = 0.3;

        /* The about section's gold gradient drifts while it is on screen. */
        var about = document.getElementById("about");
        var drift = function () {
            if (!about) return;
            var box = about.getBoundingClientRect();
            var t = (innerHeight - box.top) / (innerHeight + box.height);
            about.style.setProperty("--drift", Math.min(1, Math.max(0, t)).toFixed(4));
        };

        var widen = function () {
            queued = false;
            var room = hero.offsetHeight - innerHeight;
            var t = Math.min(1, Math.max(0, scrollY / (room * REVEAL)));
            root.style.setProperty("--p", (t * t * (3 - 2 * t)).toFixed(4));
            drift();
        };
        var queue = function () { if (!queued) { queued = true; requestAnimationFrame(widen); } };
        addEventListener("scroll", queue, { passive: true });
        addEventListener("resize", queue);
        widen();
    }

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
