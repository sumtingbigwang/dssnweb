/* Generates the inner pages so the header, footer and sub-navs stay identical
   across all of them. Plain HTML has no includes, so this stands in for them:
   edit NAV or the shell below, re-run `node build-pages.mjs`, and every page
   picks the change up. It does not touch index.html.

   Content comes from Resources/chapter/CONTENT.md, which cites its sources
   (three alumni newsletters and the chapter Instagram). Anything still unknown
   is left in a visible .todo block rather than invented. */
import { writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";

/* Cache busting. GitHub Pages serves stylesheets with a long cache life, so a
   returning visitor can get yesterday's CSS against today's HTML. Each asset
   link carries a hash of its own contents, so the URL changes exactly when the
   file does. base.css is linked directly rather than @imported, because an
   @import URL cannot be versioned from here. */
const ver = (f) => `${f}?v=${createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 8)}`;

const NAV = [
    { label: "Values",      href: "values.html" },
    { label: "Traditions",  href: "traditions.html" },
    { label: "Leadership",  href: "leadership.html" },
    { label: "Scholarship", href: "scholarship.html" },
    { label: "Career",      href: "career.html" },
    { label: "Donate",      href: "donate.html" },
];
const CTA = { label: "Rush", href: "rush.html" };

const SUBNAV = {
    values: [
        { label: "Our Creed",   href: "values.html" },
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

const GIVE = "https://givenow.cmu.edu/campaigns/42524/donations/new?a=7656790";
const ALUMNI_EMAIL = "dssnalumnichapter@gmail.com";
const INSTAGRAM = "https://www.instagram.com/sigmanucmu/";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
            <p><b>Delta Sigma of Sigma Nu</b><br>1085 Morewood Ave, Pittsburgh, PA</p>
            <p><a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a><br><a href="${INSTAGRAM}">@sigmanucmu</a></p>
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
        <link rel="preload" href="fonts/besley.woff2" as="font" type="font/woff2" crossorigin>
        <link rel="stylesheet" href="${ver("css/base.css")}">
        <link rel="stylesheet" href="${ver("css/page.css")}">
    </head>
    <body>
        <a class="skip-link" href="#main">Skip to content</a>
${header(o.file)}

        <main id="main">
            <section class="intro">
                <p class="kicker">${esc(o.kicker)}</p>
                <h1>${esc(o.h1)}</h1>
                <p class="standfirst">${esc(o.standfirst)}</p>
            </section>${subnav(o.sub, o.file)}

${o.body}
        </main>

${footer}
        <script src="${ver("js/home.js")}"></script>
    </body>
</html>
`;

/* A real photograph. `w`/`h` keep the box reserved so nothing jumps on load. */
const photo = (src, alt, w, h, cls = "") =>
    `<img class="shot${cls ? " " + cls : ""}" src="images/${src}.webp" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy">`;

const todo = (what) => `            <section class="todo">
                <b>Still to come</b>
                <p>${what}</p>
            </section>`;

const cta = (h, p, label, href) => `            <section class="cta">
                <h2>${h}</h2>
                <div>
                    <p>${p}</p>
                    <a class="button" href="${href}">${label}</a>
                </div>
            </section>`;

const PAGES = [
    /* ------------------------------------------------------------------ */
    {
        file: "values.html", title: "Values", kicker: "Values", h1: "Love, Honor, Truth",
        standfirst: "The three words the chapter has been built on since 1916.",
        sub: "values",
        body: `            <section class="motto">
                <b>Love</b><i>&#10022;</i><b>Honor</b><i>&#10022;</i><b>Truth</b>
            </section>

            <section class="prose">
                <p class="lead">Sigma Nu was founded in opposition to hazing, and that is still the point.</p>
                <p>Sigma Nu began at the Virginia Military Institute in 1869, founded by cadets who had seen hazing at close range and wanted a fraternity built on something else. Delta Sigma brought that to Carnegie Tech in 1916 and has operated continuously ever since.</p>
                <p>The chapter's Instagram bio puts it in seven words: <i>Delta Sigma Chapter. Established 1916. Love. Honor. Truth.</i> Brothers and alumni address each other as Knights.</p>
            </section>

            <section class="figure">
                ${photo("initiation", "The chapter gathered together on initiation night, spring 2024", 900, 675)}
                <p class="caption">Initiation night, spring 2024.</p>
            </section>

${todo("The full creed text, the Honor Code, and the chapter's written position on hazing — the page a parent is most likely to read.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "brotherhood.html", title: "Brotherhood", kicker: "Values", h1: "Small enough that everyone knows your name",
        standfirst: "Twenty-one brothers live at 1085 Morewood. The rest of the chapter is there most days anyway.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">You are cared for by everyone, and you have nothing to prove to anyone except your best self.</p>
                <p>Thirteen men joined in the autumn of 2025, studying Computer Science, Neuroscience, Music, and Design and Production. Nobody here needed to know a brother before they walked in.</p>
                <p>The house is on the Greek Quad, with a garage for the buggy and a basement where chapter meets every week.</p>
            </section>

            <section class="figure">
                ${photo("chapter-cookout", "A large outdoor cookout with brothers, friends and families in a brick courtyard", 1600, 1200)}
                <p class="caption">Spring Carnival. Alumni, families and friends all turn up.</p>
            </section>

            <section class="cards">
                <article>${photo("grad-lawn", "Seniors on the lawn holding a friend sideways across the front of the group", 1200, 800)}<h3>Four years later</h3><p>The same people, on the way out.</p></article>
                <article>${photo("initiation", "The chapter gathered on initiation night", 900, 675)}<h3>Initiation</h3><p>The night the chapter stops being people you live near.</p></article>
                <article>${photo("fall-class", "The autumn 2025 class in suits", 800, 601)}<h3>Your class</h3><p>Thirteen men joined in autumn 2025. You go through it together.</p></article>
            </section>

            <section class="prose">
                <h2>The things we do every year</h2>
                <p><b>Spring Carnival</b> brings the alumni back for buggy, a Unity dinner and a Saturday picnic. <b>Retreat</b> is a night at a house in rural Pennsylvania with a barbecue, dodgeball and skits. Every February the chapter paints the Fence.</p>
            </section>

${todo("Photographs of Retreat and painting the Fence. The Fence post from February 2026 is a video, so a still needs pulling from it.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "service.html", title: "Service", kicker: "Values", h1: "Giving back, together",
        standfirst: "Greek Sing is the chapter's largest philanthropic effort, and it has placed in the top two for philanthropy twice in 2026.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Values are what you do when no one is keeping score.</p>
                <p>The chapter's biggest philanthropic push each year runs through Greek Sing. The spring 2026 production of <i>Beauty and the Beast</i>, staged with Tri Delta and Kappa Phi Lambda, helped the event raise <b>$33,000</b>, and took 2nd Place Philanthropy Total along with Philanthropy's Choice for Cancer Bridges. That autumn's <i>Cinderella</i>, with Alpha Chi Omega, placed 2nd in philanthropy again.</p>
            </section>

            <section class="cards">
                <article>${photo("gs-cinderella-3", "The cast of Cinderella on stage at Greek Sing", 900, 608)}<h3>$33k raised</h3><p>Greek Sing, spring 2026, with Tri Delta and Kappa Phi Lambda.</p><a class="text-link" href="greek-sing.html">More on Greek Sing</a></article>
                <article>${photo("fsl-awards", "Brothers on stage at the Tartan FSL Awards with their certificates", 900, 608)}<h3>Recognised</h3><p>Philanthropy's Choice went to Cancer Bridges, chosen by the beneficiary.</p></article>
            </section>

${todo("The causes the chapter supports outside Greek Sing, any annual service events, and hours or totals if the chapter tracks them.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "history.html", title: "History", kicker: "Values", h1: "Since 1916",
        standfirst: "The oldest continually operating fraternity at Carnegie Mellon. 2026 was the chapter's 110th year.",
        sub: "values",
        body: `            <section class="prose">
                <p class="lead">Forty-six men and a charter.</p>
                <p>In 1916 Robert Lee Edward Wildman recruited forty-five other men at Carnegie Tech and signed the charter that founded Delta Sigma. Four years later the chapter entered the first Sweepstakes race with a four-wheeled buggy called the Chariot, helping start a tradition the university still keeps.</p>
                <p>The chapter has moved house several times. Alumni from 1973 still tell stories about living in what they called the Sigma Nu mansion, before 1055 Morewood was built. In the autumn of 2024 the chapter moved into 1085 Morewood, a newly renovated house that was formerly SAE's, and held its first rush on the Greek Quad in over a decade.</p>
            </section>

            <section class="figure">
                ${photo("chapter-quad-return", "Brothers, alumni and guests gathered on the patio around large gold Sigma Nu letters", 1600, 933)}
                <p class="caption">Back on the Greek Quad, 2024. The same photograph is the cover of the Spring 2026 <i>Plaid Brotherhood</i>.</p>
            </section>

            <section class="cards">
                <article><div class="holder sepia"><span>Founding class, 1916</span></div><h3>1916</h3><p>Robert Lee Edward Wildman and forty-five others sign the charter at Carnegie Tech.</p></article>
                <article><div class="holder gold"><span>The Chariot, 1920</span></div><h3>1920</h3><p>Delta Sigma enters the first Sweepstakes race with a four-wheeled buggy called the Chariot.</p></article>
                <article>${photo("grad-crest", "Graduates in front of a painted crest and Sigma Nu letters", 900, 675)}<h3>2024</h3><p>The chapter returns to the Greek Quad at 1085 Morewood.</p></article>
            </section>

            <section class="prose">
                <h2>The archive</h2>
                <p>Thirty-nine chapter composites survive, from 1953 to 2002, each one a full year of brothers photographed together. Sixteen of them now appear in the opening sequence of this site's home page, which runs from 1916 to today.</p>
                <p>Dave Jamroga led an effort at Carnival 2025 to digitise them, and Recorder and historian Tom&aacute;s Gon&ccedil;alves runs the ongoing work. The full roster, badge №1 to №1580, is kept at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>.</p>
                <p>Booth belongs on this page rather than on Traditions: Delta Sigma took part in it decades ago, alongside Sweepstakes and Greek Sing, but the chapter does not compete in it today.</p>
            </section>

            <section class="archive">
                <ol>
                    <li><img src="images/archive/1953.webp" alt="The chapter composite for 1953" width="620" height="440" loading="lazy"><b>1953</b></li>
                    <li><img src="images/archive/1962.webp" alt="The chapter composite for 1962" width="620" height="440" loading="lazy"><b>1962</b></li>
                    <li><img src="images/archive/1971.webp" alt="The chapter composite for 1971" width="620" height="440" loading="lazy"><b>1971</b></li>
                    <li><img src="images/archive/1985.webp" alt="The chapter composite for 1985" width="620" height="440" loading="lazy"><b>1985</b></li>
                    <li><img src="images/archive/1997.webp" alt="The chapter composite for 1997" width="620" height="440" loading="lazy"><b>1997</b></li>
                    <li><img src="images/archive/2002.webp" alt="The chapter composite for 2002" width="620" height="440" loading="lazy"><b>2002</b></li>
                </ol>
                <p class="caption">Six of the thirty-nine surviving composites.</p>
            </section>

${todo("Photographs for 1916 through to the 1940s, and for 2003 onward. The composites cover 1953 to 2002; everything either side of that is still missing.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "traditions.html", title: "Traditions", kicker: "Traditions", h1: "We helped start these",
        standfirst: "Delta Sigma entered the first Sweepstakes race in 1920. A century on, we are still at it.",
        sub: "traditions",
        body: `            <section class="cards">
                <article>${photo("buggy-race", "A black buggy at speed with the crowd blurred behind it", 1500, 958)}<h3>Buggy</h3><p>Racing as ESP since the Chariot in 1920. Fifth place in 2026, the first men's placing since 2022.</p><a class="text-link" href="buggy.html">More on Buggy</a></article>
                <article>${photo("gs-cinderella-1", "The Prince and Cinderella centre stage at Greek Sing", 900, 608)}<h3>Greek Sing</h3><p>First place overall show in spring 2026, and second in philanthropy twice that year.</p><a class="text-link" href="greek-sing.html">More on Greek Sing</a></article>
                <article>${photo("chapter-cookout", "A large outdoor cookout with brothers, friends and families", 1600, 1200)}<h3>Spring Carnival</h3><p>Alumni come back for buggy, a welcome lunch, a Unity dinner, and a Saturday picnic. More than fifty came in 2023.</p></article>
            </section>

            <section class="prose">
                <h2>And the ones that are just ours</h2>
                <p>Retreat, a night at a house in rural Pennsylvania. Unity dinners at the house. Spring Formal. Painting the Fence every February.</p>
                <p>The chapter does not currently compete in Booth, so it is not listed here. Its history is on the <a class="text-link" href="history.html">History</a> page.</p>
            </section>`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "buggy.html", title: "Buggy", kicker: "Traditions", h1: "ESP Racing",
        standfirst: "Fifth place in 2026 — the first time the men's team placed since 2022.",
        sub: "traditions",
        body: `            <section class="figure">
                ${photo("buggy-race", "A black buggy at speed during Spring Carnival", 1500, 958)}
                <p class="caption">Spring Carnival, 2023 — the year the team rolled a brand-new buggy and reached the second day of racing for the first time in over ten years.</p>
            </section>

            <section class="prose">
                <p class="lead">Building, pushing and driving a buggy takes a whole chapter.</p>
                <p>Delta Sigma races as ESP, and has done so since entering the very first Sweepstakes race in 1920 with the Chariot. The team currently runs two buggies: <b>Jaeger</b>, for the Women's and Men's A teams, and <b>Krait</b>, for the Men's B team.</p>
                <p>Alumni still turn up to build. One, known to everyone as Dicky, came back to improve the brakes on Jaeger.</p>
            </section>

            <section class="cards">
                <article>${photo("buggy-push", "A pusher running behind a black buggy during practice", 1000, 750)}<h3>Push practice</h3><p>Early mornings on the street long before Carnival.</p></article>
                <article>${photo("buggy-driver", "Two team members sitting with the buggy and a driver's helmet", 1200, 800)}<h3>Drivers</h3><p>Dylan Bonnano drove for the 2025&ndash;26 season.</p></article>
                <article>${photo("buggy-trophy", "ESP Racing with the fifth place trophy", 900, 810)}<h3>Fifth, 2026</h3><p>The first men's placing since 2022.</p></article>
            </section>

            <section class="roster">
                <h2>2025&ndash;26 team</h2>
                <ol>
                    <li><b>Luis Hierro</b><span>Buggy Chair and programme manager</span></li>
                    <li><b>Colin Sherlock</b><span>Push Captain</span></li>
                    <li><b>Dylan Bonnano</b><span>Driver</span></li>
                </ol>
            </section>

${todo("The full roster beyond the three named in the Spring 2026 newsletter, the current season's results, and how a new member joins the team. The engraving on the 2026 Sweepstakes award is too small to read in the photo we have — worth confirming what it says.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "greek-sing.html", title: "Greek Sing", kicker: "Traditions", h1: "Greek Sing",
        standfirst: "First place overall show in spring 2026, and second in philanthropy twice that year.",
        sub: "traditions",
        body: `            <section class="prose">
                <p class="lead">Two shows a year, staged with a sorority, and judged as much on what they raise as on what happens on stage.</p>
                <p><b>Spring 2026 &mdash; <i>Beauty and the Beast</i></b>, with Tri Delta and Kappa Phi Lambda. The event raised $33,000 across all participants. Delta Sigma took 1st Place Overall Show, 2nd Place Philanthropy Total, and Philanthropy's Choice from Cancer Bridges.</p>
                <p><b>Autumn 2026 &mdash; <i>Cinderella</i></b>, with Alpha Chi Omega, which placed 2nd in philanthropy.</p>
            </section>

            <section class="cards">
                <article>${photo("gs-cinderella-1", "The Prince and Cinderella centre stage", 900, 608)}<h3>Cinderella</h3><p>With Alpha Chi Omega, autumn 2026.</p></article>
                <article>${photo("gs-cinderella-2", "A stepsister in a red wig plays to the crowd", 900, 608)}<h3>The stepsisters</h3><p>Playing to the back row.</p></article>
                <article>${photo("gs-cinderella-4", "A solo in a red gown with the men's chorus behind", 900, 608)}<h3>The chorus</h3><p>The men's chorus behind the solo.</p></article>
            </section>

${todo("Photographs of Beauty and the Beast. The ones on Instagram have the chapter's gold graphic frame printed over them, so the originals are needed from whoever shot the show.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "leadership.html", title: "Leadership", kicker: "Leadership", h1: "Meet the executive team",
        standfirst: "The officers who run the chapter, and what each of them is actually responsible for.",
        sub: null,
        body: `            <section class="roster">
                <h2>Executive team</h2>
                <ol>
                    <li><b>Zach Berger</b><span>Eminent Commander</span><em>Represents the fraternity to the university, IFC and the FSL office, oversees the chapter, and is the link to alumni.</em></li>
                    <li><b>Justin Lee</b><span>Lieutenant Commander</span><em>Runs internal operations, chairs the Executive Committee, manages the officers and oversees the Judicial Board.</em></li>
                    <li><b>Colin Sherlock</b><span>Chaplain</span><em>Looks after brotherhood, helps settle conflicts, and oversees ritual and ceremonies.</em></li>
                    <li><b>Josh Wang</b><span>Treasurer</span><em>Manages the chapter's money, dues, alumni donations and budget.</em></li>
                    <li><b>Brian Woo</b><span>Marshal</span><em>Guides and trains candidates until they become active brothers.</em></li>
                    <li><b>Chris Nam</b><span>Marshal</span><em>Guides and trains candidates until they become active brothers.</em></li>
                </ol>
            </section>

            <section class="roster alt">
                <h2>Also serving</h2>
                <ol>
                    <li><b>Santiago Lisa</b><span>Alumni Chair</span></li>
                    <li><b>Tom&aacute;s Gon&ccedil;alves</b><span>Recorder and historian</span></li>
                    <li><b>Luis Hierro</b><span>Buggy Chair</span></li>
                    <li><b>Marco Vilet</b><span>Rush contact</span></li>
                </ol>
            </section>

            <section class="figure">
                ${photo("fsl-awards", "Brothers on stage at the Tartan FSL Awards holding certificates", 900, 608)}
                <p class="caption">Three awards at the Tartan FSL Awards, February 2026.</p>
            </section>

${todo("This roster is taken from the chapter's own Instagram post of 24 February 2026 and the Spring 2026 newsletter. Check whether there has been an election since, and confirm each brother is happy to be named here.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "scholarship.html", title: "Scholarship", kicker: "Scholarship", h1: "Scholarship",
        standfirst: "Academic Excellence Award, and a New Member Academic Achievement award on top of it.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">Academics come first, and the chapter has the awards to show for it.</p>
                <p>At the Tartan FSL Awards in February 2026 the chapter took home three: the <b>Academic Excellence Award</b>, <b>Spring '25 New Member Academic Achievement</b>, and the <b>Emerging Leaders</b> award for Michael Alayon.</p>
                <p>The house was set up to support that. A library space was added in autumn 2025 specifically for studying, alongside the new dining tables.</p>
            </section>

            <section class="figure">
                ${photo("fsl-awards", "Brothers on stage at the Tartan FSL Awards holding certificates", 900, 608)}
                <p class="caption">The Tartan FSL Awards, February 2026.</p>
            </section>

            <section class="prose">
                <h2>Every school on campus</h2>
                <p>The autumn 2025 class of thirteen brothers came in with majors ranging from Computer Science and Neuroscience to Music and Design and Production.</p>
            </section>

${todo("Chapter GPA, study hours, and the tutoring or mentoring arrangements between years. Note that “Scholarship” here means academic performance, not money awarded — if the chapter does award money, that needs its own section.")}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "career.html", title: "Career", kicker: "Career", h1: "1,535 brothers, and most of them answer",
        standfirst: "The chapter has initiated men every decade since 1915. That is the network you join.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">A fraternity's career value is just its alumni, and how many of them pick up the phone.</p>
                <p>Delta Sigma has been at Carnegie Mellon since 1916 and has never gone dark. The roster runs from badge №1 in 1915 to №1580 today, which is a century of brothers across every school on campus.</p>
                <p>They come back, too. More than fifty alumni returned for Carnival in 2023, and some of them spend the weekend working on the buggy. CMU Fraternity and Sorority Life recognised the chapter for alumni engagement that year.</p>
            </section>

            <section class="figure">
                ${photo("grad-lawn", "Seniors on the lawn holding a friend sideways across the front of the group", 1200, 800)}
                <p class="caption">Senior send-off. Everyone in this photograph is now part of the network.</p>
            </section>

            <section class="cards">
                <article>${photo("grad-2023", "The Class of 2023 in caps, gowns and Sigma Nu stoles", 1200, 824)}<h3>Class of 2023</h3><p>In stoles outside the ceremony.</p></article>
                <article>${photo("grad-sendoff", "The Class of 2024 in stoles in front of a carved stone doorway", 1200, 800)}<h3>Class of 2024</h3><p>Senior send-off at the end of the year.</p></article>
                <article>${photo("alumni-award", "Certificate of Fraternity and Sorority Life Excellence for 2023 Alumni Engagement", 900, 900)}<h3>Alumni engagement</h3><p>Recognised by CMU Fraternity and Sorority Life, 2023.</p></article>
            </section>

            <section class="prose">
                <h2>Find a brother</h2>
                <p>The full roster, kept current by the chapter historian, lives at <a class="text-link" href="https://www.sigmanuds.org/">sigmanuds.org</a>. Alumni are mapped by where they landed in the <a class="text-link" href="http://registry.sigmanuds.org">chapter registry</a>.</p>
                <p>Alumni chapter: <a class="text-link" href="mailto:${ALUMNI_EMAIL}">${ALUMNI_EMAIL}</a><br>
                Facebook group: <a class="text-link" href="https://www.facebook.com/groups/382287891884198">Delta Sigma alumni</a></p>
            </section>

${todo("Where brothers actually work. The plan is to feature a handful of current brothers and recent graduates — name, major, class year, role and company — the way the chapter's own Instagram already features the exec team. That has to come from brothers volunteering their own details, not from looking them up, so it is a question for the group chat rather than something the site can gather on its own.")}

${cta("Are you an alum?", "Tell us where you landed. We would like to put you on this page.", "Email the alumni chapter", "mailto:" + ALUMNI_EMAIL)}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "donate.html", title: "Donate", kicker: "Support the chapter", h1: "Donate",
        standfirst: "Give through Carnegie Mellon, and type “Sigma Nu” in the designation box.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">Gifts go straight into things brothers use.</p>
                <p>Past giving has paid for Retreat, new mattresses, recruitment shirts, and bagels and coffee for the early-morning buggy practices before Carnival.</p>
                <p>Donations are made through Carnegie Mellon's giving page. <b>Type &ldquo;Sigma Nu&rdquo; in the designation box</b> so the gift reaches the chapter.</p>
                <p><a class="button" href="${GIVE}">Give through CMU</a></p>
            </section>

            <section class="figure">
                ${photo("house-neon", "A yellow Sigma Nu neon sign", 1200, 900)}
                <p class="caption">One of the autumn 2025 additions to the living room.</p>
            </section>

${todo("Confirm the CMU giving link still points at the right campaign before this page is promoted anywhere. Delta Sigma of Sigma Nu, Inc. is a 501(c)(3), so the tax-deductibility wording should be checked by whoever handles the chapter's filings.")}

${cta("Stay in touch", "Alumni: tell us where you landed and what you are working on.", "Email the alumni chapter", "mailto:" + ALUMNI_EMAIL)}`,
    },
    /* ------------------------------------------------------------------ */
    {
        file: "rush.html", title: "Rush", kicker: "Recruitment", h1: "Dare to be one of us",
        standfirst: "Come by 1085 Morewood, meet the brothers, and ask us anything.",
        sub: null,
        body: `            <section class="prose">
                <p class="lead">You do not need to know anyone here to walk in.</p>
                <p>Thirteen brothers joined in the autumn of 2025, with majors from Computer Science and Neuroscience to Music and Design and Production. Every rush event is at 1085 Morewood unless we say otherwise.</p>
            </section>

            <section class="figure">
                ${photo("fall-class", "Brothers in suits in the Fall 2025 new member class group photo", 800, 601)}
                <p class="caption">The autumn 2025 class.</p>
            </section>

            <section class="schedule">
                <h2>What a rush week looks like</h2>
                <p>This was the autumn 2026 schedule. Dates for the next one will be posted here and on <a class="text-link" href="${INSTAGRAM}">Instagram</a>.</p>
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

${todo("The dates above are last year's, kept as a model. Swap in the next semester's schedule and name the current Rush Chair before rush season. One invite-only event from the original schedule is deliberately not listed here.")}

${cta("Come by 1085 Morewood", "Meet the brothers, see the house and ask us anything.", "Email us", "mailto:sigmanucmu@gmail.com")}`,
    },
];

for (const p of PAGES) writeFileSync(p.file, page(p));

/* index.html is hand-written, but its asset links still need the same
   versioning, so patch them in place. */
let home = readFileSync("index.html", "utf8");
const before = home;
home = home
    .replace(/href="css\/base\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/base.css")}"`)
    .replace(/href="css\/home\.css(\?v=[a-f0-9]+)?"/g, `href="${ver("css/home.css")}"`)
    .replace(/src="js\/home\.js(\?v=[a-f0-9]+)?"/g, `src="${ver("js/home.js")}"`);
if (home !== before) {
    writeFileSync("index.html", home);
    console.log("index.html asset versions updated");
}
console.log(`generated ${PAGES.length} pages`);
console.log(PAGES.map((p) => p.file).join("  "));
