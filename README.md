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
- **Verses:** the card must stay on screen long enough to read: 3 to 8 seconds, depending on length. Fast swiping earns nothing. The first 20 verses a day give 1 XP each, the next 40 give ½, the next 80 give ¼, and so on.
- **Chapters:** +10 XP. The button unlocks only after you scroll to the end and spend a fair reading time (20 to 90 seconds, depending on length). Each chapter pays once a day. Your plan chapter always counts, plus up to 3 other chapters a day. Undo and re-marking never pays twice.
- **Daily goal bonus:** +10 XP each time you reach the 20 XP goal.
- In practice, 20 verses, two chapters, or any mix reaches the goal.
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

## Verse of the Day and daily reminders
- The first card in the feed (on "All") is the **Verse of the Day**. Everyone gets the same verse on the same date. `votd.js` holds a list of 155 well-known verse **references** only. The text always comes from the Bible data.
- Under **Plans → Daily reminders**, readers choose a Verse of the Day time and a streak reminder time. The streak reminder is skipped on days they've already reached the goal.
- iPhone: reminders only work in the app installed from Safari (iOS 16.4 or newer). Android: works in Chrome.

### Cloudflare setup (one time)
1. **Storage & Databases → KV → Create**: name it `selah-subs`.
2. **selah-api Worker → Settings → Bindings → Add → KV namespace**: variable name `SUBS`, namespace `selah-subs`.
3. **Settings → Variables and Secrets**: add `VAPID_PUBLIC` (Text), `VAPID_PRIVATE` (Secret) and `VAPID_SUBJECT` (Text, `mailto:` + your email). The values are in `cloudflare-settings.txt`. **Never put VAPID_PRIVATE on GitHub.**
4. **Settings → Trigger events → Add → Cron trigger**: `*/15 * * * *` (every 15 minutes).
5. **Edit code**: paste the new `worker.js` and click **Deploy**.

### Free-plan limits (Cloudflare KV)
About 1,000 writes a day. Each reader uses one write when they save reminders, and one a day when they reach their goal with the streak reminder on. That's plenty for hundreds of daily readers. If Selah grows past that, Cloudflare's $5/month plan removes the limit.

### Versions
`preferredVersions` in `config.js` decides which version new readers get: the first one your App Key can use. It's TS2009, then WMB, for now. Once TS2009 is licensed, Selah switches to it on its own. A version a reader picks themselves always wins.

## Learn (memorize verses)
- Readers tap **Learn** on any verse card, or add a well-known verse or a saved verse from the **Learn** tab. Only the reference is stored. The text is loaded fresh from the Bible each time.
- Each lesson has 1–3 short exercises that get harder with each level (0–5 stars): read and listen, fill in the blanks, put the pieces in order, first letters, then type it from memory.
- No mistakes: up a level, and the verse comes back after 1, 2, 4, 7, then 14 days. A few mistakes: same level, back tomorrow. Many mistakes: down a level.
- +5 XP per verse practised, once per verse per day. It counts toward the daily goal.
- A red number on the Learn tab shows how many verses are due today.

## Pray tab
- **The Lord's Prayer** comes straight from Scripture (Matthew 6:9–13), in the reader's chosen version.
- **Written prayers:** salvation, loved ones to know Jesus, husband, wife, son, daughter, family, protection, morning, night, anxiety, healing, guidance, forgiveness, thanksgiving, and work and provision. The app labels them as written prayers, not Scripture. Each lists Bible verses, and the verse text comes from the Bible data.
- All prayers live in **`prayers.js`**. You can edit, add or remove them there, keeping the same shape. A prayer needs: `id`, `cat` (one of `SELAH_PRAYER_CATS`), `title`, `text`, and `refs` (verse references like `PSA.91.1`).
- **My prayer list:** readers add their own requests, mark them **Answered**, and see their answered prayers. Everything stays on their phone.
- **Amen** records that the reader prayed today. It deliberately gives no XP.

