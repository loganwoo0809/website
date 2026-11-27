# Build my personal / academic website

Build a minimalist personal + academic website in this folder (`/Users/loganwoo/Desktop/website`). Plain static HTML, CSS, and a little vanilla JS. No frameworks, no build step, no Jekyll, no Tailwind. It must deploy as-is to GitHub Pages (an `index.html` at the root plus one `.html` per tab, one shared `style.css`, one shared `script.js`, and an `assets/` folder). Hand-write the CSS. Keep the whole thing small enough that I can read and edit every file.

## Overall vibe

Three reference sites. Take exactly what I name from each, nothing else.

1. **marleyx.com**: take the background color only. Everything sits on a warm, papery off-white, hex `#e9e5dd`. Use it for the entire page background on every tab, including behind the nav and footer. No white cards, no gradients, no borders boxing content in. Body text is near-black, `#111`.
2. **zeynebnk.com**: take the typography and the pink. Everything is set in a plain serif: `font-family: "Times New Roman", Times, serif`. Big bold serif name as the h1, normal-weight serif body at about 17 to 18px, generous line height around 1.55. The site should feel like a nicely typeset paper, not a web app. All links are pink, hex `#DE589C`, with no underline by default and an underline on hover. Section headings are bold serif ending in a period, like "Research." and "Writing.". A thin 1px gray horizontal rule separates major sections. Paper entries are: title on one line, authors on the next with my name in bold, venue and year on the third in italics, then a blank line before the next paper.
3. **bosonphoton.github.io**: take the navigation structure only, not the dark theme and not Bootstrap. A slim fixed top bar with lowercase text tabs aligned to the right: `about`, `research`, `writing`, `notes`, `cool stuff`, `personal`. The active tab is pink, the rest are near-black, and they turn pink on hover. The bar has a 1px bottom border in a light warm gray and the same `#e9e5dd` background. On mobile the tabs wrap or collapse into a simple toggle. Each tab is its own `.html` page. Do not condense everything onto one long page.

Layout: a single centered column, max width around 720px, with lots of top padding so the name does not sit right under the nav. Footer at the bottom of every page, small gray serif text: "© 2026 [NAME]" and nothing else.

## The animated cat

zeynebnk.com has a little black pixel-art cat with pink eyes that sits on the page, animated as a GIF. I want my own version, and I want it to show up across the whole site, not just the home page.

- Draw an original pixel-art black cat as an inline SVG or a CSS-pixel sprite (a grid of small squares). Black body, two pink eyes using the same `#DE589C`, a long tail. Roughly 100 to 130px wide. Do not hotlink or copy her GIF.
- Animate it with CSS only: a slow blink every few seconds, a tail that swishes, and a subtle idle breathing bob. Use `steps()` timing so it stays crunchy and pixel-looking, not smooth.
- Place it on the home page next to the contact line, half sitting on the horizontal rule like it is perched on a ledge. On every other page put a smaller version of the same cat in a corner (bottom right of the content column, or tucked next to the page heading). It should feel like the same cat following me around the site.
- Bonus if clicking the cat makes it do a tiny reaction (a jump, an ear twitch, a little pink heart pixel that pops up and fades).

## Cutesy details

Keep the layout minimalist, but sprinkle in small cute touches so it does not feel sterile. Ideas, pick several and make them tasteful and small:

- Little pixel-art doodles in the margins or next to section headings: a tiny beagle sleeping on a doghouse roof (Snoopy-inspired, but draw your own original pixel version, do not copy Peanuts art), a pixel flower, a tiny star, a coffee cup, a paper airplane.
- Pink pixel hearts or sparkles as list bullets instead of plain dots on the "cool stuff" and "personal" pages.
- A pixel-art divider (a row of tiny flowers or paw prints) in place of one or two of the plain horizontal rules.
- Custom cursor on hover over links: a small pink pixel paw or heart.
- A faint, slow floating animation on one or two of the doodles so the page feels alive.
- Favicon: the cat's face as a 32x32 pixel-art favicon.

Everything cute must be drawn as inline SVG or CSS, pixel-art style, in only black, `#DE589C` pink, and maybe one soft accent like a pale pink `#F4C2D7`. No emoji, no stock illustrations, no clip art, no external image hotlinks.

## Pages and placeholder content

Use placeholders in square brackets so I can fill them in. Keep the copy short.

- `index.html` (about): h1 with [FULL NAME]. One or two short intro paragraphs: [what I study / where], [what I am interested in], [a line about what I do for fun]. Then a contact line written like `[user] [at] [school] [dot] edu` and a row of pink lowercase links separated by slashes: `x / linkedin / scholar / github / cv`. The cat sits right here. Then a horizontal rule and a short "Research." teaser with two placeholder papers in the three-line format above, and a pink "see all →" link to the research page.
- `research.html`: "Research." heading, one-sentence interests line, then a full list of placeholder papers (make four). Below it an "Awards & Recognition." heading with three placeholder lines in the form `[Award], [Year]`.
- `writing.html`: "Writing." heading, a short list of placeholder essay titles with dates, each title a pink link.
- `notes.html`: "Notes." heading, a list of placeholder course or reading notes, each a pink link with a one-line gray description.
- `coolstuff.html`: "Cool stuff." heading, a bulleted list of placeholder links to things I like, with the cute pink bullets.
- `personal.html`: "Personal." heading, a few short paragraphs of placeholders about hobbies, plus a small spot where I can later drop in photos (a simple 2-column grid of placeholder squares with a pale pink background).

## Quality bar

- Pixel-perfect consistency: nav, footer, column width, and cat identical across pages. Share the CSS and JS, do not duplicate inline styles per page.
- Works with JS disabled (the cat just does not react on click, nothing else breaks).
- Looks right at 375px, 768px, and 1440px wide. Nothing scrolls horizontally.
- Lighthouse accessibility should be clean: real `<nav>`, `<main>`, `<footer>`, alt text or `aria-hidden` on decorative art, focus styles on links that match the pink.
- No external dependencies at all except an optional Google Fonts fallback. Prefer the system Times New Roman so the page loads instantly.
- After building, open `index.html` in a browser, screenshot each page, and fix anything that does not match this spec before you report back.
