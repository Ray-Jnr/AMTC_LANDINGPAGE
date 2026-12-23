# AMTC website

Landing page for the Africa Medical Tourism Council. React, Vite and Tailwind CSS. Phones, tablets, laptops and desktops, from 280px to 7680px wide.

## Run it

1. Install Node.js 22 or later from https://nodejs.org
2. Open a terminal in this folder
3. `npm install`
4. `npm run dev`, then open the address it prints

`npm run build` creates the version to upload to a host, in `dist`.

## Where things are

- `src/data/content.js`: hospital links, directors, FAQs, hotels, `ENQUIRY_ENDPOINT` for the enquiry form, and the "I am a" choices
- `src/sections`: one file per page section
- `src/components/ui`: shadcn/ui components, styled with the design system. When you add more, set sizes in rem, because one spacing unit here is 1px
- `src/index.css`: colours, fonts and text sizes from Figma
- `public/videos`: looping clips

In the Tailwind classes, plain numbers are Figma pixels. `w-609` is 609px on the 1440px frame.

## Screen sizes

Tailwind classes with no prefix are the 1440px Figma design. Prefixes adjust it for narrower screens:

- `laptop:` under 1400px
- `tablet:` under 1000px
- `compact:` under 768px, where the menu button appears
- `phone:` under 533px, matched to the 390px Figma design

Above 1920px the same layout is enlarged, up to double size. The rule is on `html` in `src/index.css`.
