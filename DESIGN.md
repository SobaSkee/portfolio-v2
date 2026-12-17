---
name: Stanley Ke Portfolio
description: A friendly portfolio and writing space with an explorable day/night neighborhood.
colors:
  paper: "#fff"
  ink: "#292b2e"
  muted: "#64676c"
  accent: "#44484c"
  line: "#e5e5e5"
  field: "#fafafa"
  soft: "#f1f2f0"
  focus: "#44484c"
  danger: "#a23938"
  success: "#3b6a50"
  dark-paper: "#15191f"
  dark-ink: "#e9edf2"
  dark-muted: "#a9b2bf"
  dark-accent: "#d9dfeb"
  dark-line: "#303741"
  dark-field: "#1b2129"
  dark-soft: "#252d37"
  dark-focus: "#d9dfeb"
  dark-danger: "#f2a5a3"
  dark-success: "#a7d1b6"
  reveal-projects: "#c58b77"
  label-projects-ground: "#f0d4c7"
  label-projects-ink: "#603d2c"
  reveal-experience: "#7296ae"
  label-experience-ground: "#d4e4ee"
  label-experience-ink: "#28485f"
  reveal-about: "#c49a6f"
  label-about-ground: "#ecddc9"
  label-about-ink: "#5d4228"
  reveal-contact: "#94aa82"
  label-contact-ground: "#dfe9d6"
  label-contact-ink: "#3c5130"
  reveal-play: "#73aa8b"
  label-play-ground: "#d4e8df"
  label-play-ink: "#2c5344"
  court-surface: "#6c9eaa"
  selection-ground: "#bbcebd"
  selection-ink: "#15251c"
  sun: "#e7b554"
  moon: "#e6e2f1"
  stars: "#e7dec4"
  lamp-glow: "#f2ba62"
  headlight: "#ffdf99"
  song-bars: "#9791a5"
  night-star-field: "#dfe7f4"
  headlight-beam: "#ffe3a4"
typography:
  greeting:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "0"
  body:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.65
  reading:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.75
  intro:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.7
  title:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 500
    lineHeight: 1.5
  experience-title:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  navigation:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "15px"
    lineHeight: 1.5
  experience-description:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "14px"
    lineHeight: 1.55
  label:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "14px"
    lineHeight: 1.6
  metadata:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "13px"
    lineHeight: 1.6
  scene-control:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "12px"
    lineHeight: 1.5
  date:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "12px"
    lineHeight: 2
  article-body:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "17px"
    lineHeight: 1.85
  form-input:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "15px"
    lineHeight: 1.6
  dialog-title:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 500
    lineHeight: 1.35
  clock-digit:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "27px"
    fontWeight: 500
    lineHeight: "39px"
  song-title:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "13px"
    lineHeight: 1.5
  song-artist:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "12px"
    lineHeight: 1.6
  scene-heading:
    fontFamily: "PublicSans, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  square: "0px"
spacing:
  paragraph: "19px"
  row-gap: "20px"
  section: "68px"
  section-small: "50px"
  landing-gap: "30px"
components:
  text-link:
    textColor: "{colors.accent}"
  navigation:
    textColor: "{colors.muted}"
    typography: "{typography.navigation}"
  project-disclosure:
    textColor: "{colors.ink}"
    padding: "23px 0"
  copy-email:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    rounded: "{rounded.square}"
    padding: "7px 12px"
  scene-control:
    textColor: "{colors.muted}"
    typography: "{typography.scene-control}"
    rounded: "{rounded.square}"
    size: "40px"
  scene-label:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
    typography: "{typography.scene-control}"
    padding: "5px 8px"
  form-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.form-input}"
    padding: "10px 12px"
    rounded: "{rounded.square}"
  send-message:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "12px 16px"
    rounded: "{rounded.square}"
  contact-dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "30px"
    rounded: "{rounded.square}"
  scene-label-projects-active:
    backgroundColor: "{colors.label-projects-ground}"
    textColor: "{colors.label-projects-ink}"
  scene-label-experience-active:
    backgroundColor: "{colors.label-experience-ground}"
    textColor: "{colors.label-experience-ink}"
  scene-label-about-active:
    backgroundColor: "{colors.label-about-ground}"
    textColor: "{colors.label-about-ink}"
  scene-label-contact-active:
    backgroundColor: "{colors.label-contact-ground}"
    textColor: "{colors.label-contact-ink}"
  scene-label-play-active:
    backgroundColor: "{colors.label-play-ground}"
    textColor: "{colors.label-play-ink}"
  clock-digit:
    backgroundColor: "{colors.soft}"
    textColor: "{colors.ink}"
    typography: "{typography.clock-digit}"
    rounded: "{rounded.square}"
    width: "26px"
    height: "39px"
  song-card:
    padding: "10px"
    rounded: "{rounded.square}"
    textColor: "{colors.ink}"
    width: "320px"
