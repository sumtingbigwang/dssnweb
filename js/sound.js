/* An optional sound experiment. Silent until a direct visitor gesture, never
   persisted across visits. One local, nonmusical cue marks at most two story
   moments after the enable preview; no hover sounds or ambient loop. */
(function () {
    "use strict";
    var root = document.documentElement;
    var button = document.getElementById("sound-toggle");
    if (!button) return;
    var label = button.querySelector("[data-sound-label]") || button;
    var status = document.getElementById("sound-status");
    var AudioContext = window.AudioContext || window.webkitAudioContext;
    var context;
    var buffer;
    var loading;
    var master;
    var enabled = false;
    var request = 0;
    var plays = 0;
    var active = new Set();
    var heard = new Set();

    function announce(text) { if (status) status.textContent = text; }
    function paint(busy) {
        button.setAttribute("aria-pressed", String(enabled));
        button.setAttribute("aria-busy", String(!!busy));
        button.setAttribute("aria-label", busy ? "Cancel loading sound effects" : enabled ? "Mute subtle sound effects" : "Enable subtle sound effects");
        label.textContent = enabled ? "Sound on" : "Sound off";
        root.classList.toggle("sound-enabled", enabled);
    }
    function stop() {
        active.forEach(function (source) { try { source.stop(); } catch (error) {} });
        active.clear();
    }
    function disable(message) {
        request++;
        enabled = false;
        stop();
        if (context && context.state === "running") context.suspend().catch(function () {});
        paint(false);
        if (message) announce(message);
    }
    function play(kind, id) {
        if (!enabled || !buffer || document.hidden || plays >= 3 || heard.has(id)) return;
        if (context.state !== "running") return;
        heard.add(id);
        plays++;
        var source = context.createBufferSource();
        var gain = context.createGain();
        source.buffer = buffer;
        gain.gain.value = kind === "preview" ? .45 : kind === "arrival" ? .35 : .50;
        source.connect(gain);
        gain.connect(master);
        active.add(source);
        source.onended = function () {
            active.delete(source);
            source.disconnect();
            gain.disconnect();
        };
        source.start();
    }
    function load() {
        if (buffer) return Promise.resolve(buffer);
        if (loading) return loading;
        loading = fetch(button.dataset.soundSrc || "audio/reveal.wav", { cache: "force-cache" })
            .then(function (response) {
                if (!response.ok) throw new Error("Sound asset unavailable");
                return response.arrayBuffer();
            })
            .then(function (bytes) { return context.decodeAudioData(bytes); })
            .then(function (decoded) { buffer = decoded; return buffer; })
            .catch(function (error) { loading = null; throw error; });
        return loading;
    }
    if (!AudioContext) {
        button.hidden = true;
        return;
    }
    paint(false);
    button.hidden = false;
    button.addEventListener("click", function () {
        if (enabled || button.getAttribute("aria-busy") === "true") {
            disable("Sound off.");
            return;
        }
        var token = ++request;
        try {
            // Create/resume in the click's activation context, before any fetch.
            if (!context) {
                context = new AudioContext();
                master = context.createGain();
                master.gain.value = .85;
                master.connect(context.destination);
            }
            var resumed = context.resume();
            paint(true);
            announce("Loading optional sound.");
            Promise.all([resumed, load()]).then(function () {
                if (token !== request || document.hidden) return;
                enabled = true;
                paint(false);
                announce("Sound on. Quiet cues accompany a few transitions.");
                play("preview", "enable-preview");
            }).catch(function () {
                if (token !== request) return;
                disable("Sound unavailable. The website is still ready to explore.");
                label.textContent = "Sound unavailable";
            });
        } catch (error) {
            disable("Sound unavailable. The website is still ready to explore.");
            label.textContent = "Sound unavailable";
        }
    });
    document.addEventListener("sigma:cue", function (event) {
        if (!event.detail) return;
        play(event.detail.name, event.detail.id);
    });
    document.addEventListener("visibilitychange", function () {
        if (document.hidden) disable();
    });
    addEventListener("pagehide", function () { disable(); });
    addEventListener("pageshow", function (event) { if (event.persisted) disable(); });
})();
