// Selah settings.
// apiBase: the address of your Cloudflare Worker (see README), e.g. "https://selah-bible.yourname.workers.dev".
//          Leave it empty to run on the built-in King James Version only.
// defaultBibleId: the YouVersion Bible id used when someone opens the app for the first time.
//          316 = TS2009 (The Scriptures 2009). If your App Key is not licensed for it, Selah falls back to KJV.
// apkUrl: optional link to an Android .apk made with PWABuilder (see README). Leave empty to hide the button.
window.SELAH_CONFIG = {
  apiBase: "https://selah-api.bothamediagroup.workers.dev",
  defaultBibleId: 316,
  apkUrl: ""
};
