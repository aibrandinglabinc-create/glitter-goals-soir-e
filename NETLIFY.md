# Netlify Forms wiring

- The live form in `src/components/soiree/SignupForm.tsx` is named `save-the-date`, has `data-netlify="true"`, a hidden `form-name` field and a `bot-field` honeypot.
- Because the page is rendered by JavaScript, `public/__forms.html` holds a hidden static copy of the same form. Netlify scans it at deploy time and registers the form. Keep its field names in sync with the live form.
- On submit, the app POSTs the fields URL-encoded to `/__forms.html` with fetch. Success is only shown when Netlify answers with a 2xx status; anything else shows an inline error.
- In the Lovable preview there is no Netlify form handler, so submissions show the error message. That is expected.
- Entries appear in Netlify under Site configuration > Forms once the site is deployed and form detection is enabled.

# Deploying on Netlify

This is a TanStack Start app. Add the Netlify adapter (`npm i -D @netlify/vite-plugin-tanstack-start`, then add `netlify()` to the plugins in `vite.config.ts`) and deploy with the default build command.
