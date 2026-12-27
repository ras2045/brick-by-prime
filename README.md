# Brick by Prime, standalone

This folder holds a copy of Brick by Prime that runs on any website, with no Claude account needed.

- **index.html**: the whole game. Open it in a browser and it plays.
- **firestore.rules**: rules for the optional shared boards (see step 2).
- **manifest.webmanifest, sw.js, icon-*.png**: let players install the game and play offline.
- **og.png**: the picture shown when the link is shared.

Without step 2, everything works, but each player's star hall, stack map, daily board and visit count only show their own device.

## Install it like an app

On a phone, open the site and choose "Add to Home screen" (Chrome) or Share, then "Add to Home Screen" (Safari). The game then opens full screen and works offline. New versions arrive the next time it's opened online.

## 1. Put it online (free)

**GitHub Pages**
1. On github.com, make a new public repository, for example `brick-by-prime`.
2. Upload `index.html` to it (Add file, then Upload files, then Commit).
3. Open Settings, then Pages. Under Build and deployment, choose Deploy from a branch, branch `main`, folder `/ (root)`, then Save.
4. After a minute the game is at `https://YOUR-USERNAME.github.io/brick-by-prime/`.

**Or Netlify Drop**: open app.netlify.com/drop and drag this folder onto the page. Netlify gives you an address straight away. Sign up there to keep the site permanently.

## 2. Turn on the shared boards (optional, free)

1. On console.firebase.google.com, add a project (Google Analytics isn't needed).
2. Build, then Authentication, then Get started. Under Sign-in method, turn on **Anonymous**.
3. Build, then Firestore Database, then Create database (production mode). On the Rules tab, replace the text with the contents of `firestore.rules`, then Publish.
4. Authentication, then Settings, then Authorized domains: add your site's domain, for example `YOUR-USERNAME.github.io`.
5. Project settings, then Your apps, then the web icon `</>`. Register an app and copy the `firebaseConfig` block.
6. In `index.html`, find `window.BBP_FIREBASE=null;` near the top and replace `null` with that block, for example
   `window.BBP_FIREBASE={apiKey:"...",authDomain:"...",projectId:"...",appId:"..."};`
   This config is meant to be public in web pages. The rules decide who can write what.
7. Upload the changed `index.html` again.

Firebase's free plan allows 50,000 reads a day. Each visit reads every player's saved entries, so the free plan covers roughly a few hundred visits a day once there are about a hundred players.

## Notes
- The standalone site starts with empty boards. Data from the Claude version stays there.
- Players get an anonymous id from Firebase. No names or emails are collected.
