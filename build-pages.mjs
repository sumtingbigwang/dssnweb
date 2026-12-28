/* Generates the inner pages so the header, footer and sub-navs stay identical
   across all of them. Plain HTML has no includes, so this stands in for them:
   edit NAV or the shell below, re-run `node build-pages.mjs`, and every page
   picks the change up. It does not touch index.html.

   Content comes from Resources/chapter/CONTENT.md, which cites its sources
   (three alumni newsletters and the chapter Instagram). Anything still unknown
   is recorded in an editorial comment rather than invented.
   Templates below include the chapter-authored December 2026 updates. */
import { writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { NEWS } from "./news.mjs";

/* Cache busting. GitHub Pages serves stylesheets with a long cache life, so a
   returning visitor can get yesterday's CSS against today's HTML. Each asset
   link carries a hash of its own contents, so the URL changes exactly when the
   file does. base.css is linked directly rather than @imported, because an
   @import URL cannot be versioned from here. */
const ver = (f) => `${f}?v=${createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 8)}`;

const NAV = [
    { label: "Chapter life", href: "brotherhood.html" },
    { label: "Experiences",  href: "traditions.html" },
    { label: "Careers",     href: "career.html" },
    { label: "News",        href: "news.html" },
];
const CTA = { label: "Meet us", href: "rush.html" };

const SUBNAV = {
    values: [
        { label: "Our values",   href: "values.html" },
        { label: "Brotherhood", href: "brotherhood.html" },
        { label: "Service",     href: "service.html" },
        { label: "History",     href: "history.html" },
    ],
    traditions: [
        { label: "Overview",   href: "traditions.html" },
        { label: "Buggy",      href: "buggy.html" },
        { label: "Greek Sing", href: "greek-sing.html" },
    ],
};

/* Chapter-supplied company list. Add names here as more alumni stories arrive.
   A name is not a partnership claim or an individual placement record. */
const COMPANIES = [
    {
        "name": "Tesla",
        "logo": "tesla.svg",
        "width": 279,
        "height": 360,
        "tone": "tall",
        "categories": [
            "Engineering"
        ]
    },
    {
        "name": "SpaceX",
        "logo": "spacex.svg",
        "width": 400,
        "height": 50,
        "tone": "wide",
        "categories": [
            "Engineering"
        ]
    },
    {
        "name": "Google",
        "logo": "google.svg",
        "width": 74,
        "height": 24,
        "tone": "wide",
        "categories": [
            "Tech"
        ]
    },
    {
        "name": "Jane Street",
        "logo": "jane-street.svg",
        "width": 181,
        "height": 49,
        "tone": "",
        "categories": [
            "Quant"
        ]
    },
    {
        "name": "Walleye",
        "logo": "walleye.svg",
        "width": 317,
        "height": 83,
        "tone": "",
        "categories": [
            "Quant",
            "Business"
        ]
    },
    {
        "name": "Bank of America",
        "logo": "bank-of-america.png",
        "width": 360,
        "height": 36,
        "tone": "wide",
        "categories": [
            "Business"
        ]
    },
    {
        "name": "BlackRock",
        "logo": "blackrock.svg",
        "width": 155,
        "height": 23,
        "tone": "",
        "categories": [
            "Business"
        ]
    },
    {
        "name": "BCG",
        "logo": "../optimized/bcg-640.png",
        "width": 640,
        "height": 259,
        "tone": "",
        "categories": [
            "Business"
        ]
    },
    {
        "name": "Ford",
        "logo": "ford.svg",
        "width": 1000,
        "height": 360,
        "tone": "",
        "categories": [
            "Engineering"
        ]
    },
    {
        "name": "TikTok",
        "logo": "tiktok.svg",
        "width": 500,
        "height": 146,
        "tone": "",
        "categories": [
            "Tech"
        ]
    },
    {
        "name": "Accenture",
        "logo": "accenture.png",
        "width": 200,
        "height": 53,
        "tone": "",
        "categories": [
            "Business",
            "Tech"
        ]
    },
    {
        "name": "Voleon",
        "logo": "voleon.png",
        "width": 300,
        "height": 140,
        "tone": "",
        "categories": [
            "Quant"
        ]
    },
    {
        "name": "One Robot",
        "logo": "../optimized/one-robot-320.png",
        "width": 320,
        "height": 320,
        "tone": "symbol",
        "categories": [
            "Tech",
            "Engineering"
        ]
    },
    {
        "name": "CMU Robotics Institute",
        "logo": "cmu-ri.png",
        "width": 220,
        "height": 220,
        "tone": "symbol",
        "categories": [
            "Engineering",
            "Tech"
        ]
    },
    {
        "name": "CMU LTI",
        "logo": "cmu-lti.png",
        "width": 792,
        "height": 223,
        "tone": "reverse",
        "categories": [
            "Tech"
        ]
    }
];
const imagePath = (name) => `images/${/\.[a-z0-9]+$/i.test(name) ? name : `${name}.webp`}`;
const INSTAGRAM = "https://www.instagram.com/sigmanucmu/";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cur = (a, b) => (a === b ? ' aria-current="page"' : "");

const header = (file) => `        <header class="top">
            <a class="mark" href="index.html">Delta Sigma of Sigma Nu</a>
            <button type="button" class="menu-button" id="menu-button" aria-expanded="false" aria-controls="menu">Menu</button>
            <nav id="menu" aria-label="Main">
${NAV.map((n) => `                <a href="${n.href}"${cur(n.href, file)}>${n.label}</a>`).join("\n")}
                <a class="button nav-cta" href="${CTA.href}"${cur(CTA.href, file)}>${CTA.label}</a>
            </nav>
        </header>`;

const subnav = (key, file) =>
    key
        ? `\n            <nav class="subnav" aria-label="${key}">
${SUBNAV[key].map((n) => `                <a href="${n.href}"${cur(n.href, file)}>${n.label}</a>`).join("\n")}
            </nav>`
        : "";

const footer = `        <footer>
            <p class="footer-identity"><img src="images/objects/sigma-nu-wordmark-light.png" width="606" height="98" alt="Sigma Nu Fraternity" loading="lazy"><b>Delta Sigma Chapter</b><br>1085 Morewood Ave, Pittsburgh, PA</p>
            <p><a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a><br><a href="${INSTAGRAM}">@sigmanucmu</a></p>
            <p><a href="values.html">Our values</a> &middot; <a href="leadership.html">Leadership</a><br><a href="history.html">History &amp; archive</a> &middot; <a href="donate.html">Give to the chapter</a></p>
            <p>Delta Sigma of Sigma Nu, Inc. is a 501(c)(3) nonprofit organization.</p>
        </footer>`;

const page = (o) => `<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${esc(o.title)} &middot; Delta Sigma of Sigma Nu</title>
        <meta name="description" content="${esc(o.standfirst)}">
        <meta name="theme-color" content="#000000">
        <script>document.documentElement.classList.add("js");</script>
        <link rel="preload" href="fonts/besley.woff2" as="font" type="font/woff2" crossorigin>
        <link rel="stylesheet" href="${ver("css/base.css")}">
        <link rel="stylesheet" href="${ver("css/page.css")}">
        <link rel="stylesheet" href="${ver("css/story.css")}">
    </head>
    <body class="page-${o.file.replace(/\.html$/, "")}">
        <a class="skip-link" href="#main">Skip to content</a>
${header(o.file)}

        <main id="main">
            <section class="intro" data-scene>
                <p class="kicker">${esc(o.kicker)}</p>
                <h1>${esc(o.h1)}</h1>
                <p class="standfirst">${esc(o.standfirst)}</p>
                ${["rush.html", "brotherhood.html"].includes(o.file) ? '<img class="chapter-prop intro-prop" src="images/props/chapter-letters.png" alt="" aria-hidden="true" width="1426" height="1103" loading="lazy">' : ""}
            </section>${subnav(o.sub, o.file)}

${o.body}
        </main>

${footer}
        ${o.file === "career.html" ? `<script src="${ver("js/careers.js")}" defer></script>` : ""}
        <script src="${ver("js/story.js")}" defer></script>
        <script src="${ver("js/home.js")}" onerror="document.documentElement.classList.remove('js','loading','opening','scrolls','motion-ready','menu-open');document.querySelectorAll('[inert]').forEach(function(el){el.inert=false;});"></script>
    </body>
</html>
`;

const cta = (h, p, label, href) => `            <section class="cta">
                <h2>${h}</h2>
                <div>
                    <p>${p}</p>
                    <a class="button" href="${href}">${label}</a>
                </div>
            </section>`;

const newsCard = (n) => `                        <article class="news-item" data-reveal>
                            <img src="${imagePath(n.image)}" alt="${esc(n.alt)}" width="${n.width}" height="${n.height}" loading="lazy">
                            <time datetime="${n.date}">${n.displayDate}</time>
                            <h3><a href="news.html#${n.id}">${esc(n.title)}</a></h3>
                            <p>${esc(n.summary)}</p>
                        </article>`;

const MEDIA = JSON.parse(readFileSync("images/optimized/manifest.json", "utf8"));
const responsiveImages = (html) => html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = tag.match(/\bsrc="([^"]+)"/)?.[1];
    if (!src || src.includes("companies/")) return tag;
    const original = src.includes("formal26_2.jpeg") ? "images/formal26.jpeg" : src;
    const entry = MEDIA.entries.find(item => item.src === original);
    const dimensions = MEDIA.natural[src];
    if (dimensions) tag = tag.replace(/\s(?:width|height)="[^"]*"/g, "")
        .replace("<img", `<img width="${dimensions[0]}" height="${dimensions[1]}"`);
    const naturalWidth = entry?.originalWidth || dimensions?.[0];
    if (naturalWidth) {
        if (/\bstyle="/.test(tag)) tag = tag.replace(/\bstyle="([^"]*)"/, (_, style) => `style="--native-width:${naturalWidth}px;${style.replace(/--native-width:[^;"]*;?/g, "")}"`);
        else tag = tag.replace("<img", `<img style="--native-width:${naturalWidth}px;"`);
    }
    if (!entry) return tag;
    const portrait = src.includes("officers/");
    const prop = src.includes("/props/");
    const variants = entry.variants;
    const fallback = variants[Math.max(0, variants.length - 2)];
    tag = tag.replace(/\s(?:srcset|sizes)="[^"]*"/g, "")
        .replace(/\bsrc="[^"]*"/, `src="${fallback.path}"`)
        .replace(/\s(?:width|height)="[^"]*"/g, "");
    return tag.replace("<img", `<img width="${entry.originalWidth}" height="${entry.originalHeight}" srcset="${variants.map(v => `${v.path} ${v.width}w`).join(", ")}" sizes="${portrait ? "(max-width: 760px) 104px, 280px" : prop ? "(max-width: 760px) 140px, 200px" : "(max-width: 760px) calc(100vw - 40px), (max-width: 1080px) 44vw, 720px"}"`);
});

