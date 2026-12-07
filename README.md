# Glitter & Goals Soirée

Design and build a Save the Date landing page for the Glitter & Goals Vision Board Soirée, a luxury vision board event hosted by Lynn's Angel Foundation. It is a high-end charity event (the budget is around $150k), so the site must look like it was made by a top editorial web designer and developer, not a template.

QUALITY BAR
This must look like a $50,000 site made by an award-level graphic designer and creative developer working together: ultra-cinematic, with the visual fidelity of an 8K film frame. Concretely:
- Cinematic lighting and colour grading: a single motivated light source, soft falloff, believable shadows and highlights, a rich tonal range, and gentle film grain.
- Real depth: layered planes that move at different rates, shallow depth of field on foreground elements, and subtle camera-like drift or parallax.
- Tactile, photographic materials: paper with visible fibre, foil with real crinkle and reflection, silk with soft folds. No flat vector fills and no default shadows.
- 8K imagery: every image and texture (paper, foil, silk, seal, backgrounds) is created at 8K source resolution (7680 x 4320 or equivalent) so it holds up on large retina and 5K displays. Do not use low-resolution or stock-looking images. Export optimised responsive versions (srcset, WebP or AVIF, with the 8K master kept for the largest screens) so it stays sharp without slowing the page. Render any WebGL or canvas layers at the device pixel ratio, and keep type crisp.
- Fluid, intentional motion at 60fps: custom easing, smooth scroll-linked animation, nothing janky, and no generic fade-ups.
- Obsessive typographic detail: optical kerning, fine hairlines, perfect alignment to a grid, and generous spacing.
Keep it performant and accessible. Optimise assets, lazy-load heavy layers, and fall back gracefully on low-power devices.

PURPOSE
Collect first name, last name and email. Nothing is for sale. It should make women excited about the event and proud to share the link.

AESTHETIC REFERENCE
Study https://theframeworkacademy.com/ closely and match its level of editorial polish and typographic confidence: very large high-contrast Didone serif headlines with one word set in a soft italic accent, ghosted or outlined type, a fine hairline grid, tiny wide-tracked labels with a short rule before them, hairline-ruled tables, a solid dark band that breaks the page, and plenty of white space. Do not copy its layout, wording or imagery. Think Chanel and Tom Ford restraint: quiet, expensive, intentional. Take real creative control. I am hiring you for your taste, so make bold design decisions rather than safe ones.

STRUCTURE (fixed)
One page with no content below the fold. The whole experience is a single pinned hero. Scrolling drives it through four sections in place, about five screen heights in total:
1. Arrival. It must look complete with no scrolling.
2. The promise.
3. What to Expect. The five items pass through one at a time.
4. The close, with the signup form. The sequence ends and holds here.
A small "Add Me to the List" button stays visible the whole time and jumps straight to the form.

OPENING IDEA (your call)
I picture the arrival as a full-bleed luxury envelope that fills the entire screen: pearl paper with real grain, a pointed flap, and a gold foil seal carrying an interlocking GG monogram. Scrolling opens the flap to reveal a violet silk lining, and the card rises out and becomes the page. If you have a stronger first screen that says "invitation" with the same luxury, use it. Avoid anything that looks like a cheap evite, clip art or a PowerPoint template. No stock photos of people.

TYPE
"Glitter" in a large, flowing, high-contrast formal script. The ampersand in matching script. "GOALS" in slim art-deco display capitals with a little flourish (I will attach an example of this lockup). Everything else: a refined Didone serif for headings, an elegant italic serif for body, and a small tracked sans for labels. Use script only for the title and single accent words. Never set whole sentences in script. No stock icons or emoji.

