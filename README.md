# Fuzzketeers website

The showcase and privacy policy for the Fuzzketeers Android app. It is plain HTML and CSS with no build step: open `index.html`.

The pictures are drawn by the app. The text uses DM Sans under the SIL Open Font Licence, in `dm-sans-licence.txt`. Keep `privacy.html` in step with what the app does, as Google Play links to it.

`play.html` lets visitors dress up a fuzzy. Its script, `play.js`, is built from the app's private repository, so do not edit it here. It includes three.js under the MIT licence, in `three-licence.txt`.

The front page fetches `play.js` ahead of time, so when it changes, raise the number after `play.js?` in both `index.html` and `play.html`. Opening either page with `?check` shows how long each step of drawing the fuzzy took.

Visits are counted by GoatCounter, without cookies, at https://fuzzketeers.goatcounter.com. Its script, `count.js`, is an unchanged copy of https://gc.zgo.at/count.js under the ISC licence. `privacy.html` says what is counted, so update it if that changes. Visits to a local copy of the site are not counted.

`stats.html` shows those numbers in a layout made for phones. No page links to it. It asks for a GoatCounter key with only the Read statistics permission, and keeps it in that browser. Never put a key in this repository.

`studio.html` is a layout mock-up of a desktop version of the toy. No page links to it. `studio.js` opens up a few settings in `play.js` by swapping pieces of its text, so it stops with a message if a new build of `play.js` no longer matches. The finished version should be built in the app's repository instead.