---

# Design System: Stanley Ke Portfolio

## Overview

**Creative North Star: "An explorable paper neighborhood"**

A friendly portfolio pairs immediately readable engineering experience with an explorable paper neighborhood. Neutral light and dark documents, a conversational introduction, exposed text navigation, and dated project disclosures keep the work approachable.

The city combines grayscale paper buildings with colored street scenery, trees, court, lamps, and sedan. Building districts reveal muted local color on hover or keyboard focus. The blog and future articles inherit the same Public Sans reading system, theme controls, and contact dialog without adding a city to reading pages.

**Key Characteristics:**
- Experience is visible alongside the city on desktop and before it on phones.
- Public Sans, neutral themes, and open disclosure rows keep reading calm.
- Paper buildings reveal local color; scenery and the sedan stay colored.
- Homepage, blog, and future articles share a theme and contact shell.

## Colors

The light palette uses white, charcoal, and muted gray; the dark palette uses slate ground and pale neutral text. Frontmatter keys without a prefix are the light tokens; corresponding dark-prefixed keys are the effective dark-theme replacements. The source applies these through the same CSS custom-property names, so components follow the current theme.

### Primary
- **Ink / Accent / Focus:** Main text, links, and visible keyboard outlines change together with the theme. Link underlines use muted text color; hover resolves to ink.
- **Success / Danger:** Contact status feedback has distinct readable colors in both modes, accompanied by a written result.

### Secondary
- **District Reveals:** Work rose, office blue, restaurant ochre, post office green, and court green retain their real source tokens and pale-ground/dark-ink label pairs. These active label colors are shared across both themes.
- **Court Surface:** The blue playing surface remains colored at rest alongside the green trees and blue-gray road.
- **Sun / Moon / Stars / Lamp Glow:** Warm daylight and pale night markers make the 3D scene track the chosen document theme. The powder-blue sedan retains its authored material colors at rest.

### Neutral
- **Paper / Ink / Muted / Line:** Continuous document ground, primary text, secondary copy, and hairline separators have explicit light and dark variants.
- **Field / Soft:** Inputs, contained project previews, article code/quotes, and control hover use these subdued surfaces.
- **Selection:** A green-tinted highlight with dark ink is shared across modes.

**The Paper Monochrome Rule.** Keep the document neutral and building districts grayscale at rest; allow colored scenery, sedan, sun, moon, and lamp glow. Reveal building district color on hover or keyboard focus.

## Typography

**Display, Body, and Label Font:** Self-hosted Public Sans, with Arial and generic sans fallbacks. The variable font is supplied locally for weights (100–900), with swap loading and a preload in the document. Serif styles earlier in the file are overridden and do not define this system.

**Character:** Read-mode typography is compact and familiar. Medium-weight titles, muted metadata, restrained tracking, and comfortable prose leading establish hierarchy without ornamental labels.

### Hierarchy
- **Body / Reading:** General copy uses body; the lower reading column uses reading, for personal prose. Expanded project text is muted (15px), inheriting the reading line height.
- **Intro:** Short professional biography, at (16px/1.7) throughout, using the available left-column width. The single introductory paragraph uses ink; the University of Florida name is plain text rather than a hyperlink, and there is no secondary introduction paragraph.
- **Titles:** Work titles and lower section headings use title. Lower section headings reduce to (16px) on phones; project disclosure titles use (16px), reducing to (15px) on phones. Experience employers use experience-title, reducing to (15px) only below the narrowest breakpoint.
- **Experience descriptions:** Use experience-description, reducing to (13px) on phones. Roles are (13px/1.6), reducing to (12px) at the narrowest size.
- **Labels / Metadata:** Social links use label; general metadata uses metadata; dates use date with tabular numerals, reducing to (11px) in the middle and narrowest layouts.
- **Navigation:** Desktop navigation uses navigation. Mobile navigation actions and links use (12px); the name remains stronger at weight (600).
- **Scene controls:** Use scene-control; scene labels reduce to (11px) in middle and phone layouts. Helper text is (13px/1.6), with a smaller supporting line (12px).