COLOUR (with depth, never flat)
- Pearl and ivory paper, shifting from near-white to warm bone.
- Ink violet for text.
- Violet silk, lit from one side: roughly #8C6CCB through #5B3E99 to #2C1658.
- Champagne foil gold, used sparingly and metallic, never yellow: a dark edge, a body and one bright highlight band. Use it only for the seal, hairlines, the ampersand and the button.
Purple and gold together can look cheap. Keep gold small and metallic, keep lots of pearl, and use gradients and light for depth throughout.

GLITTER
Restrained, fine, realistic glitter: tiny sparse flecks of champagne gold with a few amethyst and white. Never large soft circles, confetti, or a sprinkled-everywhere look, which reads childish. It should feel like light catching on foil and paper, concentrated near the seal and the headlines, with plenty of clean space. A shimmer of light sweeps across it every few seconds. Each fleck has its own facet angle and flashes only when that angle meets the light, so nothing blinks uniformly or loops like a GIF. The light follows the cursor on desktop and device tilt on phones, with a slow automatic drift as fallback. Layer it at different depths and rates so the page has parallax. Pause when the tab is hidden. With prefers-reduced-motion, show all the copy and the form as one complete static composition.

MOBILE
Art-direct the phone layout separately at 390px wide. Do not just shrink the desktop. Every section must be readable on a tall screen with no clipped text. Reduce particle count, cap the pixel ratio, keep tap targets at least 44px and avoid horizontal overflow.

FORM
Netlify Forms. A static HTML form named "save-the-date" with data-netlify="true", a hidden form-name field and a honeypot field. Because this is a JavaScript app, also include a hidden static copy of the form in index.html so Netlify detects it. Fields: first name, last name, email, all required, with proper autocomplete values and the email keyboard on phones. Button label: "Add Me to the List". Submit with fetch without leaving the page. Show an inline confirmation on success and a clear message on failure. Never show success unless Netlify actually accepted the submission.

RULES
No em dashes and no exclamation points anywhere. No "scroll" cue and no section counters or numbering. All text is real HTML in reading order, and the page is keyboard and screen-reader friendly. Meet WCAG AA contrast.

COPY (use word for word)
SAVE THE DATE
GLITTER & GOALS VISION BOARD SOIRÉE
Sunday, January 17, 2027
Lynn's Angel Foundation
DREAM | PLAN | CREATE | EXECUTE

Glitter & Goals is a luxury vision board experience designed to help you clarify your vision, set bold goals, and frame your future for a powerful 2027.

Take time to get specific about what you want to create in the year ahead. Reflect on what matters most to you, give those priorities a place on your vision board, and identify the first steps you can take to bring them to life.

WHAT TO EXPECT

INSPIRING SPEAKERS
Hear perspectives that challenge you to think bigger and get intentional about the goals you choose for 2027.

CURATED EXPERIENCES
Make space for reflection, creativity, and meaningful conversation throughout the soirée.

VISION BOARD CREATION
Create a personal vision board that captures what you want to build, pursue, or prioritize in 2027. Use it as a visual reminder of where you're headed and what you want to act on first.

LUXURY GIVEAWAYS
Enjoy the chance to receive a luxury giveaway during the event.

GOURMET BITES & SIPS
Enjoy gourmet bites and sips as you create your vision board and connect with fellow guests.

A Sophisticated Vision Board Experience with Purpose, Beauty & Impact.

LYNN'S ANGEL FOUNDATION
TICKET SALES COMING SOON

ATTACHMENTS
1. The "Glitter & Goals" lettering example (script Glitter, script ampersand, slim deco GOALS).
2. The interlocking GG monogram PNG. Trace it into a clean SVG and render it in gold foil. Keep it in its own component so the file can be swapped later.
3. The mood-board image for colour and feel only.

DELIVER
Working code I can export to GitHub and deploy on Netlify, plus short notes on how the form is wired for Netlify.

The three attachments listed above are not attached yet. Start with stand-ins for the lettering lockup and the GG monogram, kept in swappable components, and I'll swap in the real files later.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/109cc9a3-1ce4-49ec-b09b-4b32081373a5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
