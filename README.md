# Zimsy

Handmade gifts from Goa — For Life’s Little Extras.

This is the first frontend prototype, built with dependency-free HTML, CSS and JavaScript. It includes an asymmetric hero, a collection browser, and favourites stored locally in the browser.

## Run locally

Clone the repository, open it in Antigravity or VS Code, and serve the `dist` directory:

```sh
git clone https://github.com/muqeetk42/Zimsy.git
cd Zimsy
python -m http.server 8000 --directory dist
```

Open http://localhost:8000 in your browser. On Windows, use `py -m http.server 8000 --directory dist` if `python` is unavailable.

## Design

- Sage: `#9CAF88`
- Off-white: `#F7F5EF`
- Olive: `#34432D`
- Bodoni Moda, licensed under the SIL Open Font License (see `dist/OFL.txt`).

Product images are AI-generated design placeholders. The full spatial browsing experience, actual catalog, backend, and checkout are not yet implemented.

## Working with the repository

Pull the latest `main` before editing. Review changes in a branch before pushing where practical. The GitHub repository contains the portable frontend, and the private ChatGPT Sites deployment is maintained separately.