The friendly greeting uses the greeting token at the same (16px) size as its introduction, with medium weight and no display tracking. This stays consistent on phones. One introduction paragraph presents a student and lifelong learner, ending “Making life a little kinder, one prompt approval at a time.” Blog titles retain their independent (34px) rule. Public Sans supplies a neutral authored typeface consistently across the heading, prose, labels, and controls.

**The Read First Rule.** Keep identity and experience immediately readable, with the city beside them on desktop and after them on phones.

## Layout

The page caps at (1140px), with desktop side gutters (36px). A landing grid pairs a (440px) left reading column and flexible city column, separated by the landing-gap token. The header starts at (32px); main content starts (52px) below it. The experience follows the body-sized introduction in that same left column. The scene aligns to the top with (12px) padding, increasing to (20px) on phones. Its “A snapshot of my journey in this little city” caption now centers below the city and controls at (12px/1.5), muted, with top margin (14px), reducing to (12px) on phones, and horizontal padding (16px). The clock remains immediately above the rendering; the zoom pair sits below-right. Below the landing, work, personal details, contact, and footer return to a centered (700px) reading measure.

The default scene height is (470px), with slight horizontal bleed (-12px margins) and no enclosing panel. At widths of (1400px) and above, its height is (510px) and the landing gap is (45px). Between (761px) and (1000px), the page gutters are (24px), left column (360px), landing gap (15px), and scene height (420px); controls can wrap.

At (760px) and below, the landing becomes a vertical stack: identity, experience, city, then selected work. Page gutters are (22px), main top padding (34px), and scene height (365px) with (-16px) horizontal margins. At (360px) and below, gutters are (18px) and scene height (325px). Experience keeps employer and date in two columns, with its description spanning both. Expanded project previews stack after text at the (600px) breakpoint. General section spacing also reduces there via section-small; the mobile landing has its own bottom separation (55px).

Paragraph and section rhythm use the frontmatter spacing tokens. Links in contact can break anywhere. Anchors retain (32px) scroll clearance. The header remains exposed with only two page destinations, About and Blog, plus a separate theme control. Both destinations remain present on phones. Header-action spacing is (22px), reducing to (16px) on phones; the resulting shell fits the captured (319px) width.

## Elevation & Depth