## Books of the Bible course (Learn tab → Courses)
- 8 lessons: Law, History, Poetry & Wisdom, Major Prophets, Minor Prophets, Gospels & Acts, Paul's Letters, General Letters & Revelation. Each lesson unlocks when the one before it is finished.
- Exercises: study the list, tap the books in order, what comes next or before, fill the gap, and which section a book is in.
- **Final test:** 10 questions, one try each. 8 or more right earns the trophy.
- XP: +5 per lesson and +15 for passing the test, each once a day.

## Video cards
- On the **All** feed, roughly every 6th card is a short Bible video from the YouVersion Platform (the "Extra-Biblical content" licence). If the licence isn't active, the API sends back no videos and the feed simply shows verses.
- A video plays silently when it's mostly on screen and pauses when you scroll away. Tap the speaker for sound.
- **Read the passage** opens the linked chapter, and **YouVersion ↗** opens the video on bible.com.
- XP: **+2** for watching 20 seconds (or most of a short video), and **+10** for finishing it. Each pays once per video per day.
- A gold XP bar along the bottom of each video fills as it plays. Markers at the watch point (+2) and the end (+10) turn gold with a ✓ once earned, and stay gold if already earned today.
- iPhones play the streams natively. Other phones use `hls.light.min.js` (hls.js, Apache-2.0 licence), which only loads when needed. If a video can't play, the card shows a "Watch on YouVersion" button.
- The Worker must allow video requests: use the latest `worker.js` (it allows `/v1/videos`).

## Your progress, backup and restore
- Tap the **⚡ XP number** at the top to see your progress: XP, streak, best streak, goal days, verses mastered and prayers answered.
- **Back up now** gives a short code like `PAX-7K3QM`, kept for 30 days on your Cloudflare Worker (in the same `selah-subs` storage). With no internet, it gives a long code you can copy instead. The long code never expires.
- **Restore** (on a new phone or after reinstalling): type the code. It replaces that phone's XP, streak, plans, saved verses, Learn verses, Books course, prayer list and version choice. Reminder times aren't included, so set them again on the new phone.
- The Worker needs the latest `worker.js` for short codes. Long codes work without it.

## Shield of Faith
- On **Your progress** (tap the ⚡ XP number), buy a shield for **50 XP**. You can hold 2.
- When you miss days, each shield covers one missed day. If you have enough, the devil is blocked: a blue screen shows Ephesians 6:16, your streak survives, and no XP is taken.
- Not enough shields to cover every missed day? The devil steals as usual, and you keep your shields.
- A small shield next to the streak flame shows how many you have. To preview the blocked screen, add `#shield` to the end of the app's address.

## Streak milestones and Streak Repair
- **Free Shield of Faith** at 7, 30, 100 and 365-day streaks, with a celebration. If you already hold 2 shields, you get +50 XP instead.
- **Restore your streak:** if the devil steals your streak, you can buy it back on the **same day** for **100 XP**. Use the button on the devil screen, or on Your progress. The celebration shows Joel 2:25 from the Bible text.

## Badges
- 24 badges on **Your progress** (tap your XP). Earned badges are in colour; locked ones are grey, with a progress bar. Tap a badge to see how to earn it, or when you earned it.
- A "Badge earned!" card pops up at the bottom when you earn one. It waits until any celebration or devil screen is closed.
- Badges: streaks (3, 7, 30, 100, 365 days), verse cards (100, 1,000), chapters (1, 10, 50), finishing a plan, saving a verse, mastering verses (1, 10), the Books of the Bible test, praying on 7 days, an answered prayer, videos (1, 10), blocking the devil with a shield, restoring a streak, and lifetime XP (1,000, 5,000).
- Existing users get any badges they have already earned quietly on first open, with one message.
- Lifetime counts are kept in `selah.xp` (`life`, `badges`), so they are included in backups.

## Saved verses
- Each saved verse is a card: reference and version at the top, the verse (3 lines; tap to read it all), and buttons to **Learn it**, open the **chapter**, **share**, or **remove** (tap the bin twice).
- **Newest** or **Bible order** (grouped by book). With more than 5 saved verses, a search box finds verses by reference or words.
- Verse text loads only as cards scroll into view, so a long list stays quick. Bible text is never stored; only references are saved.
- Learn no longer lists saved verses. It shows one card that opens Saved, where the brain button adds a verse to Learn.

