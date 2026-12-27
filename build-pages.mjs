/* Generates the inner pages so the header, footer and sub-navs stay identical
   across all of them. Plain HTML has no includes, so this stands in for them:
   edit NAV or the shell below, re-run `node build-pages.mjs`, and every page
   picks the change up. It does not touch index.html. */
import { writeFileSync } from "node:fs";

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
            <p><a href="mailto:sigmanucmu@gmail.com">sigmanucmu@gmail.com</a></p>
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
        <link rel="stylesheet" href="css/page.css">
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
        <script src="js/home.js"></script>
    </body>
</html>
`;

const todo = (what) => `            <section class="todo">
                <b>Placeholder</b>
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
    {
        file: "values.html", title: "Values", kicker: "Values", h1: "Love, Honor, Truth",
        standfirst: "The three words the chapter is built on, and what they ask of us.",
        sub: "values",
        body: `            <section class="motto">
                <b>Love</b><i>&#10022;</i><b>Honor</b><i>&#10022;</i><b>Truth</b>
            </section>

            <section class="prose">
                <p class="lead">Sigma Nu was founded in opposition to hazing, and that is still the point.</p>
                <p>Placeholder: what the creed means here, day to day.</p>
                <p>Placeholder: the Honor Code, and how the chapter holds itself to it.</p>
            </section>

${todo("Needs the real creed text, the chapter position on hazing, and anything a parent would want to read before their son joins.")}`,
    },
    {
        file: "brotherhood.html", title: "Brotherhood", kicker: "Values", h1: "A house built on each other",
        standfirst: "What it actually looks like to live here.", sub: "values",
        body: `            <section class="prose">
                <p class="lead">Small enough that everyone knows your name.</p>
                <p>Placeholder: day-to-day life at 1085 Morewood.</p>
            </section>

            <section class="cards">
                <article><div class="holder stone"><span>Chapter tradition</span></div><h3>Casignu Royale</h3><p>Placeholder: what it is and when it runs.</p></article>
                <article><div class="holder umber"><span>Chapter tradition</span></div><h3>Work Weekend</h3><p>Placeholder: what it is and when it runs.</p></article>
                <article><div class="holder gold"><span>Chapter tradition</span></div><h3>Formals</h3><p>Placeholder: what it is and when it runs.</p></article>
            </section>

${todo("The first two tradition names are taken from captions in the home page loading screen and need checking.")}`,
    },
    {
        file: "service.html", title: "Service", kicker: "Values", h1: "Giving back, together",
        standfirst: "How the chapter shows up for Pittsburgh.", sub: "values",
        body: `            <section class="prose">
                <p class="lead">Values are what you do when no one is keeping score.</p>
                <p>Placeholder: the causes the chapter supports, and why these ones.</p>
            </section>

${todo("Needs current philanthropy partners, annual events, and hours or money raised if you track them.")}`,
    },
    {
        file: "history.html", title: "History", kicker: "Values", h1: "Since 1916",
        standfirst: "The oldest continually operating fraternity at Carnegie Mellon.", sub: "values",
        body: `            <section class="prose">
                <p class="lead">Forty-six men and a charter.</p>
                <p>Placeholder: the founding, and Robert Lee Edward Wildman.</p>
                <p>Placeholder: the Greek Quad, the moves, and the return to 1085 Morewood in 2024.</p>
            </section>

            <section class="cards">
                <article><div class="holder sepia"><span>Founding class, 1916</span></div><h3>1916</h3><p>Placeholder: the charter is signed at Carnegie Tech.</p></article>
                <article><div class="holder gold"><span>The Chariot, 1920</span></div><h3>1920</h3><p>Placeholder: the first Sweepstakes race.</p></article>
                <article><div class="holder umber"><span>1085 Morewood</span></div><h3>2024</h3><p>Placeholder: back on the Greek Quad.</p></article>
            </section>

${todo("This page should also carry the photo archive by decade. The home page loading screen already has 76 captioned slots from 1916 to 2024 to draw on. Booth belongs here as something the chapter took part in decades ago, not as a current tradition.")}`,
    },
    {
        file: "traditions.html", title: "Traditions", kicker: "Traditions", h1: "We helped start these",
        standfirst: "Delta Sigma entered the first Sweepstakes race in 1920. A century on, we are still at it.",
        sub: "traditions",
        body: `            <section class="cards">
                <article><div class="holder gold"><span>ESP Racing</span></div><h3>Buggy</h3><p>Placeholder: the buggy team today, and the line back to 1920.</p><a class="text-link" href="buggy.html">More on Buggy</a></article>
                <article><div class="holder umber"><span>Greek Sing</span></div><h3>Greek Sing</h3><p>Placeholder: what the chapter puts on and who runs it.</p><a class="text-link" href="greek-sing.html">More on Greek Sing</a></article>
                <article><div class="holder stone"><span>At the house</span></div><h3>Chapter traditions</h3><p>Placeholder: the ones that belong to this house alone.</p><a class="text-link" href="brotherhood.html">More on Brotherhood</a></article>
            </section>

${todo("The chapter does not currently do Booth, so it is deliberately absent here.")}`,
    },
    {
        file: "buggy.html", title: "Buggy", kicker: "Traditions", h1: "ESP Racing",
        standfirst: "Our buggy team, racing Sweepstakes since the Chariot in 1920.", sub: "traditions",
        body: `            <section class="prose">
                <p class="lead">Building, pushing and driving a buggy takes a whole chapter.</p>
                <p>Placeholder: the team now, and how the work splits up across a year.</p>
            </section>

${todo("Needs this year roster, recent finishes, and how a new member gets involved.")}`,
    },
    {
        file: "greek-sing.html", title: "Greek Sing", kicker: "Traditions", h1: "Greek Sing",
        standfirst: "What we put on stage.", sub: "traditions",
        body: `            <section class="prose">
                <p class="lead">Placeholder: one line on what Greek Sing means here.</p>
                <p>Placeholder: recent shows, partner organisations, and who directs.</p>
            </section>

${todo("Needs recent productions and results.")}`,
    },
    {
        file: "leadership.html", title: "Leadership", kicker: "Leadership", h1: "Meet the executive board",
        standfirst: "Who runs the chapter this year.", sub: null,
        body: `            <section class="roster">
                <h2>Executive board</h2>
                <ol>
                    <li><b>Name</b><span>Commander</span></li>
                    <li><b>Name</b><span>Lieutenant Commander</span></li>
                    <li><b>Name</b><span>Recorder</span></li>
                    <li><b>Name</b><span>Treasurer</span></li>
                    <li><b>Name</b><span>Recruitment Chair</span></li>
                    <li><b>Name</b><span>Scholarship Chair</span></li>
                    <li><b>Name</b><span>Philanthropy Chair</span></li>
                    <li><b>Name</b><span>Social Chair</span></li>
                    <li><b>Name</b><span>House Manager</span></li>
                </ol>
            </section>

${todo("Officer titles are Sigma Nu standard names and need checking against what this chapter actually uses. Names and the academic year still to come.")}`,
    },
    {
        file: "scholarship.html", title: "Scholarship", kicker: "Scholarship", h1: "Scholarship",
        standfirst: "Academics come first, and the house is set up to make that true.", sub: null,
        body: `            <section class="prose">
                <p class="lead">Placeholder: the chapter stance on academics, in one line.</p>
                <p>Placeholder: study hours, tutoring, upperclassmen support, chapter GPA.</p>
            </section>

${todo("Decide whether this page is about academic performance, money awarded to members, or both. The word carries both meanings and a reader will not know which you mean.")}`,
    },
    {
        file: "career.html", title: "Career", kicker: "Career", h1: "Where brothers go next",
        standfirst: "An alumni network that answers the phone.", sub: null,
        body: `            <section class="prose">
                <p class="lead">Placeholder: the pitch for the professional network.</p>
                <p>Placeholder: mentorship, referrals, and where recent graduates landed.</p>
            </section>

${todo("Needs placements, industries, and how alumni connect with current brothers. This page absorbs what used to be the separate Alumni page.")}`,
    },
    {
        file: "donate.html", title: "Donate", kicker: "Support the chapter", h1: "Donate",
        standfirst: "Delta Sigma of Sigma Nu, Inc. is a 501(c)(3) nonprofit organization.", sub: null,
        body: `            <section class="prose">
                <p class="lead">Placeholder: what giving actually pays for.</p>
                <p>Placeholder: the house fund, scholarships, and how to give.</p>
            </section>

${todo("Needs a real giving link or instructions, and tax-deductibility wording. No payment form is wired up: this page only explains and links out.")}

${cta("Stay in touch", "Alumni: tell us where you landed and what you are working on.", "Email the chapter", "mailto:sigmanucmu@gmail.com")}`,
    },
    {
        file: "rush.html", title: "Rush", kicker: "Recruitment", h1: "Dare to be one of us",
        standfirst: "Come by 1085 Morewood, meet the brothers, and ask us anything.", sub: null,
        body: `            <section class="prose">
                <p class="lead">You do not need to know anyone here to walk in.</p>
                <p>Placeholder: what rush looks like, and what is expected of you.</p>
            </section>

            <section class="cards">
                <article><div class="holder gold"><span>Rush event</span></div><h3>Event name</h3><p>Placeholder: date, time, where.</p></article>
                <article><div class="holder umber"><span>Rush event</span></div><h3>Event name</h3><p>Placeholder: date, time, where.</p></article>
                <article><div class="holder stone"><span>Rush event</span></div><h3>Event name</h3><p>Placeholder: date, time, where.</p></article>
            </section>

${todo("Needs this semester rush dates. This is the most important page on the site for a prospective member, and worth filling in first.")}

${cta("Come by 1085 Morewood", "Meet the brothers, see the house and ask us anything.", "Email us", "mailto:sigmanucmu@gmail.com")}`,
    },
];

for (const p of PAGES) writeFileSync(p.file, page(p));
console.log(`generated ${PAGES.length} pages`);
console.log(PAGES.map((p) => p.file).join("  "));
