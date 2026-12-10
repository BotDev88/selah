# Selah — Scroll the Word

A Bible verse feed that installs on any phone straight from the browser (a PWA), with no app store.

- **Scroll:** a random verse per swipe, with filters for All, Old, New, Wisdom (Job to Song of Solomon) and Gospels. Save (♥ or double-tap), read the full chapter, share, copy.
- **Plans:** a chapter a day, with a progress bar, day grid and streak. Featured plans: Proverbs 31-day challenge, John in 21 days, 30 days in the Psalms, Mark, Romans, James, Genesis. You can also start a chapter a day through any book.
- **Version:** TS2009 by default via the YouVersion Platform REST API, any other version your App Key is licensed for, or the built-in KJV (public domain, works offline).

Text is always shown exactly as the source returns it. The copyright line of each version is shown in the chapter reader and the Version sheet.

## Files
| File | What it is |
|---|---|
| index.html | The app |
| config.js | Your settings: Worker address and default version |
| kjv.json | Built-in King James Version (66 books, 31,102 verses) |
| sw.js | Offline support for the app and KJV |
| manifest.webmanifest, icons/ | Lets phones install it like an app |
| worker.js | The Cloudflare Worker (goes on Cloudflare, not GitHub) |

## Step 1: Get your YouVersion App Key
1. Sign up at https://platform.youversion.com and create an app.
2. Copy its App Key.
3. Check which versions your key can use. If TS2009 isn't one of them, Selah starts in KJV and shows the versions you do have.

## Step 2: Create the free Cloudflare Worker (it keeps your key secret)
1. Make a free account at https://dash.cloudflare.com.
2. Go to Workers & Pages → Create → Create Worker. Name it e.g. `selah-bible`, then Deploy.
3. Click Edit code, replace everything with the contents of `worker.js`, then Deploy.
4. Under Settings → Variables and Secrets, add:
   - `YVP_APP_KEY` as type **Secret**, with your App Key as the value.
   - `ALLOWED_ORIGINS` as type **Text**, with your app's address, e.g. `https://yourname.github.io`. That's the site only, with no `/selah` path.
5. Copy the Worker's address, e.g. `https://selah-bible.yourname.workers.dev`.

## Step 3: Connect the app
Open `config.js` and paste the Worker address:
```js
apiBase: "https://selah-bible.yourname.workers.dev",
```

## Step 4: Put the app online (GitHub Pages, free)
1. Create a public GitHub repository, e.g. `selah`.
2. Choose Add file → Upload files and upload everything **except worker.js** (keep the `icons` folder). Commit.
3. Go to Settings → Pages and choose Deploy from a branch → `main` → `/ (root)`.
4. It goes live at `https://yourname.github.io/selah/`.

## Install on a phone
- Android (Chrome): open the link and tap the Install banner, or use menu ⋮ → Install app.
- iPhone (Safari): open the link and tap Share → Add to Home Screen.

## YouVersion rules this app follows
- The App Key stays on Cloudflare and never goes into the app code.
- Bible text is re-used only within each response's `Cache-Control` time. There's no bulk download and no permanent storage. Saved verses store only the reference, and the text is fetched again when shown.
- The version's copyright line is shown when reading.
- Free, non-commercial use. Before adding ads or paid features, read the Terms at platform.youversion.com.

## XP, daily goal and streaks
- **Daily goal: 20 XP.** Your streak only grows on days you reach it.
- **Verses:** +1 XP, but only if the verse stays on screen long enough to read (3 to 8 seconds, depending on length). Fast swiping earns nothing. At most 10 XP a day comes from verses.
- **Chapters:** +10 XP. The button unlocks only after you scroll to the end and spend a fair reading time (20 to 90 seconds, depending on length). Each chapter pays once a day. Your plan chapter always counts, plus up to 3 other chapters a day. Undo and re-marking never pays twice.
- In practice: about 10 verses plus your plan chapter, or two chapters, reaches the goal.
- Tap the green ring at the top to see today's progress and the rules.

### The devil
- If you skip one or more days, the next time you open Selah the devil sneaks in. He takes your streak and 10 XP for each missed day (up to 50).
- Reach the 20 XP goal that same day and he has to give the XP back. A lost streak stays lost.
- To see him without losing anything, add `#devil` to the end of the app's address.

## One-tap install page
Share **install.html** with people: `https://yourname.github.io/selah/install.html`
- **Android (Chrome, Samsung Internet, Edge):** a big green **Install Selah** button. One tap, then confirm.
- **iPhone/iPad:** Apple doesn't allow one-tap installs from websites. The page shows a 2-step guide, with an arrow pointing at Safari's Share button.
- **Computer:** shows a QR code to scan with a phone.
- If it's already installed, the page says so.

The app itself also shows a small "Put Selah on your home screen" banner. On iPhone, its "Show me" button opens this page.

### Optional: a real Android .apk file
1. Go to https://www.pwabuilder.com and enter your site address, e.g. `https://yourname.github.io/selah/`.
2. Click **Package for stores → Android → Generate**, then download the zip.
3. On GitHub, open your repo → **Releases → Create a new release** and attach the `.apk` from the zip.
4. Copy the .apk download link into `apkUrl` in `config.js`. A "Download the Android app (.apk)" button then appears on the install page.

People installing the .apk must allow "Install unknown apps" for their browser. For most people, the one-tap web install is simpler.
