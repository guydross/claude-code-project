# Investment Apartment Package, eight Hebrew designs

Eight layouts of the same seven-item package (the lawyer is optional; brokerage is offered separately, outside the package), 2160 x 2700 px. Headlines are from the approved slogan list; each item has one line of plain information.

Text and layout are in `src/build.js` (needs Node and Playwright with Chromium): `node src/build.js`. The boiler switch and contract pictures are drawn by `src/switch.js` and `src/contract.js` (run from `src/`). PNG files are written to `src/out/`; the posters here are those saved as JPEG, quality 93. The Open Sans licence is in `src/img/`.

The blue and gold cloth pictures are not in this public repository. To rebuild, run `src/prepare_satin.py blue.jpg gold.jpg src/img` with the brand originals first.