## Night mode
- **Your progress → Appearance:** Auto (follows the phone's dark mode, the default), Light, or Night.
- It switches before the first paint, so there's no white flash, and the phone's top bar colour changes with it.
- The feed keeps each card's colour but deepens it; sheets, Learn, Pray, Plans, lessons and the chapter reader all go dark.
- The choice is kept in `selah.theme` and included in backups.

## Share a verse as an image
- **Share** on a feed card or a saved verse opens a preview: **Post** (1080×1350, for Instagram or WhatsApp) or **Story** (1080×1920), with 6 colours (a feed card starts in its own colour).
- **Share image** opens the phone's share sheet with the picture (on iPhone, "Save Image" is there too). Where image sharing isn't supported, the picture downloads instead. **Share as text** works as before.
- The picture is drawn in the app: the verse text from the Bible data, the reference and version, and Pax with "Selah · Scroll the Word". Long verses shrink to fit.

## Chapter quiz
- After you finish a chapter (from the feed or a plan), Selah offers a 5-question quiz on it. You can skip it.
- Questions are built from the chapter's own text in the version you read (YouVersion or the built-in KJV), never written by hand: **Missing word** (one word blanked out), **Finish the verse** (pick the right ending from other verses' endings), and **Which came first?** (two verses from the chapter).
- **XP:** +2 for each right answer and +5 for a perfect score, once per chapter per day. Retakes are just for fun.
- Very short chapters (fewer than 4 verses of 6+ words) don't get a quiz.
- New badges: **Quiz Whiz** (finish a quiz) and **Scholar** (10 perfect scores), so there are now 26 badges.

## Listen mode
- Every chapter has a **Listen** bar at the top. Your phone's own voice reads the chapter aloud, verse by verse, in the version you're reading. It works offline with the built-in KJV and costs nothing.
- It starts from the verse you opened the chapter from (or verse 1), highlights the verse being read and scrolls along. Use **Pause/Resume**, **previous/next verse**, and **speed** (0.8×, 1×, 1.2×, 1.5×, remembered in `selah.speed`).
- Reading stops when you close the chapter or open another sheet. On iPhone, speech may stop when the screen locks.

## Topic feeds
- The **Topics ▾** chip (at the end of the feed chips) opens 10 themes: Peace, Courage, Hope, Strength, God's love, Forgiveness, Comfort, Guidance, Provision and Joy.
- Picking one fills the feed with verses on that theme, in the topic's colour, with its name on each card. Verses don't repeat until the whole list has been shown. Tap **"Peace ✕"** to go back to All.
- Each topic is a list of about 15 well-known references (`TOPICS` in index.html). Only references are stored; the verse text comes from your Bible version, with the built-in KJV as a fallback. Every reference was checked against the KJV data.
- Topic verses earn XP like any other verse card.

## Daily challenge
- One small task a day for **+15 XP**, the same for everyone on a given day and never the same two days running: read 30 verse cards, finish a chapter, get 5/5 on a chapter quiz, finish a video, share a verse, save 2 verses, finish a Learn lesson, pray one prayer, listen to 10 verses, or read 5 verses from a topic.
- It shows as a card after the Verse of the Day (with a button that takes you to the task), in the **Daily goal** sheet (tap the goal ring) and on **Your progress**. Finishing it pops up "Challenge complete!" with confetti.
- New badge: **Challenger** (complete 7 daily challenges).

## People of the Bible (Learn → Courses)
- 10 lessons, 84 people: Beginnings, The Patriarchs, Moses and the Judges, The Kingdom, The Prophets, The Minor Prophets (all 12), Exile and Return, Around Jesus, The Twelve Disciples, and The Early Church; then a final test (8 of 10 to pass).
- Each lesson starts with a study list (name, who they were, one fact, and the chapter to read; tap a name to open it on bible.com/YouVersion). Then come "Who is this?" and "Who was …?" questions, and in the disciples and minor prophets lessons "Tap all 12" from a mixed list.
- The facts are short summaries in plain words, not Bible quotes. The Bible text itself is always read in your Bible version.
- XP: +5 per lesson and +15 for the final test, once a day. Progress is kept in `selah.people` (included in backups). New badge: **Cloud of Witnesses** (pass the final test).