Reading content has no raised cards. The native contact dialog is the exception: a soft ambient shadow (0 18px 80px #00000030) and dim backdrop (#07101b99) separate the modal from the document. The city has physical depth: orthographic projection, flat-shaded matte meshes, layered cut edges, a directional soft shadow, and a faint shadow-catching ground plane. Neutral hemisphere and directional lights preserve grayscale separation. The dialog uses the only ambient box shadow; clock digits additionally carry a tiny mechanical drop shadow (0 2px 1px #0000000b).

Building materials are rough (roughness 1, metalness 0) and start in grayscale through luminance conversion. Non-building scenery restores its source colors and does not participate in the building reveal. Fine fibers are generated deterministically into a canvas texture and repeated over light surfaces. Each district owns cloned materials so a reveal cannot leak into another district. Lighter material colors blend toward the district accent by (0.9); dark glazing stays dark. The playing surface keeps its blue color at rest. Trees use crossing extruded paper silhouettes; roof layers and the stacked circular base expose folds and cut edges.

The twelve-building miniature includes brownstone rows, a corner shop, lofts, office tower, and post office, with a colored pickleball playing surface in exact (20:44) proportion, modeled at (1.6 × 3.52) scene units. White kitchen lines sit at (±0.56), with service center lines, a mesh net, and low perimeter fencing. An original four-door sedan is loaded locally, replacing the lightweight silhouette when available. Its powder-blue body, open panoramic roof, visible seated Stanley miniature with headphones, and warm headlights make it a personal, normal-proportioned vehicle in the paper city. Materials use roughness (0.65) and metalness (0.02), with color visible at rest. Model loading failure preserves the lightweight silhouette. At night, two road-directed spotlights turn on and lens emission increases to (3); daylight turns off both. The lights originate at the actual front-lens geometry, with short near-bumper targets (0.72 model units) rather than an offset scene-space source. All four wheel assemblies use axle pivots; tires, wheel bases, spokes, and centers rotate together in proportion to traveled distance. Pausing the car or reduced motion freezes wheel travel. The About landmark is a family restaurant with curved tile eaves, lattice windows, lanterns, double doors, and a small bowl motif. A runtime canvas sign reads Xin Da in high-contrast Public Sans, placed on an unlit lettering plane so scene lighting does not obscure it. Its texture is (512 × 128px), with weight (600) type fitted to a (460px) text width, redrawn after the font loads. The lettering plane sits just forward of its white signboard; this source detail preserves small-scale legibility without turning texture-rendering type sizes into UI tokens.

**The Scene Depth Rule.** Use soft physical shadows inside the city and one ambient modal shadow; keep reading content flat and unboxed.

## Shapes

**The Square Corner Rule.** All owned UI corners are square. A final universal rule sets border radius to (0) with important priority, overriding earlier rounded declarations. This applies to buttons, zoom controls, focus outlines, dialog, fields, project and travel images, clock panels, article code and quote surfaces, song card, embed frame, and favicon. The third-party player's internal artwork remains outside the site's styling control. The circular diorama base and naturally curved 3D geometry are scene silhouettes, not rounded UI containers.

## Components

### Shared Header, Navigation, and Theme

The semibold name shares a header row with two new-tab destination links: About returns to the homepage and Blog opens writing. The active page link carries aria-current. The theme button sits outside the navigation in the shared header-action group. Homepage, blog, and article pages use the same shell. Contact remains available through the page invitation and Hello landmark, rather than a header action. Back to top and in-page actions use buttons, while actual destinations use links. Running-text links and inline actions remain underlined. Keyboard focus uses an outline (2px) offset by (5px); fields use offset (2px). Scroll actions move focus to the destination heading or container, and the skip control targets the main document.

The theme button uses inline SVG sun/moon drawings, a changing accessible action label, and a (36 × 42px) target, narrowing to (32px) below the small-header breakpoint. Theme initializes before paint from an explicit URL theme, stored preference, or a light default. Changes persist, synchronize across tabs, update browser color-scheme/theme color, and propagate to the scene. The operating-system theme does not automatically change the document; clearing a saved preference returns to light. Body color transitions take (0.25s), removed for reduced motion.

### Experience Rows

Employer and role sit left, date right, and a short muted description spans the row. Default row spacing is (20px), reducing to (18px) on phones. Short, plain-language experience summaries omit performance statistics. The four dated roles follow the supplied October 2026 résumé: Microsoft, Lockheed Martin, SwampHacks XI, and UF College of Medicine. Exact month ranges use the right-hand date column, which is (11px) on phones. Every experience now has a native initially closed Learn more disclosure beneath its summary. Microsoft retains RouteCause and Revoco; the other roles expose their own supporting details. Its compact summary is (13px/1.6), muted at rest, ink on hover, with padding (5px 0), gap (12px), and a (15px) SVG chevron rotating on open. Each disclosure spans both experience columns. Its project bullets use muted (13px/1.65) copy, medium ink project names, and (10px) item gaps, with a comma-separated Technologies line at (12px). These projects are not repeated in selected work. The experience section heading remains a modest muted title (14px).

### Dated Project Disclosures

Each project is a native details element with a title, tabular date, and inline SVG chevron in its summary. Titles are plain text; the whole summary opens the entry. Each title is followed immediately by a two- or three-word description in muted Public Sans (12px/1.6), weight (400). The title group aligns on the baseline and wraps with gaps (3px 10px) and min-width (0), allowing longer mobile titles to move their description naturally onto the next line without displacing the date. A hairline separates entries, summary vertical padding is (23px), and minimum height is (68px). On phones padding becomes (22px), title (15px), and date (12px), then (11px) below (380px). The chevron rotates (180deg) over (0.2s) when open, with motion removed under reduced motion. Entries open independently; a project hash opens its matching entry.

Eight selected projects use these independent disclosures, without a helper caption under the section title. WiNGHacks, the first project, is expanded by default; the remaining project entries start closed. Expanded content has bottom padding (27px) and leads with muted description text (15px/1.75) and a wrapping comma-separated Technologies line. Entries with previews use a flexible text column beside a (205px) right preview, gap (28px). Screenshots retain (16:10), a field surface, and square corners; their new-tab links sit below at (12px). At (600px) and below, the preview follows all text and technology content, has maximum width (240px), and aligns right with gap (18px). Missing previews receive honest italic notes in the text column. The curated set is WiNGHacks, CaneEye, PowerLegal, GitFlow, SwampHacks, PicklePals, GatorAI Website, and Fortnite Pathfinder. PowerLegal and GitFlow use their real gallery previews and available public links; concise project copy carries award information without a special badge treatment. Technology lines use (13px/1.7) muted text, a medium-weight ink Technologies: prefix, and top margin (18px); the Microsoft variant uses (12px) and margins (12px 0 8px).

### Contact Dialog and Fields

The contact invitation and Hello landmark open the shared native modal dialog. Its visible heading is Shoot me an email, followed by the concise subline “I frequently check it, so I’ll reply fast!” Initial focus goes to From, the email field. The dialog keeps native modal keyboard behavior, closes through its labelled SVG close action, Escape, or an outside click, and restores focus to the opener. Draft values survive closing and errors; success alone resets them.

The dialog remains capped at (560px), with viewport gutters (16px) and scrollable maximum height of the viewport minus (32px). This compose variant uses padding (26px 28px), reducing to (22px 18px) below (380px). Its title is (17px), and subline (13px), with the heading group separated from the form by (16px). These are component-specific compose overrides; the incumbent primitive tokens remain unchanged.

A Gmail-like sheet presents From, Name, To, Subject, Message, and Send in that order. Only the To row displays the recipient address. Labelled rows align horizontally, have minimum height (46px), gap (12px), vertical padding (8px), and thin bottom rules. Their label column is (54px), reducing to (46px) on narrow phones. Inputs are transparent and borderless with padding (2px 0), type (14px), and the shared visible focus treatment. The recipient is ink (14px), reducing to (12px) below (380px). Message has a programmatic label, helpful placeholder, transparent background, no border, and minimum height (150px). The Send action inverts ink/paper, keeps minimum height (44px), and uses padding (10px 24px). Sending disables it and changes the label; a polite live result reports “Sent! Talk soon.” or an error. Native required/email validation, honeypot, and preserved error drafts remain. Provider identifiers are configuration and are not design tokens.

The contact invitation retains the excited-to-build/chat wording, with send me a message opening this dialog. The lowercase copy email action is the sole separate contact button beneath it, with minimum width (110px) and height (44px). Success fills ink from left to right beneath its unchanged visible label over (0.4s), using cubic-bezier(.16,1,.3,1), switches the label color to paper, and announces Copied. through the screen-reader-only status. It resets after (1.8s); reduced motion makes the fill immediate. There is no visible success caption or recipient subtext. Its literal visible label remains copy email on success and failure. If copying fails, the screen-reader-only status announces the failure and recipient address; the button text remains unchanged.

### Footer

The footer reads Stanley Ke · 2026 and uses an inline SVG up-arrow in a labelled Back to top button, with a (44px) square target and (20px) drawing. The action retains scrolling and destination focus behavior.

### Blog and Future Articles

The current blog has an honest empty state, not sample posts. It uses the shared shell in a centered (700px) column with no city, a title, muted introduction, and a top-rule empty message. Main top padding is (72px), reducing to (42px) on phones, with minimum height (60svh) to keep the footer low on short pages.

The implemented future article template uses title/date and Public Sans prose (17px/1.85), subheadings (24px) and (20px), responsive images, lists, and an All writing return link. Code blocks use a monospace face (14px/1.6), field surface, (20px) padding, square corners, and horizontal overflow. Quotes use the same tonal surface, padding (18px 22px), muted text, and square corners. Future post-list rows use hairline separators, titles (18px), dates (12px), and summaries (15px), newest first. Markdown drafts stay out of generated output; these styles describe the shipped template, not a currently published article.

### Scene Labels

Four HTML landmark buttons are positioned above projected anchors, with collision adjustment and edge clamping. Their accessible labels name the destinations: Projects / studio, Experience / office tower, About / family restaurant, and Hello / post office. Projects, Experience, and About scroll to and focus their readable section; Hello opens the shared contact dialog. The twelve buildings retain their stable district hitboxes. The pickleball court remains in the miniature, but its former label and SVG leader are removed.

Hovering geometry or a label and focusing a label reveal the same district colors and active label styling. Keyboard focus takes precedence over pointer hover; material colors interpolate back to neutral after activation ends. Labels have a minimum height of (36px) at every viewport. Color and background transitions last (0.15s), with transitions removed under reduced motion.

### Scene Controls

Only zoom-in and zoom-out remain as visible scene controls. They align right in a row with gap (6px), each with a square outline, width and minimum height (40px), theme-line border, and muted text. Hover uses the soft surface and ink. Both have accessible zoom labels and the shared visible focus outline. No visible follow, reset, or pause actions remain. The scene sun/moon is now a theme action: selecting its raycast target or the aligned transparent HTML button toggles the shared document theme. The HTML target is (44px) square, projects to the sky marker, updates its accessible next-action label, and has a visible focus outline (1px) offset (3px). It hides in the WebGL fallback.

### Scene Interaction and Motion

Drag rotates; pinch zooms. Arrow keys rotate, plus/minus keys zoom, R resets, and Space toggles the moving car between paused and running. The canvas exposes keyboard shortcuts and its accessible label names the current pause/resume action; a polite status announces changes. Neighborhood zoom ranges from (0.8–1.8). Wheel zoom applies when the canvas is focused or Ctrl is held. There is no follow-car camera state or car selection action. Camera and building-reveal changes use exponential interpolation; reduced motion makes those changes immediate and starts the car paused. Reduced motion also disables smooth scrolling.

WebGL failure or context loss replaces the scene with a text fallback and a work action and disables controls. Without JavaScript the scene hides, project details and résumé remain accessible, and a note explains that the city and contact form require JavaScript. Animation pauses while the document is hidden; initialization, asset readiness, and hidden resizes still render one complete frame before background rendering stops. Theme changes switch the paper sun and two soft paper clouds to a crescent moon and a restrained ten-star field visible only at night, increase lamp emission from (0.15) to (1.4), reduce ambient/key light from (2.5/3) to (1.25/1.7), and reduce tone-mapping exposure from (1.25) to (1).

### Local Flip Clock

A small mechanical clock sits above the 3D rendering, using six tabular Public Sans digits and two muted colons to show a (12-hour) New York time with seconds and a visible AM/PM marker. Each digit is (26 × 39px), type (27px/39px) at weight (500), with a soft theme surface, ink text, split seam in paper color, and square half-flaps. On phones digits become (25 × 36px) with type (25px/36px). The clock row aligns right on desktop with gap (15px) and no bottom margin in the current scene-top variant. At middle widths and on phones it aligns left; the same scene-top override removes its phone bottom margin. It wraps naturally when the date and zone need their own line. The AM/PM marker follows the digits in muted Public Sans (12px), weight (500), aligned to the lower edge with margin (0 0 3px 5px). Date and New York · EST/EDT sit alongside or below in muted text (12px/1.65); daylight saving is derived from America/New_York, never hardcoded.

Only changed numerals flip: the old upper leaf turns away over (0.22s) using cubic-bezier(.55,.08,.68,.53); the new lower leaf turns in over (0.3s), delayed (0.22s), using cubic-bezier(.12,.7,.2,1). Reduced motion removes the animated leaves and directly updates static numerals. Updates align to seconds, stop while the document is hidden, and catch up on return. The timer exposes a readable current-time label with aria-live off, avoiding announcements every second; individual visual digits are hidden from accessibility APIs.

### Personal Photo and Song

The About prose preserves the owner’s holiday-restaurant vocabulary, AI reflection, active hobbies, and come up story invitation. Its heading remains A little outside of the serious stuff. The supplied October 2026 résumé stays linked as Résumé, and the favicon keeps its black-and-white letterform and square owned boundary.

### Manual Adventures Gallery

Some of my adventures presents four real WebP travel photographs with individual visible captions. The gallery caps at (560px) and uses a contained image area with height (390px) on desktop, (340px) at phone widths, and (300px) below (380px). The Pingtan image alone fills the existing fixed-height gallery area with object-fit cover and centered object position. The other three photographs retain object-fit contain, transparent ground, and square corners, so portrait images are not forced into a crop. Captions center beneath at (13px/1.6), muted, with margin (12px).

The image viewport is borderless (border 0); the transparent left/right hit regions remain in place. Previous and next arrows overlay its left and right halves as transparent, full-height buttons, each taking (50%) of the viewport width with (18px) inset. Their visible SVG icon sits in a white square (36px) with a black outline (1px). Icons are hidden at rest and reveal only when the pointer enters their respective half, or that control receives keyboard focus or active press. Opacity transitions over (0.16s ease-out), removed for reduced motion. Focus also draws the theme outline inside the half-width target. At the first or last image the unavailable arrow is display:none, so it cannot receive input.

A shared caption sits outside the image frame and updates with the selected slide. The corrected captions are “Canton Tower in Guangzhou, China · May 2026”, “Kaiyuan Temple pagoda in Quanzhou, China · Nov 2026”, and “Devil’s Lake in Snohomish County, WA · Jun 2026”. The Pingtan caption remains “A beach somewhere in Pingtan, China · Nov 2026”. Four persistent selector buttons (34 × 38px) sit centered below with tiny square markers (7px): the active marker fills ink and the others remain outlined. Navigation is bounded without wrapping and has no autoplay. Left/Right keys inside the gallery select the adjacent photo and focus its selector. If a clicked arrow disappears at a boundary, focus moves to the current selector. A polite status reports photo index and caption; selectors expose aria-pressed and identify their controlled slide.

### Personal Song

The listening section heading is The vibe rn... . The listening section selects one real song: Technicolor by Kudasaibeats. Its compact outlined card is (320px) wide with maximum width (100%), minimum height (82px), padding (10px), gap (12px), and square corners. The real local cover uses the original Spotify JPEG, loaded eagerly into a reserved (54px) square. A simple inline SVG music-note fallback sits behind it on the soft theme surface. If artwork loading fails, or a completed image has no natural width, the image hides so broken-image text cannot overlap the card. The artwork link always retains the accessible name Technicolor on Spotify. Centered metadata uses a linked title (13px/1.5) in ink and artist (12px) in muted text. The title truncates safely rather than widening the card. A plain play/pause SVG button has width (32px), minimum height (42px), and a changing accessible action label and pressed state. The external Open on Spotify link stays available at (12px).

Thirty-four decorative bars use a muted lavender-gray token. They remain static until Spotify's actual playback_update reports isPaused false and isBuffering not true and playback has not reached the track duration; clicking alone never fabricates playback. Active bars animate their vertical scale with staggered durations and delays. Paused or buffering states stop the animation. Reduced motion keeps active bars static at scale (0.7).

The first play request progressively loads Spotify's official iframe API as a playback engine, while the custom song card remains the only visible playback surface. The engine is fixed offscreen at left (-10000px), sized (320 × 152px), clipped, and non-interactive to pointer input. Its wrapper is aria-hidden; the iframe is also aria-hidden, removed from tab order, and set to eager loading. Pending load disables the custom action and gives written status. Script errors or a (15s) timeout destroy the partial controller, hide/reset the engine, and report a retry/fallback message. Once ready, the custom button directly calls play or pause. Playback events alone drive its label, pressed state, and bars, including stopping at the end of a track. The external song link remains independently available. No provider player surface is added below the card.

## Do's and Don'ts

### Do:
- **Do** preserve readable neutral theme pairs and use the shared CSS custom properties for new components.
- **Do** keep compact experience before the city on narrow screens.
- **Do** keep all owned UI corners square, including clock panels, fields, media, and zoom controls.
- **Do** use native project disclosures, visible focus, and labelled modal fields with written status feedback.
- **Do** keep colored scenery distinct from the buildings' grayscale-at-rest reveal behavior.
- **Do** reuse the shell, themes, and contact dialog on blog and article pages.
- **Do** respect reduced motion for body colors, chevrons, scene changes, and scrolling.

### Don't:
- **Don't** introduce a decorative card scaffold into reading content.
- **Don't** make scene interaction the only route to portfolio content or contact.
- **Don't** invent published articles or unavailable project previews.