const chapterStory = (id, title, items) => `
            <section class="chapter-story" data-story aria-labelledby="${id}">
                <div class="story-heading"><h2 id="${id}">${esc(title)}</h2></div>
${items.map(item => `                <article class="story-panel" data-story-panel>
                    <figure>
                        <img class="shot" src="images/${item.image}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
                        <figcaption>${esc(item.caption)}</figcaption>
                    </figure>
                    <div class="story-copy"><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>
                </article>`).join("\n")}
            </section>`;

const PAGES = [
    {
        file: "news.html", title: "Chapter news", kicker: "Chapter news", h1: "Chapter news",
        standfirst: "Race days, performances and chapter milestones. A look at what we’ve been doing together.",
        sub: null,
        body: NEWS.map(n => `            <article class="news-story" id="${n.id}">
                <div>
                    <time datetime="${n.date}">${n.displayDate}</time>
                    <h2>${esc(n.title)}</h2>
                    <p>${esc(n.summary)}</p>
                    <p>${esc(n.detail)}</p>
                    <p><a class="text-link" href="${n.href}">${esc(n.label)}</a></p>
                    <p class="news-source">Source: <a href="${n.source}">the chapter’s Instagram post</a>.</p>
                </div>
                <img class="shot" src="${imagePath(n.image)}" alt="${esc(n.alt)}" width="${n.width}" height="${n.height}" loading="lazy">
            </article>`).join("\n\n") +
            cta("Visit Sigma Nu", "Come meet the chapter at 1085 Morewood on the Greek Quad.", "Meet the brothers", "rush.html"),
    },
    /* ------------------------------------------------------------------ */
    {
        file: "values.html", title: "Values",
        kicker: "Values", h1: "Love, Honor, Truth",
        standfirst: "Our Creed, a vow, a standard.",
        sub: "values",
        body: `            <section class="motto">
                <b>Love</b><i>&#10022;</i><b>Honor</b><i>&#10022;</i><b>Truth</b>
            </section>
            <section class="prose">
                <p class="lead">Sigma Nu was founded in opposition to hazing, and that is still the point.</p>
                <p>Sigma Nu began at the Virginia Military Institute in 1869, founded by cadets who had seen hazing at close range and wanted a fraternity built on something else. Delta Sigma brought that to Carnegie Tech in 1916 and has operated continuously ever since.</p>
                <p>Brothers and alumni refer to one another as Knights.</p>
            </section>
            <section class="figure">
                <img class="shot" src="images/initiation.webp" alt="The chapter gathered together on initiation night, spring 2024" width="900" height="675" loading="lazy">
                <p class="caption">Initiation night, spring 2024.</p>
            </section>
            ${cta("Meet the chapter", "Visit us at 1085 Morewood and ask about brotherhood, the candidate process and chapter expectations.", "Meet the brothers", "rush.html")}
            <!-- Editorial: The full creed text, the Honor Code, and the chapter's written position on hazing — the page a parent is most likely to read. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "brotherhood.html", title: "Brotherhood",
        kicker: "Chapter life", h1: "Our brotherhood",
        standfirst: "Meet the Delta Sigma chapter through dinners, Retreat, formals and life at 1085 Morewood.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Brotherhood at Carnegie Mellon.</p>
                <p>Thirteen men joined in the autumn of 2025, studying Computer Science, Neuroscience, Music, and Design and Production. Rush gives you a chance to meet the people behind those majors and find out what you have in common.</p>
                <p>The house is on the Greek Quad, with a garage for the buggy and a basement where chapter meets every week.</p>
            </section>

            ${chapterStory("chapter-life", "Chapter life", [{"image": "chapter-cookout.webp", "width": 1600, "height": 1200, "alt": "Brothers, friends and families at the chapter cookout", "caption": "The chapter cookout, Spring 2024.", "title": "At the house", "text": "Unity dinners, chapter meetings and rush events bring brothers together at 1085 Morewood. Carnival also brings alumni, friends and families back to the house."}, {"image": "formal26.jpeg", "width": 4032, "height": 3024, "alt": "Brothers dressed for chapter formal in 2026", "caption": "Brothers at formal, 2026.", "title": "Formal and Retreat", "text": "Formals bring the chapter and guests together for a night out. Retreat takes brothers to rural Pennsylvania for a barbecue, games and skits."}])}

            <!-- Editorial: Photographs of Retreat and painting the Fence. The Fence post from February 2026 is a video, so a still needs pulling from it. -->


            <section class="cta">
                <h2>Start by meeting us.</h2>
                <div><p>Come to an open rush event or arrange a visit to 1085 Morewood.</p><a class="button" href="rush.html">Meet the brothers</a></div>
            </section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "service.html", title: "Service",
        kicker: "Values", h1: "Giving back, together",
        standfirst: "Greek Sing is the chapter's largest philanthropic effort, and it has placed in the top two for philanthropy twice in 2026.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Philanthropy through Greek Sing.</p>
                <p>The chapter's biggest philanthropic push each year runs through Greek Sing. The spring 2026 production of <i>Beauty and the Beast</i>, staged with Tri Delta and Kappa Phi Lambda, helped the event raise <b>$33,000</b>, and took 2nd Place Philanthropy Total along with Philanthropy's Choice for Cancer Bridges. That autumn's <i>Cinderella</i>, with Alpha Chi Omega, placed 2nd in philanthropy again.</p>
            </section>

            <section class="figure"><img class="shot" src="images/greeksing26s.jpg" width="720" height="480" alt="The chapter performing Beauty and the Beast at Spring Greek Sing" loading="lazy"><p class="caption">Beauty and the Beast with Tri Delta and Kappa Phi Lambda, Spring 2026.</p></section>
            ${cta("Meet the chapter", "Ask us about Greek Sing, philanthropy and chapter life at 1085 Morewood.", "Meet the brothers", "rush.html")}
            <!-- Editorial: The causes the chapter supports outside Greek Sing, any annual service events, and hours or totals if the chapter tracks them. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "history.html", title: "History",
        kicker: "Values", h1: "Since 1916",
        standfirst: "The oldest continually operating fraternity at Carnegie Mellon. 2026 was the chapter's 110th year.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Our Chapter History</p>
                <p>In 1869, inspired by a vision of a fraternity grounded in Love, Honor, and Truth, cadet James Frank Hopkins and a group of courageous men founded Sigma Nu at the Virginia Military Institute. They sought to create a brotherhood that would provide not only friendship and unity for its members, but also support for personal and moral growth against forces of social injustice.</p>
                <p>In 1916, Robert Lee Edward Wildman sought to bring the values of Sigma Nu to the Carnegie Institute of Technology. Recruiting 45 other young men into the new Delta Sigma chapter of Sigma Nu, Wildman&apos;s initiative would grow to be a transformational organization for Carnegie Tech.</p>
                <p>Delta Sigma helped pioneer CMU&apos;s century-old tradition of Sweepstakes (or Buggy) in 1920 as one of its first contestants, and would follow suit with Booth and Greek Sing several years later. When a myriad of other Greek organizations joined Carnegie Tech and crowded Beeler street, a Sigma Nu alum donated his estate to the institute for the construction of individual houses to form the Greek Quad.</p>
                <p>Our chapter has weathered much with the university at large, and has moved its home several times throughout its history spanning more than a century of time. Today, we reside on 1085 Morewood Avenue, adjacent to the cut, the Morewood Gardens complex, and the Greek quad, at the heart of Carnegie Mellon.&nbsp;</p>
            </section>
            <section class="figure">
                <img class="shot" src="images/chapter-quad-return.webp" alt="Brothers, alumni and guests gathered on the patio around large gold Sigma Nu letters" width="1600" height="933" loading="lazy">
                <p class="caption">Alums back on the Greek Quad, 2024. Also featured as the cover image for the Spring 2026 Alumni Newsletter,&nbsp;<i>Plaid Brotherhood</i>.</p>
            </section>
            <section class="chapter-timeline" aria-label="Chapter milestones"><ol>
                <li><h2>1916</h2><p>Robert Lee Edward Wildman and forty-five others establish Delta Sigma at Carnegie Tech.</p></li>
                <li><h2>1920</h2><p>The chapter enters the first Sweepstakes race with the four-wheeled Chariot.</p></li>
                <li><h2>2024</h2><p>Delta Sigma returns to the Greek Quad at 1085 Morewood.</p></li>
            </ol></section>
            <section class="prose">
                <h2>The archive</h2>
                <p>Thirty-nine chapter composites survive, from 1953 to 2002, each one a full year of brothers photographed together. Sixteen of them appear in the home page’s opening sequence alongside more recent chapter photographs.</p>
                <p>Dave Jamroga led an effort at Carnival 2025 to digitise them, and Recorder and historian Tom&aacute;s Gon&ccedil;alves runs the ongoing work. The full roster, badge №1 to №1580, is kept at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>.</p>
                <p>Delta Sigma competed in Booth in earlier decades; the chapter does not compete today.</p>
            </section>
            <section class="archive">
                <ol>
                    <li>
                        <img src="images/archive/1953.webp" alt="The chapter composite for 1953" width="620" height="440" loading="lazy"><b>1953</b>
                    </li>
                    <li>
                        <img src="images/archive/1962.webp" alt="The chapter composite for 1962" width="620" height="440" loading="lazy"><b>1962</b>
                    </li>
                    <li>
                        <img src="images/archive/1971.webp" alt="The chapter composite for 1971" width="620" height="440" loading="lazy"><b>1971</b>
                    </li>
                    <li>
                        <img src="images/archive/1985.webp" alt="The chapter composite for 1985" width="620" height="440" loading="lazy"><b>1985</b>
                    </li>
                    <li>
                        <img src="images/archive/1997.webp" alt="The chapter composite for 1997" width="620" height="440" loading="lazy"><b>1997</b>
                    </li>
                    <li>
                        <img src="images/archive/2002.webp" alt="The chapter composite for 2002" width="620" height="440" loading="lazy"><b>2002</b>
                    </li>
                </ol>
                <p class="caption">Six of the thirty-nine surviving composites.</p>
            </section>
            <!-- Editorial: Photographs for 1916 through to the 1940s, and for 2003 onward. The composites cover 1953 to 2002; everything either side of that is still missing. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "traditions.html", title: "Traditions",
        kicker: "Experiences", h1: "Chapter traditions",
        standfirst: "Buggy, Greek Sing, Spring Carnival, Retreat and Formal are part of our year at CMU.",
        sub: "traditions",
        body: `            <section class="cards">
                <article>
                    <img class="shot" src="images/buggy-race.webp" alt="A black buggy at speed with the crowd blurred behind it" width="1500" height="958" loading="lazy">
                    <h3>Buggy</h3>
                    <p>The chapter builds, prepares and races buggies as ESP Racing. Brothers take part as builders, pushers and drivers.</p>
                    <a class="text-link" href="buggy.html">More on Buggy</a>
                </article>
                <article>
                    <img class="shot" src="images/greeksing26s.jpg" alt="Sigma Nu and Tri Delta's 'Beauty and the Beast', Spring 2026'" width="720" height="480" loading="lazy">
                    <h3>Greek Sing</h3>
                    <p>Brothers rehearse and perform with other chapters, and raise money through the production.</p>
                    <a class="text-link" href="greek-sing.html">More on Greek Sing</a>
                </article>
                <article>
                    <img class="shot" src="images/carnival2026.jpg" alt="A group photo of Sigma Nu alumni gathering for 2026 carnival" width="1440" height="964" loading="lazy">
                    <h3>Spring Carnival</h3>
                    <p>Alumni come back each spring for racing, shared meals and time with the current chapter. Carnival brings generations of Sigma Nu together.</p>
                </article>
            </section>
            <section class="prose">
                <h2>Chapter events</h2>
                <p>Alongside Carnival and Greek Sing, the chapter holds Retreat, formals and Unity dinners, and paints the Fence.</p>
                <p>Curious where it all started? Explore the <a class="text-link" href="history.html">chapter history</a>, including Delta Sigma’s earlier years in Booth.</p>
            </section>

            <section class="personal-story">
                <img class="shot" src="images/formal26_2.jpeg" alt="Brothers together in suits at Spring Formal in 2026" width="600" height="400" loading="lazy">
                <div><h2>Retreat, formals and Unity dinners</h2><p>Retreat, formals and Unity dinners make room to spend time together beyond the race course and stage. These are part of chapter life, too.</p><a class="text-link" href="brotherhood.html">Life with the chapter</a></div>
            </section>
            <section class="cta"><h2>Come meet the chapter.</h2><div><p>Meet the chapter and ask about the experiences you want to try.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "buggy.html", title: "Buggy",
        kicker: "Experiences", h1: "ESP Racing",
        standfirst: "Builders, pushers and a driver. ESP Racing turns a season of shared work into one race down the hill.",
        sub: "traditions",
        body: `            <section class="figure">
                <img class="shot" src="images/buggy-race.webp" alt="A black buggy at speed during Spring Carnival" width="1500" height="958" loading="lazy">
                <p class="caption">Our flagship Buggy, Jaeger, blitzing through its turn at Scaife Hall in 2023.</p>
            </section>
            <section class="prose">
                <p class="lead">Speeding through the hills since 1920.</p>
                <p>The team currently runs two buggies, <b>Jaeger</b> and <b>Krait</b>, with a third in construction. Building, preparing and racing them brings together fabrication, design and physical discipline.</p>
                <p>Alumni still turn up to build. One, known to everyone as Dicky, came back to improve the brakes on Jaeger.</p>
            </section>
            ${chapterStory("buggy-season", "Practice and race day", [{"image": "buggy-push.webp", "width": 1000, "height": 750, "alt": "A brother pushing the ESP buggy during practice", "caption": "ESP Racing at practice, 2025–26 season.", "title": "Push practice", "text": "The team prepares the buggies and trains before Carnival. Brothers take part as builders, pushers and drivers."}, {"image": "buggy-trophy.webp", "width": 900, "height": 897, "alt": "The ESP Racing team with its fifth-place trophy", "caption": "The team celebrates its fifth-place finish in 2026.", "title": "Fifth place, 2026", "text": "The men’s team finished fifth at Sweepstakes in 2026, its first men’s placing since 2022."}])}
            <section class="roster">
                <h2>2025&#8211;26 Team</h2>
                <ol>
                    <li>
                        <b>Luis Hierro</b><span>Buggy Chair and programme manager</span>
                    </li>
                    <li>
                        <b>Colin Sherlock</b><span>Push Captain</span>
                    </li>
                    <li>
                        <b>Dylan Bonnano</b><span>Driver</span>
                    </li>
                </ol>
            </section>
            <!-- Editorial: The full roster beyond the three named in the Spring 2026 newsletter, the current season's results, and how a new member joins the team. The engraving on the 2026 Sweepstakes award is too small to read in the photo we have — worth confirming what it says. -->

            <section class="cta"><h2>Join ESP Racing.</h2><div><p>Ask us about building, pushing and the next season with ESP Racing.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "greek-sing.html", title: "Greek Sing",
        kicker: "Traditions", h1: "Greek Sing",
        standfirst: "Rehearse, perform and raise money for a cause. Greek Sing brings the chapter together on a different kind of stage.",
        sub: "traditions",
        body: `            <section class="prose"><p class="lead">Rehearsals, performances and philanthropy.</p><p>Brothers perform with other fraternities and sororities to put on a musical and raise money through Greek Sing.</p></section>

            ${chapterStory("greek-sing-season", "Greek Sing, 2026", [{"image": "greeksing26s.jpg", "width": 720, "height": 480, "alt": "The cast performing Beauty and the Beast at Spring Greek Sing", "caption": "Beauty and the Beast with Tri Delta and Kappa Phi Lambda, Spring 2026.", "title": "First place overall show", "text": "The spring production earned first place overall show, second place philanthropy total and Philanthropy’s Choice from Cancer Bridges. The full event raised $33,000 across all participants."}, {"image": "gs-cinderella-3.webp", "width": 900, "height": 674, "alt": "The Cinderella cast performing together onstage", "caption": "Cinderella with Alpha Chi Omega, Fall 2026.", "title": "Second in philanthropy", "text": "The chapter returned to the stage that fall with Cinderella, performed with Alpha Chi Omega, and placed second in philanthropy."}])}

            <section class="cta"><h2>Take part in the next one.</h2><div><p>Meet the brothers and ask about performing, rehearsals and the work behind a show.</p><a class="button" href="rush.html">Meet the brothers</a></div></section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "leadership.html", title: "Leadership",
        kicker: "Chapter life", h1: "Chapter officers",
        standfirst: "Brothers elect the officers who run chapter operations.",
        sub: null,
        body: `            <!-- Add approved officer portraits as they become available:
                 <div class="holder stone portrait"><img src="images/officers/first-last.webp" alt="First Last"></div>
                 Photos are cropped to a square, so keep the face near the centre. About 800px wide is plenty. -->
            <section class="roster">
                <h2>Executive team</h2>
                <ol>
                    <li>
                        <div class="holder stone portrait">
                            <img src="images/officers/joshwang.png" alt="Joshua Wang">
                        </div>
                        <b>Joshua Wang &apos;28</b><span>President / Eminent Commander</span><em>Josh studies Computational Finance and Computer Science, hailing from Guangzhou, China. Involved in multiple clubs across CMU, he spends most of his time outside of Delta Sigma with the rowing team.</em>
                    </li>
                    <li>
                        <b>Henry Kane &apos;29</b><span>Vice President / Lieutenant Commander</span><em>Henry is a theater major from Andover, MA. As Lieutenant Commander, he helps coordinate the chapter’s internal operations.</em>
                    </li>
                    <li>
                        <div class="holder stone portrait">
                            <img src="images/officers/mikejoyce.png" alt="Mike Joyce">
                        </div>
                        <b>Michael Joyce &apos;28</b><span>Treasurer</span><em>As Treasurer, Michael looks after the chapter’s budget and finances.</em>
                    </li>
                    <li>
                        <b>Evan Kuo &apos;29</b><span>Chaplain</span><em>As Chaplain, Evan helps care for brotherhood and chapter ceremonies.</em>
                    </li>
                    <li>
                        <b>Colin Hairabedian &apos;29</b><span>Marshal</span><em>As Marshal, Colin helps guide candidates through the joining process.</em>
                    </li>
                    <li>
                        <b>Jet Li &apos;30</b><span>Recorder</span><em>As Recorder, Jet keeps chapter records and documents its activities.</em>
                    </li>
                </ol>
            </section>
            <section class="roster alt">
                <h2>Chapter Officers</h2>
                <ol>
                    <li>
                        <b>Santiago Lisa &apos;27</b><span>Alumni Chair</span><em>As Alumni Chair, Santiago helps keep the current chapter connected with alumni.</em>
                    </li>
                    <li>
                        <b>Luis Hierro &apos;27</b><span>Buggy Chair</span><em>As Buggy Chair, Luis coordinates the chapter’s ESP Racing program.</em>
                    </li>
                    <li>
                        <b>Anthony Perugini</b><span>Rush Chair</span><em>As Rush Chair, Anthony helps prospective members meet the chapter and learn about joining.</em>
                    </li>
                </ol>
            </section>
            <section class="figure">
                <img class="shot" src="images/fsl-awards.webp" alt="Brothers on stage at the Tartan FSL Awards holding certificates" width="900" height="608" loading="lazy">
                <p class="caption">Brothers at the Tartan FSL Awards, February 2026.</p>
            </section>

            <!-- Editorial: add each officer’s approved interests, major and portrait when available. Roster preserved from the December 2026 chapter update. -->`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "scholarship.html", title: "Scholarship",
        kicker: "Scholarship", h1: "Scholarship",
        standfirst: "Academic achievement and a place to study at 1085 Morewood.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">Academic life at the house.</p>
                <p>At the Tartan FSL Awards in February 2026 the chapter took home three: the <b>Academic Excellence Award</b>, <b>Spring '25 New Member Academic Achievement</b>, and the <b>Emerging Leaders</b> award for Michael Alayon.</p>
                <p>The house was set up to support that. A library space was added in autumn 2025 specifically for studying, alongside the new dining tables.</p>
            </section>

            <section class="figure">
                <img class="shot" src="images/fsl-awards.webp" alt="Brothers on stage at the Tartan FSL Awards holding certificates" width="900" height="608" loading="lazy">
                <p class="caption">The Tartan FSL Awards, February 2026.</p>
            </section>

            <section class="prose">
                <h2>Across majors</h2>
                <p>The autumn 2025 class of thirteen brothers came in with majors ranging from Computer Science and Neuroscience to Music and Design and Production.</p>
            </section>
            ${cta("Visit the house", "Ask the brothers about academics and life at Carnegie Mellon.", "Meet the brothers", "rush.html")}
            <!-- Editorial: Chapter GPA, study hours, and the tutoring or mentoring arrangements between years. Note that “Scholarship” here means academic performance, not money awarded — if the chapter does award money, that needs its own section. -->
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "career.html", title: "Careers",
        kicker: "Careers", h1: "Careers",
        standfirst: "Our brothers work in technology, finance, consulting and robotics, and pursue research at Carnegie Mellon.",
        sub: null,
        body: `            <section class="companies" aria-labelledby="companies-title">
                <div class="companies-intro"><h2 id="companies-title">Where brothers have gone</h2><p>Selected companies and research institutes where brothers have worked:</p></div>
                <div class="company-filter-bar" id="company-filter-bar" hidden>
                    <div class="company-filters" role="group" aria-label="Filter placements by category">
                        ${["All", "Tech", "Engineering", "Business", "Quant"].map(category => `<button type="button" data-company-filter="${category}" aria-pressed="${category === "All"}" aria-controls="company-results">${category}</button>`).join("\n                        ")}
                    </div>
                    <p class="company-filter-count" id="company-filter-count" role="status" aria-live="polite" aria-atomic="true">${COMPANIES.length} organizations</p>
                </div>
                <ul class="company-names" id="company-results">${COMPANIES.map(c => `<li data-company-categories="${c.categories.join(" ")}"><div class="company-logo${c.tone ? ` company-logo--${c.tone}` : ""}"><img src="images/companies/${c.logo}" alt="${esc(c.name)}" width="${c.width}" height="${c.height}" loading="lazy" decoding="async"></div></li>`).join("\n") }</ul>
                <p class="company-note">More alumni stories coming soon.</p>
            </section>
            <section class="prose">
                <p class="lead">A connection that reaches beyond your time at CMU.</p>
                <p>The chapter’s alumni return for Carnival, stay involved with the house and work alongside the current buggy team. In 2026, an alumnus returned to help improve the brakes on Jaeger.</p>
                <p>More than fifty alumni returned for Carnival in 2023. CMU Fraternity and Sorority Life recognised the chapter for alumni engagement that year.</p>
            </section>

            <section class="figure">
                <img class="shot" src="images/grad-lawn.webp" alt="Seniors on the lawn holding a friend sideways across the front of the group" width="1200" height="800" loading="lazy">
                <p class="caption">Senior send-off, Class of 2024.</p>
            </section>

            <section class="cards">
                <article><img class="shot" src="images/grad-2023.webp" alt="The Class of 2023 in caps, gowns and Sigma Nu stoles" width="1200" height="824" loading="lazy"><h3>Class of 2023</h3><p>In stoles outside the ceremony.</p></article>
                <article><img class="shot" src="images/grad-sendoff.webp" alt="The Class of 2024 in stoles in front of a carved stone doorway" width="1200" height="800" loading="lazy"><h3>Class of 2024</h3><p>Senior send-off at the end of the year.</p></article>
                <article><img class="shot" src="images/alumni-award.webp" alt="Certificate of Fraternity and Sorority Life Excellence for 2023 Alumni Engagement" width="900" height="900" loading="lazy"><h3>Alumni engagement</h3><p>Recognised by CMU Fraternity and Sorority Life, 2023.</p></article>
            </section>

            <section class="prose">
                <h2>Find a brother</h2>
                <p>The full roster, kept current by the chapter historian, lives at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>. Alumni can also connect through the chapter’s <a class="text-link" href="https://www.facebook.com/groups/382287891884198">Facebook group</a>.</p>
                <p>Alumni chapter: <a class="text-link" href="mailto:dssnalumnichapter@gmail.com">dssnalumnichapter@gmail.com</a><br>
                </p>
            </section>

            <section class="cta">
                <h2>Are you an alum?</h2>
                <div>
                    <p>Share a career update or a story from your time in the chapter.</p>
                    <a class="button" href="mailto:dssnalumnichapter@gmail.com">Email the alumni chapter</a>
                </div>
            </section>
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "donate.html", title: "Donate",
        kicker: "Support the chapter", h1: "Donate",
        standfirst: "Help us to excel and continue our legacy.",
        sub: null,
        body: `            <section class="prose pinegrow-ui-helper-relative">
                <p class="lead">Every Donation Counts.</p>
                <p>Your donations are greatly appreciated, and help the active chapter to continue its best work! Past giving has funded expenses for Spring Carnival events and merchandise, ESP Racing buggy development, and new additions and improvements to the house.&nbsp;</p>
                <p>Donations are made through Carnegie Mellon&apos;s giving page, which you can access below. <b>Be sure to select &quot;Other&quot; in the designation box, and enter &quot;Sigma Nu&rdquo; </b>so that the gift reaches the chapter!</p>
                <p><a class="button" href="https://givenow.cmu.edu/campaigns/42524/donations/new?a=7656790">Give through CMU</a></p>
            </section>
            <section class="figure">
                <img class="shot" src="images/house-neon.webp" alt="A yellow Sigma Nu neon sign" width="1200" height="900" loading="lazy">
                <p class="caption">One of the autumn 2025 additions to the living room.</p>
            </section>
            <!-- Editorial: Confirm the CMU giving link still points at the right campaign before this page is promoted anywhere. Delta Sigma of Sigma Nu, Inc. is a 501(c)(3), so the tax-deductibility wording should be checked by whoever handles the chapter's filings. -->
            <section class="cta">
                <h2>Stay in touch</h2>
                <div>
                    <p>Alumni: tell us where you landed and what you are working on.</p>
                    <a class="button" href="mailto:dssnalumnichapter@gmail.com">Email the alumni chapter</a>
                </div>
            </section>
        `,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "rush.html", title: "Rush",
        kicker: "Recruitment", h1: "Rush Sigma Nu",
        standfirst: "Meet us at 1085 Morewood. Come to an open event, see the house and ask about what you could be part of.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">You do not need to know anyone here to walk in.</p>
                <p>Visit us on Carnegie Mellon’s Greek Quad at <b>1085 Morewood Avenue, Pittsburgh, PA</b>. The next recruitment schedule is not posted here yet. Contact Anthony Perugini, Rush Chair, through the chapter email to arrange a visit or ask about upcoming events.</p>
                <p><a class="button" href="mailto:sigmanucmu@gmail.com?subject=Meeting%20Sigma%20Nu">Arrange a visit</a></p>
                <p><a class="text-link" href="https://www.google.com/maps/search/?api=1&amp;query=1085+Morewood+Avenue+Pittsburgh+PA">Get directions</a> &middot; <a class="text-link" href="https://www.instagram.com/sigmanucmu/">Follow @sigmanucmu</a></p>
            </section>

            <section class="figure">
                <img class="shot" src="images/fall-class.webp" alt="Brothers in suits in the Fall 2025 new member class group photo" width="800" height="601" loading="lazy">
                <p class="caption">The autumn 2025 class.</p>
            </section>

            <section class="schedule">
                <h2>What a rush week looks like</h2>
                <p>This is the <b>past Fall 2026 schedule</b>, shown as an example of rush events. Dates for the next one will be posted here and on <a class="text-link" href="https://www.instagram.com/sigmanucmu/">Instagram</a>.</p>
                <div class="schedule-cols">
                    <div>
                        <h3>Open to everyone</h3>
                        <ol>
                            <li><b>FSL Bash</b><span>Aug 23</span></li>
                            <li><b>Burgers and dogs</b><span>Aug 31</span></li>
                            <li><b>Wings of Death</b><span>Sep 1</span></li>
                            <li><b>Game night</b><span>Sep 3</span></li>
                            <li><b>Waffles and ice cream</b><span>Sep 4</span></li>
                            <li><b>SigNu cookout</b><span>Sep 7</span></li>
                        </ol>
                    </div>
                    <div>
                        <h3>Invite only</h3>
                        <ol>
                            <li><b>Kennywood</b><span>Sep 5</span></li>
                            <li><b>Bid dinner</b><span>Sep 11</span></li>
                            <li><b>Candidate ceremony</b><span>Sep 12</span></li>
                        </ol>
                    </div>
                </div>
            </section>

            <section class="prose" aria-labelledby="rush-questions">
                <h2 id="rush-questions">Before you come by</h2>
                <div class="questions">
                    <details><summary>What is an open rush event?</summary><p>A chance to meet the chapter and spend time together. The Fall 2026 events included a cookout, game night, and waffles and ice cream. The next schedule will be shared here and on Instagram.</p></details>
                    <details><summary>Where do I go?</summary><p>1085 Morewood Avenue, on Carnegie Mellon’s Greek Quad. Email <a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a> to arrange a visit.</p></details>
                    <details><summary>What can I ask about?</summary><p>Ask about Buggy, Greek Sing, alumni connections, Retreat, formals and life at the house. The Rush Chair can also explain dues, eligibility, time commitments and the joining process.</p></details>
                </div>
            </section>

            <section class="cta">
                <h2>Come by 1085 Morewood</h2>
                <div>
                    <p>Meet the brothers, see the house and ask us anything.</p>
                    <a class="button" href="mailto:sigmanucmu@gmail.com">Email us</a>
                </div>
            </section>
`,
    },
];

