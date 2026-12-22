# Fuzzketeers website

The showcase and privacy policy for the Fuzzketeers Android app. It is plain HTML and CSS with no build step: open `index.html`.

The pictures are drawn by the app. The text uses DM Sans under the SIL Open Font Licence, in `dm-sans-licence.txt`. Keep `privacy.html` in step with what the app does, as Google Play links to it.

`play.html` lets visitors dress up a fuzzy. Its script, `play.js`, is built from the app's private repository, so do not edit it here. It includes three.js under the MIT licence, in `three-licence.txt`.

The front page fetches `play.js` ahead of time, so when it changes, raise the number after `play.js?` in both `index.html` and `play.html`. Opening either page with `?check` shows how long each step of drawing the fuzzy took.
