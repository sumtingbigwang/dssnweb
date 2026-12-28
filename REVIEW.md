# Website review

The placement grid now includes Google for fifteen organizations, with no visible
name captions. All, Tech, Engineering, Business and Quant filters were exercised
in the browser. The visible counts were 15, 6, 5, 5 and 3 respectively. Keyboard
activation and the 390px phone layout passed; logo alt text retains every name.

The review covered all fourteen public HTML pages on desktop (1440×900) and
phone (390×844). Three independent agent passes examined the home/identity
direction, ten inner content pages, and Careers/Leadership/Rush. The root pass
integrated the findings and checked the shared flow.

Careers, Leadership and Rush were additionally rendered at 320×720, 768×1024
and 1024×768. The 320px checks included reduced motion and enlarged text.
The home page also received the five-width review and an 844×390 short-screen
check. Mobile menu/keyboard return, recruitment details and the optional sound
toggle were exercised in the browser. Audio decoding and levels were checked;
the generated cue was not auditioned in an audio-capable review environment.

## Evidence

Working captures and machine findings are under `.taste-skill/look/`:

- `final-fraternity/` and `final-short/`: integrated home and short-screen checks.
- `reviewer-newlogos/`: identity, object use and home composition.
- `review-tech-*/`: Brotherhood, Traditions, Buggy, Greek Sing, Values, Service,
  Scholarship, History, Donate and News at desktop/phone sizes.
- `review-finance-{career,leadership,rush}/`: the five-width inner-page review.
- `review-finance-{career,leadership}-confirm/`: sequential asset rechecks.

The initial simultaneous captures reported transient first-pass image/font
request failures. Sequential checks loaded the assets correctly, and direct
requests returned HTTP 200. These did not establish broken image paths.

## Changes made from the critique

- Made Careers explicit in navigation and the page title; included all fourteen
  supplied companies/institutes with real logos and restrained sizing.
- Shortened the Leadership heading and aligned every roster entry to its top,
  removing gaps caused by mixing entries with and without portraits.
- Replaced repeated image/text rows with complete responsive story panels.
  Removed duplicate Greek Sing prose and duplicated Service photo cards.
- Corrected the Philanthropy's Choice attribution and unrelated imagery.
  Replaced History's empty placeholder boxes with a typographic timeline.
- Kept Values and Scholarship concise, with direct next steps and supported
  facts. Removed generic marketing language and repeated claims.
- Preserved full photograph frames, added responsive image variants, and kept
  decorative chapter objects away from reading text.
- Used discrete contrasting hero/header skins, separated sound controls from
  primary actions, and retained reduced-motion and script-failure fallbacks.

Static checks covered local links, fragment anchors, image paths/alternatives,
unique IDs and one H1 across all fourteen pages. Node syntax checks and repeat
generation checks passed. This was a visual, functional and static review;
no Lighthouse score or Core Web Vitals result was measured.

## Remaining chapter input

- Individual alumni profiles: approved names, class years, roles and stories.
- The next rush schedule and current recruitment details. The displayed Fall
  2026 schedule is clearly identified as a past example.
- The external CMU giving flow was not confirmed end to end because it
  presented a Cloudflare challenge. That does not establish a broken link.

Final flag containment was also checked from the rendered cutout bounds at 320×720, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080 and 844×390. The complete subject fits horizontally and clears the fixed header in each pinned hero composition.