for (const p of PAGES) writeFileSync(p.file, responsiveImages(page(p)).replace(/[\t ]+\n/g, "\n"));

/* index.html is hand-written, but its asset links still need the same
   versioning, so patch them in place. */
if (!process.argv.includes("--inner-only")) {
let home = readFileSync("index.html", "utf8");
const before = home;
home = responsiveImages(home);
home = home.replace(/src="js\/sound\.js(\?v=[a-f0-9]+)?"/g, `src="${ver("js/sound.js")}"`);
home = home.replace(/<!-- HOME_NEWS_START -->[\s\S]*?<!-- HOME_NEWS_END -->/, `<!-- HOME_NEWS_START -->\n${NEWS.slice(0, 2).map(newsCard).join("\n")}\n                        <!-- HOME_NEWS_END -->`);
home = home
    .replace(/href="css\/base\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/base.css")}"`)
    .replace(/href="css\/home\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/home.css")}"`)
    .replace(/src="js\/home\.js(\?v=[a-f0-9]+)?"/g, `src="${ver("js/home.js")}"`);
if (home !== before) {
    writeFileSync("index.html", home);
    console.log("index.html asset versions updated");
}
}
console.log(`generated ${PAGES.length} pages`);
console.log(PAGES.map((p) => p.file).join("  "));
