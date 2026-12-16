# Pongsit Potikhun’s LINE OA portfolio

[Visit the portfolio](https://pongpoti.github.io/lineoa/)

A static, English-language showcase of OR SKH, P4P SakhonMSO and Fellow Logbook. Each project has a 28-second silent walkthrough and a mobile gallery. The first gallery images show LINE rich menus inside a mobile chat. P4P and Fellow Logbook use their original rich menu artwork. The OR SKH menu is labeled as a concept because its original artwork was unavailable. The mobile screens use the applications’ layouts with English labels and fictional data. The portfolio does not connect to hospital systems.

Fellow Logbook includes both fellow and staff rich menus, case entry, AO/OTA classification, a sample case log, PDF export, and a sample cases-by-fellow LINE Flex Message. Its gallery has eleven images. The Flex Message preview uses fictional names and counts and follows the repository’s `buildCasesByFellowMessages` card structure. The app screen captures come from an isolated demo with synthetic cases.

## Development

Run `npx serve -l 3000` in the repository root and open [localhost:3000](http://localhost:3000). GitHub Pages publishes the root of `main` without a build step.

- The portfolio text and project cards live in `index.html`. Video chapters, gallery order and image descriptions live in `app.js`.
- Use the OR SKH development preview and local P4P fixtures when refreshing the media. Review all captures for sensitive data before publication.
- The videos use H.264 MP4. The screenshots and posters use WebP. Plus Jakarta Sans is distributed under the license in `assets/OFL.txt`.

The bio draws on [Ekachai Hospital’s physician profile](https://www.ekachaihospital.com/th/dr-pongsit-potikhun/) and [Siriraj’s orthopedic fellowship directory](https://www.si.mahidol.ac.th/th/department/orthopedics/012-education-fellow.htm).
