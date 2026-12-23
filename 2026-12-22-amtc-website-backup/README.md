# AMTC website

Landing page for the Africa Medical Tourism Council. React, Vite and Tailwind CSS. Desktop layout, 1024px and wider.

## Run it

1. Install Node.js 22 or later from https://nodejs.org
2. Open a terminal in this folder
3. `npm install`
4. `npm run dev`, then open the address it prints

`npm run build` creates the version to upload to a host, in `dist`.

## Where things are

- `src/data/content.js`: hospital links, directors, FAQs, hotels, and `ENQUIRY_ENDPOINT` for the enquiry form
- `src/sections`: one file per page section
- `src/index.css`: colours, fonts and text sizes from Figma
- `public/videos`: looping clips

In the Tailwind classes, plain numbers are Figma pixels. `w-609` is 609px on the 1440px frame.