## Videos
- The **full** video is always chosen over YouVersion's short preview clip (within each: mp4/webm first, then HLS). Earlier versions could pick the preview on iPhone, which ended after a few seconds and wrongly gave "Video finished +10 XP".
- **XP counts time really watched**: +2 after 20 seconds of normal playback (or 60% of a very short video), and +10 when at least 80% was watched and the video was the full length. Skipping ahead doesn't count. Each once per video per day.
- If only a preview exists, the card says **Video · Preview**, gives no XP, and points to YouVersion for the whole video.
- The "Video · 5:38" label sits under the video, so it doesn't cover the poster's title.

## Fun: Noah's Ark, treasure chests, Dress up Pax and Selah Wrapped
- **Noah's Ark** (Your progress → Noah's Ark): every day the reader reaches the daily goal, a pair of animals walks aboard: 40 pairs for the 40 days of rain (Genesis 7:12), in a fixed order (`ARK` in index.html). A missed day never takes animals away. Readers who already had goal days start with that many pairs. Pair 40 (the doves) fills the ark.
- **Treasure chest**: after the arrival screen, a chest opens with a random prize: XP (10–50), a Shield of Faith (if there is room), a chest-only Pax outfit, or one of 8 rare animals (`RARE`). The first chest always holds the party hat. An unopened chest waits on the Noah's Ark screen. The reward screens wait until nothing else is on screen (celebrations, the devil, lessons, open panels), and badge pop-ups wait for them.
- **Dress up Pax** (Your progress): 8 outfits drawn over Pax wherever he appears, including share images. There are four ways to get them: bought with XP (sunglasses 150, staff 200, crown 300), found in chests (party hat, flower crown), earned (graduation cap for passing a Learn course test, Armour of God for a 30-day streak), or seasonal (Christmas hat, free every December). Buying needs a second tap to confirm.
- **Animal pictures**: every animal has a male and female picture, `animals/<id>-m.webp` and `animals/<id>-f.webp` (cut from the GPT sticker sheet, up to 256 px, about 820 KB for all 96). A pair shares one canvas size, so the female keeps her size next to the male. The arrival screen walks both up the ramp, and ark tiles show the pair. An id taken out of `ANIMAL_ART` falls back to its emoji.
- **Updates never get stuck on a missing picture**: `sw.js` saves the app's core files first (all must exist), then the Pax and animal pictures one by one, skipping any that aren't uploaded.
- **Selah Wrapped** (Your progress, 1 December to 15 January): four swipeable story cards covering:
  - verses read, with the biggest book of the Bible they've read more verses than
  - chapters, goal days and other non-zero achievements
  - the longest streak, how often the Shield of Faith stopped the devil, the first verse they saved (loaded in their Bible version), and prayers answered and ark pairs
  - a share card, which saves or shares as a 1080×1350 PNG
  A one-time toast announces it in December to readers with 3 or more goal days. The numbers are lifetime totals, which is the same as this year for a 2026 app.
- **Pax** is a picture (`pax/pax.webp`, armoured: `pax/pax-armour.webp`, 512 px, from the GPT drawings), shown through a small SVG (`DOVE_BASE`, `PAX_ARMOR`) so outfits can be drawn on top in a 140×140 box. Wearing the Armour of God swaps to the armoured picture. Share images draw Pax with his outfit (`paxImage`). The app icons in `icons/` use the same Pax.
- **Artwork** in `art/` (from the GPT drawings, WebP): `devil.webp` (steals your streak), `devil-bonked.webp` (hits your Shield of Faith), `devil-runs.webp` (runs off when you win your streak back, next to Pax), `shield.webp` (everywhere the Shield of Faith appears), and `chest-closed.webp`/`chest-open.webp`. They're shown through small SVG frames (`DEVIL_SVG`, `DEVIL_BONKED`, `DEVIL_RUNS`, `SHIELD_SVG`, `CHEST_SVG`). `ark.webp` is the side-view ark (cropped to 1536 x 840 from the drawing): the arrival screen walks the pair up the middle of its ramp, which runs from (118, 900) to (586, 560) in the original picture, and the Noah's Ark screen puts the latest three pairs in its round windows.
- New badges: **All Aboard**, **Ark Complete**, **Rare Find**. New saved data: `selah.ark` and `selah.pax`, both included in backups and sync.

