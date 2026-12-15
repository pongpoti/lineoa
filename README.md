# Pongsit’s LINE OA portfolio

[Visit the portfolio](https://pongpoti.github.io/pongsitpot.github.io/)

This bilingual static site showcases OR SKH and P4P SakhonMSO. The interactive phone previews use fictional schedules and scorecards stored in `app.js`. They work offline once the page loads and make no requests to hospital services.

## Development

Run `python3 -m http.server 3000` in the repository root and open [localhost:3000](http://localhost:3000). There is no build step. GitHub Pages publishes the root of `main`.

- Edit the English text and Thai translations in `index.html`. The dialogs and preview controls are in `app.js`.
- Keep demo data fictional. Check both languages and layouts on mobile and desktop before publishing.
- The fonts are Plus Jakarta Sans and Noto Sans Thai, distributed under the licenses in `assets/`.
