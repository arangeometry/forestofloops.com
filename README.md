# forestofloops.com

Arannya Bhattacherjee's mathematics site. Built with Next.js (App Router), no UI libraries.

```sh
npm ci
npm run dev     # http://localhost:3000
npm run build
```

- **Main pages:** `app/page.js`, `app/research`, `app/resources`, `app/curriculum-vitae`. The words are in each file.
- **Lecture notes:** `lib/notes.js`. **Teaching terms, site details, Explore text:** `lib/content.js`.
- **Update the CV:** replace `public/arannya-bhattacherjee-cv.pdf`, then refresh the page images with
  `pdftoppm -r 130 -png public/arannya-bhattacherjee-cv.pdf public/cv-page`.
- **Search and AI:** page titles, descriptions and structured data are in `lib/seo.js`; `public/llms.txt` summarizes the site for AI assistants. Update both when a paper or course is added.
- **3D pictures:** `lib/scenes.js` (three.js), with the mathematics in `lib/maths.js`. Flat drawings in `components/` show first and stay if WebGL is missing.
- **Look:** `app/globals.css`, shared layout pieces in `components/Kit.js`.
- **Logo:** `components/Mark.js`; files to reuse elsewhere in `public/brand/`.
