# jao.bd

The website of Jao, the round navigation display for motorcycles. Plain files in `public/`, nothing to
build. A push to `main` puts it online through Vercel.

* **Order or contact button:** fill in `CONTACT` at the top of `public/script.js`. The button at the end
  of the page stays hidden until then.
* **Texts:** `public/index.html`.
* **The live display** is `public/assets/display.js`, the display's own screen code compiled for the
  browser. It is built in the Jao project with `simulator/web/build.ps1`.

The "coming soon" page that was here before is in the history, at commit `2851d90`.
