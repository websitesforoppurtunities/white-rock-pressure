# White Rock Pressure Washing website
Static site: index.html, styles.css, script.js.

1. Run `python3 localize_images.py` to save the photos locally (do this before closing Wix).
2. Deploy the folder to Vercel (framework preset: Other, no build command).
3. Quote form: create a form endpoint (e.g. Formspree) and paste it into FORM_ENDPOINT in script.js. Until then it opens the visitor's email app.
4. Sliders: add true before/after pairs to PAIRS in script.js.
