# sandbox-playground
throwaway test repo for beagle sandbox

## Playground page

`site/index.html` is a tiny static page: a "Sandbox playground" heading and a
"Count" button that increments a number shown next to it (starting at 0). It
uses inline CSS and JS only, so it works straight from `file://`.

`tests/page.test.js` opens the page in headless Chromium with Playwright,
checks the heading, clicks "Count" twice and checks the count reads 2.
Run it with:

```
node tests/page.test.js
```

It prints `ok` and exits 0 on success; otherwise it prints why and exits 1.
