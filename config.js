// Selah settings.
// apiBase: the address of your Cloudflare Worker (see README), e.g. "https://selah-bible.yourname.workers.dev".
//          Leave it empty to run on the built-in King James Version only.
// defaultBibleId: the YouVersion Bible id used when someone opens the app for the first time.
//          316 = TS2009 (The Scriptures 2009). If your App Key is not licensed for it, Selah falls back to KJV.
// apkUrl: optional link to an Android .apk made with PWABuilder (see README). Leave empty to hide the button.
self.SELAH_CONFIG = {
  apiBase: "https://selah-api.bothamediagroup.workers.dev",
  defaultBibleId: 316,
  apkUrl: "",
  // Versions to use when the reader has not picked one: the first one your App Key can use wins.
  preferredVersions: ["TS2009", "WMB"],
  // Public key for daily notifications (safe to share). Its private partner lives only in Cloudflare.
  // Shown on the privacy policy page (privacy.html). Fill these in before you share the app.
  owner: "Botha Media Group",
  ownerCountry: "South Africa",
  privacyEmail: "bothamediagroup@gmail.com",
  // Send feedback (on Your progress). Fill in one or both; the button stays hidden until you do.
  // feedbackWhatsApp: your number in international format, digits only, e.g. "27821234567" (27 = South Africa, no leading 0).
  // feedbackEmail: where feedback emails go. Leave empty to use privacyEmail.
  feedbackWhatsApp: "27715638503",
  feedbackEmail: "bothamediagroup@gmail.com",
  vapidPublic: "BGKVGszi-QMqyrWP1yKOZ5bqI4axWW3C3AhwXoSYnUH2B5GQ98QkEw0azJNaH0alwXBWygvpM9vW7pgNX4dWL0k"
};