## Fast start and updates
- Selah opens straight from the copy saved on the phone (splash in about 0.1 s, even offline). The page and small settings files (index.html, config.js, votd.js, prayers.js, activity.js, manifest) are refreshed in the background on each open, so the next open is up to date. The Bible and fonts change only with a new `sw.js` version.
- **Publishing an update:** upload the files and change `CACHE` in `sw.js` (for example `selah-v62` → `selah-v63`). Phones notice the new `sw.js` when Selah opens, download the new version, and reload into it ("Selah updated").
- **Which version is a phone running?** The version appears at the bottom of Your progress, under the privacy link (for example "Selah v62").
- The Nunito font is in `fonts/` (latin, weights 600–900, from @fontsource/nunito, SIL Open Font License), so nothing loads from Google any more.

## Friends activity and friends alerts (needs sign-in)
- **Friends activity** (Your progress, plus a red dot on the XP number) lists:
  - when a friend shares a prayer request
  - who prayed for your requests
  - answered prayers
  - new friends
  - streak milestones (7, 30, 100, 365)
  - your place in last week's league
  Tapping an item opens Pray with friends or the league.
- **The server keeps no event list.** `activity.js`, shared by the app and `sw.js`, compares what `GET /prayers` returns now with what the phone saw last time. The inbox and that snapshot live in the `selah-state` cache on the phone. This adds no storage writes on Cloudflare (`GET /prayers` now also returns `byc`, the friend codes of who prayed).
- **Friends alerts** (Plans → Daily reminders → Friends, off by default): a friend shares a request, someone prays for your request, a friend's prayer is answered.
  - `/push/subscribe` takes `act` and `session`, and keeps one small `ap:<userId>` record of which phones want which alerts. It's written only when the settings change.
  - On `/prayers/add`, `/prayers/pray` and `/prayers/answer`, the Worker sends a content-free push to those phones (at most 40 per event). The phone wakes, runs the same comparison, and shows "Anna prayed for you" or "2 new from your friends".
  - A push close to the reader's reminder time still shows the daily notification too.
  - Signing out on a phone, switching the alerts off, or deleting synced data removes the link. Dead phones (410) are removed automatically.
- **Deploy:** upload `activity.js` with the other files and deploy the new `worker.js`. No new secrets or settings.

## Send feedback (Your progress)
- A **Send feedback** row on Your progress. The reader picks Something's wrong, An idea, Confusing or I love it, writes a message, and taps **Send on WhatsApp** or **Send by email**. The app opens with the message filled in; on WhatsApp they can attach a screenshot before sending.
- With **Add my phone details** ticked, the message ends with the app version, phone model and system version, browser, screen size and dark mode, Bible version, and whether the reader is signed in and online. Readers can see the exact text and untick it.
- **Setup:** in `config.js`, fill in `feedbackWhatsApp` (international number, digits only, e.g. `27821234567`) and/or `feedbackEmail`. If `feedbackEmail` is empty, `privacyEmail` is used. With neither filled in, the row stays hidden.
- Nothing goes through the Worker. privacy.html has a section on it.

