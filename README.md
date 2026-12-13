# Trafo Link app

Mobile app for Trafo Link (Pvt) Ltd, built with Expo (React Native) from the content and theme of https://www.trafolink.pk. One codebase runs on Android, iPhone and the web.

## What's inside

- Same pages as the website: Home, About, Products & Services (9 product pages), Business Units (5 unit pages), Clients (149 logos), Our Presence, Contact, and the Trafo Link Profile PDF.
- Same theme: teal `#117586`, dark `#2B2C2E`, Poppins body text, Roboto headings, square buttons, the website's navbar, footer, page banners and card effects.
- Contact form: the website's form has no server behind it, so the app opens the phone's email app with the message filled in and addressed to info@trafolink.pk. Phone numbers, email and addresses are tappable.

## Run it on a phone

1. Install **Expo Go** from the Play Store or App Store.
2. On this computer, in this folder: `npx expo start`
3. Scan the QR code with Expo Go (Android) or the Camera app (iPhone). The phone and computer must be on the same Wi-Fi.

Web preview: `npx expo start --web`

## Live web version

https://saheriqbaldev-prog.github.io/trafolink-app/

It is hosted on GitHub Pages from the `gh-pages` branch. To publish your latest changes:

```
npm run deploy
```

This builds the web app into `dist/`, prepares it for GitHub Pages (`scripts/prepare-pages.js`) and pushes it to the `gh-pages` branch. The page carries a `noindex` tag so it does not compete with trafolink.pk in Google; remove that line in `scripts/prepare-pages.js` if the app should be found in search.

## Build an installable APK / store build

Uses Expo's cloud build service (a free Expo account is needed):

```
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview      # APK to install directly
npx eas-cli@latest build -p android --profile production   # .aab for the Play Store
npx eas-cli@latest build -p ios --profile production       # needs an Apple Developer account
```

## Where to change things

| What | File |
| --- | --- |
| Colours and fonts | `src/theme.ts` |
| Phone numbers, email, addresses, social links | `src/data/company.ts` |
| Product and business-unit cards | `src/data/catalog.ts` |
| Full text of product and unit pages | `src/data/pages.json` |
| Client logos | `assets/img/clients/` and `src/data/clients.ts` |
| Screens | `src/app/` |

The social buttons on the website have empty links, so the app's social buttons do nothing until real URLs are added in `src/data/company.ts`.

## Checks

```
npx tsc --noEmit
npx expo-doctor
```
