# Project rules
- Single pinned scroll experience in src/routes/index.tsx; stages driven by JS-set CSS vars (--flap, --rise, --v, --iv). Why: one rAF loop keeps 60fps without React re-renders.
- Brand marks live in src/components/soiree (Monogram.tsx, Lockup.tsx) so client artwork can be swapped without touching the page.
- Signup posts to Netlify Forms via public/__forms.html; keep its fields in sync with SignupForm.tsx. Why: Netlify only detects static HTML forms.
- Reduced motion uses the `.rm` class to render every section statically. Why: accessibility requirement.