## Feasts of the Lord (Learn → Courses)
- An introduction (Leviticus 23, days starting at sundown, and the freedom in Colossians 2:16–17), the weekly Sabbath, the seven feasts (Passover, Unleavened Bread, Firstfruits, Weeks/Pentecost, Trumpets, Day of Atonement, Tabernacles), plus Purim and the Feast of Dedication (Hanukkah).
- Each card shows the Hebrew name, the Bible date and this year's dates, followed by "In the Old Testament", "Fulfilled in Jesus" and "Celebrate it today" sections. Verse chips load the verse in the reader's Bible version, with a button to read the chapter. Firstfruits also shows the Easter date, and Pentecost shows Pentecost Sunday. The Day of Atonement links to Fasting.
- **Dates are never typed in.** They're worked out on the phone from the Hebrew calendar built into the browser (`Intl`, `en-u-ca-hebrew`), so they stay right every year. Firstfruits is the Sunday during Unleavened Bread; Easter uses the standard Western formula. If a phone can't do Hebrew dates, the screen shows only the Bible dates.
- The Learn row and Pax show the feast that's on now or coming next, for example "Hanukkah is on now, day 7 of 8" or "Next: Passover, in 131 days".
- Content lives in `SELAH_FEASTS` in `prayers.js`. The explanations are plain-word summaries; all 40 verse references were checked against the KJV. No new saved data and no XP.

## Sign in with YouVersion (optional) and sync
Readers can sign in with their YouVersion account to keep their progress safe and the same on all their devices. It's optional: the app opens straight into the feed, and the button sits on **Your progress**.

**How it works**
- **Sign in with YouVersion** opens YouVersion's own sign-in page. Afterwards YouVersion sends the reader back to `auth.html`, and the Worker swaps the sign-in code for a Selah session. The app never sees YouVersion tokens or passwords. The Worker keeps only the YouVersion user ID, first name and profile picture link (scope `openid profile`, no email).
- **iPhone home-screen app:** iOS opens the sign-in page in a separate browser. When it's done, that page says "Go back to Selah", and the app picks up the sign-in by itself.
- **First sign-in:** if the account is empty, this phone's progress is uploaded. If this phone is empty, the account's progress comes down. If both have progress, the reader chooses which to keep.
- **Sync:** changes upload at most every 10 minutes, plus once when the app is closed. When the app opens, it downloads newer progress from another device. If both changed, the one with more XP wins.
- **Account controls** (Your progress): Sync, Sign out (progress stays on the phone), Download my data (JSON), and Delete my synced data (removes it from the server and signs out every device).
- **Kept on the server:** synced progress for 2 years after the last sync; sessions for 400 days.

**Setting it up (about 5 minutes)**
1. **GitHub:** upload `index.html`, `sw.js`, `auth.html`, `privacy.html` and `config.js`.
2. **Cloudflare:** Workers & Pages → `selah-api` → **Edit code** → paste the new `worker.js` → **Deploy**. No new settings are needed: it uses the `YVP_APP_KEY` secret, `ALLOWED_ORIGINS` and the `SUBS` KV binding you already have.
3. **YouVersion Platform dashboard:** sign in where you got your App Key, open your app, and find the sign-in settings (called **Redirect URI** or **Callback URL**). Add this address **exactly**, then save:
   `https://botdev88.github.io/selah/auth.html`
4. **config.js:** put a contact email in `privacyEmail` (shown on the privacy policy).
5. **Test:** open Selah → tap your XP → **Sign in with YouVersion**.

**Running your own copy?** Your redirect address is `https://YOUR-GITHUB-NAME.github.io/YOUR-REPO/auth.html`, and your site (`https://YOUR-GITHUB-NAME.github.io`) must be in the Worker's `ALLOWED_ORIGINS`. The app works out the address by itself, so only the YouVersion dashboard needs it.

