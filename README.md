# forestofloops.com

Arannya Bhattacherjee's mathematics site. Built with Next.js (App Router), no UI libraries.

```sh
npm ci
npm run dev     # http://localhost:3000
npm run build
```

- **Main pages** (`app/page.js`, `app/research`, `app/resources`, `app/curriculum-vitae`): the words are in each file.
- **Teaching:** add a term or course in `lib/content.js`.
- **Update the CV:** replace `public/arannya-bhattacherjee-cv.pdf`, then refresh the page images with
  `pdftoppm -r 130 -png public/arannya-bhattacherjee-cv.pdf public/cv-page`.
- **Explore:** pages in `app/explore`, text in `lib/content.js`, drawings in `components/` (plain SVG, isometric).
- **Colours and type:** top of `app/globals.css`.
