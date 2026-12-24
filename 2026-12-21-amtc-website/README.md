# AMTC website

Landing page for the African Medical Tourism Council. React, Vite and Tailwind CSS. Phones, tablets, laptops and desktops, from 280px to 7680px wide.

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

## Footer links

Add the social media addresses and the privacy policy address in `src/data/content.js` (`socialLinks` and `PRIVACY_POLICY_URL`). Until an address is added, its name shows in the footer but cannot be clicked.

## Scroll animation

Anything marked `data-reveal` fades in and slides up once, when it scrolls into view. Change the distance and speed under "Scroll animation" in `src/index.css`. It is switched off for people whose device is set to reduce motion.

## Enquiry emails

The form sends each enquiry to a small script inside AMTC's own Google account, and the script emails it to africamedicaltourism@gmail.com. No password is stored in this project or on the web host, and no other company handles the message. The script can send email but cannot read the inbox.

Set it up once, signed in as africamedicaltourism@gmail.com and no other account:

1. Open https://script.google.com and choose New project. Name it "AMTC website enquiries".
2. Replace everything in `Code.gs` with `google-apps-script/Code.gs` from this folder.
3. In Project Settings, turn on "Show appsscript.json manifest file in editor". Back in the editor, replace everything in `appsscript.json` with `google-apps-script/appsscript.json`. Save.
4. Choose Deploy, New deployment, then Web app. Set "Execute as" to Me and "Who has access" to Anyone. Choose Deploy.
5. Approve the permission. It should only ask to send email as you. Stop if it asks for anything else.
6. Copy the web app address ending in `/exec` into `ENQUIRY_ENDPOINT` in `src/data/content.js`.
7. Send a test from the website and check the inbox, and the spam folder.

"Anyone" lets visitors send an enquiry. It does not let them see the script, the inbox or other enquiries. Do not share the script project with anyone.

After changing the script, choose Deploy, Manage deployments, edit, New version. The address stays the same.