**Worker routes:** `POST /auth/start`, `GET /auth/where`, `POST /auth/finish`, `POST /auth/poll`, `POST /auth/signout`, `GET|PUT /sync`, `DELETE /account`. KV keys: `a:` (sign-in in progress, 15 min), `d:` (finished sign-in for the iPhone hand-off, 10 min), `s:` (sessions), `us:` (a user's sessions), `u:` (synced progress).

**Limits:** Cloudflare's free plan allows 1,000 KV writes a day. Each active reader uses about 3–6 a day, so the free plan suits roughly 150–300 daily readers. Beyond that, Workers Paid ($5/month) raises the limit to millions.

## Privacy policy
`privacy.html` is written for readers worldwide (GDPR and UK GDPR, POPIA, US state laws including California, LGPD, PIPEDA and others). It explains what stays on the device, what is sent and why, how long it's kept, and how to download or delete it. It reads `owner`, `ownerCountry` and `privacyEmail` from `config.js`, and it's linked from the sign-in card and the bottom of Your progress. Update its date if you change what the app collects.

## Highlights and notes
- In any chapter, **tap a verse** to get the highlight bar: 4 colours (yellow, green, blue, pink), ✕ to remove, and **+ Note**. A small note icon marks verses with a note; tap it to read or edit.
- Highlights are saved by reference, so they show in every Bible version (`selah.hl`, included in backups and sync).
- **Saved** now has two views: **Verses** and **Highlights & notes** (newest first, with the verse text, your note, open chapter and remove).

## Streak calendar
- **Your progress** shows a month calendar: orange = goal reached (joined up for streaks), blue = saved by a Shield of Faith, pale = read a little, outlined = today. Use ‹ › to look at earlier months.

## Verse of the Day notification
- The daily notification already shows the full verse in your chosen version (fetched through the Worker when it arrives), with the built-in KJV when offline.

## Friends league (needs sign-in)
- **Your progress → Friends league** shows a weekly XP table of you and your friends. It resets every Monday, with gold, silver and bronze for the top three.
- Everyone gets a 6-letter **friend code**. **Invite a friend** shares a message with the code and a link (`…/#friend=CODE`) that opens the league and adds you. You can also type a code under **Add a friend**. Friends are mutual; **Edit friends** removes one (up to 50 friends).
- Friends see only first name, picture, streak and this week's XP. Weekly XP is sent with sync. New badge: **Fellowship** (add a friend).
- Worker routes: `GET /friends`, `POST /friends/add`, `POST /friends/remove`. KV keys: `p:` (league profile) and `fc:` (friend code → user). **Delete my synced data** also removes the league profile and takes you out of your friends' lists.
- Storage writes: a reader who uses the league adds about one write per sync. On Cloudflare's free plan (1,000 writes a day), plan on roughly 100–200 active daily readers before moving to Workers Paid.

## Pray tab additions
- **House cleansing prayer** (Protection): an English translation of an Afrikaans prayer, with its verses (Luke 10:19, Ephesians 6:12, Revelation 12:11, Psalm 91:11, Psalm 34:7, Isaiah 54:17). [names] marks where to speak names.
- **Names of God:** 22 names with the Hebrew, the meaning, when to call on that name, and the verse it comes from (from the Bible data), plus **Read the chapter**. Edit them in `prayers.js` (`SELAH_NAMES`).
- **The prayer of Jabez** (Prayers from Scripture): 1 Chronicles 4:9–10 from the Bible data, plus a written guide (Who was Jabez, What he asked for, Why pray it today, How to pray it). **Praying like Jabez today** is a personal written prayer based on it.
- **Glory to God:** your own "Glory to God for…" list (`selah.praise`, in backups and sync), where answered prayers show up automatically, with share buttons, a **prayer of praise**, and **Praise from Scripture** verses (`SELAH_PRAISE`).
- Written prayers, guides and name meanings are labelled as not Scripture; every verse comes from the Bible data.
- **Blessings** (Pray tab): 11 blessings from Scripture, all shown from the Bible data: the Aaronic blessing (Numbers 6:24–26, with a guide on what it means, why to speak it and how to use it), Jude 1:24–25, 2 Corinthians 13:14, Romans 15:13, Hebrews 13:20–21, 1 Thessalonians 5:23–24, Psalm 20:1–5, Ephesians 3:16–19, Psalm 121:7–8, 2 Thessalonians 3:16 and 3 John 1:2. Scripture prayers can now be a single verse too (e.g. `2CO.13.14`).

## Spiritual warfare (Pray tab → "Spiritual warfare")
- A second tab inside Pray with 15 items in 7 sections, plus **Sword of the Spirit**: 35 verses to speak out loud, grouped as Victory, Authority, Protection, Against fear, Against lies and accusation, Healing, and Freedom.
- **Know your authority:** teaching guide (the battle is real, Jesus has already won, where your authority comes from, keep the doors closed).
- **The armour of God:** Ephesians 6:10–18 from the Bible data, with each piece explained, plus a daily "Putting on the armour" prayer.
- **Resist the devil:** a prayer for when an attack hits, and How Jesus fought temptation (Matthew 4:1–11 with lessons).
- **Power of the Holy Spirit:** teaching on praying for power, and a prayer to be filled.
- **Deliverance:** a guide (prepare, love and safety first, 8 steps of freedom, after deliverance), a prayer for my own freedom, and a prayer for praying freedom over someone.
- **Healing:** how to pray for the sick (simple steps, wisdom and care), praying healing over someone, and a prayer for when I need healing.
- **Protect your home:** links to the House cleansing prayer and Prayer for protection.
- **Safety:** the guides say to pray only with permission (a parent present for children); never to shout at, hold down, hurt or shame anyone; to keep seeing doctors and taking medicine; that not every struggle is a demon; and to get emergency help first when someone is in danger.
- Teaching guides (`teach:true` in `prayers.js`) have a **Done** button and don't count as a prayer day. Edit the content in `prayers.js` (`SELAH_WAR_CATS`, `SELAH_SWORD`).
- **Before every battle** (first section of Spiritual warfare): "Covered by the blood, dressed in armour", a prayer to confess and forgive, plead the blood of Jesus over yourself, your family, home and everyone praying, put on the whole armour of God, and be filled with the Spirit. It has a guide (Why the blood of Jesus? Why the armour?) and its verses (Ephesians 1:7, 1 John 1:7, Hebrews 10:19, Exodus 12:13, Revelation 12:11, Ephesians 6:11, 6:13).
- Battle prayers (Resist the devil, Deliverance, Healing, house cleansing and protection) start with a **Before you engage** reminder and a **Pray it first** button.
- **Armoured Pax** (`PAX_ARMOR`: helmet with crest, breastplate, belt of truth, shield of faith, sword and boots) appears in the Spiritual warfare tab and the reminder.

## Fasting (Pray tab → Pray more → Fasting; also in Spiritual warfare)
- Five kinds of fast (Daniel/partial, one meal, sunrise to sunset, normal, media or habit), each with its verse. A guide covers why to fast, how to fast and staying safe. The safety part says who should not fast from food and to talk to a doctor, and says not to fast to lose weight.
- **Tracker:** choose a kind, a length (next meal, until sunset, 24 hours, 3 days, 7 days, no set end) and an optional private purpose, then **Begin with prayer**. A "Fasting now" card shows time and progress, with a prayer for hard moments. **End fast** saves it to your history and opens the prayer for breaking the fast.
- Fasting earns **no XP** on purpose. Stored in `selah.fast` (in backups and sync).

## Pray with friends (needs sign-in)
- Share up to 10 open requests with friends in the Friends league. Friends tap **I prayed**; you see who prayed ("Anna and 2 more prayed"), and can mark a request **Answered** (it's added to Glory to God) or remove it.
- Praying for a friend counts as a prayer day. Worker routes: `GET /prayers`, `POST /prayers/add|pray|answer|remove`; KV key `pr:`. Deleted with Delete my synced data.

## Prayer timer (Pray tab → Pray more)
- 3, 5, 10, 15 or 30 minutes, guided by **ACTS** (Adoration, Confession, Thanksgiving, Supplication), each step with a verse from the Bible data and a gentle chime between steps. There's an optional soft rain sound made on the phone (Web Audio, nothing downloaded), and the screen stays awake while it runs.
- Finishing counts as a prayer day and gives +5 XP once a day.

## App review (11 Dec 2026)
- Every screen was checked in light and night mode on 390px and 320px phones: no content runs off the screen and there are no errors.
- Fixed: reminder rows on small phones, the Shield of Faith card on small phones, verse cards on 320px phones, bigger tap areas (version pill, YouVersion link, switches, privacy link), and vibration only after the first tap. Your progress was regrouped: challenge, calendar, shield, badges, Friends and sync, appearance, backup.
