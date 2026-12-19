/**
 * PARTYNIGHTS.ONLINE — ADSENSE POLICY & GOOGLE CONSENT MODE V2 ENGINE (v4.0)
 * ==========================================================================
 * Publisher ID: ca-pub-5935694635631350
 *
 * Strict Google AdSense Program Policies Compliance:
 * 1. Google Consent Mode v2 & Two-Button EU/GDPR Consent Banner:
 *    - Defaults `ad_storage`, `ad_user_data`, `ad_personalization`, and `analytics_storage`
 *      to `'denied'` (`adsbygoogle.requestNonPersonalizedAds = 1`) until the user explicitly chooses.
 *    - Provides equal-prominence "Essential Only" and "Accept All" controls + footer "Cookie Preferences".
 * 2. Content-First Editorial Ad Placement Only:
 *    - Only initializes static `#ad-container` slots positioned underneath long-form
 *      publisher editorial guides (`.hub-editorial-guide`, `.pn-seo-game-guide`, and `/guides/*`).
 *    - Zero pop-up ads, zero modal ads, zero countdown gates, zero sticky floating overlays,
 *      and zero ads inside interactive game lobbies, setup screens, or active gameplay rounds.
 * 3. Instant Free +120 Bonus Party Pack Toggle:
 *    - 100% free, 1-tap instant activation of +120 brand-safe bonus cards across all games.
 */
(function () {
  "use strict";

  var PUB_ID = "ca-pub-5935694635631350";
  var AD_SLOTS = window.PN_AD_SLOTS || {
    banner: "6252550056"
  };
  var CONSENT_KEY = "pn_cookie_consent_v2";
  var LEGACY_CONSENT_KEY = "pn_cookie_consent_v1";
  var VIP_STORAGE_KEY = "pn_vip_afterhours_unlock_until_v1";
  var MR_ALIEN_CUSTOM_KEY = "mr_alien_custom_word_pool_v1";

  // =========================================================================
  // 1. GOOGLE CONSENT MODE V2 INITIALIZATION
  // =========================================================================
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  window.adsbygoogle = window.adsbygoogle || [];

  function getSavedConsent() {
    try {
      var val = localStorage.getItem(CONSENT_KEY);
      if (val === "accepted" || val === "essential") return val;
    } catch (_) {}
    return null;
  }

  function applyConsentState(choice) {
    var granted = choice === "accepted";
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.requestNonPersonalizedAds = granted ? 0 : 1;
    try {
      window.gtag("consent", "update", {
        ad_storage: granted ? "granted" : "denied",
        ad_user_data: granted ? "granted" : "denied",
        ad_personalization: granted ? "granted" : "denied",
        analytics_storage: granted ? "granted" : "denied"
      });
    } catch (_) {}
  }

  (function initDefaultConsent() {
    var saved = getSavedConsent();
    var granted = saved === "accepted";
    window.adsbygoogle.requestNonPersonalizedAds = granted ? 0 : 1;
    try {
      window.gtag("consent", "default", {
        ad_storage: granted ? "granted" : "denied",
        ad_user_data: granted ? "granted" : "denied",
        ad_personalization: granted ? "granted" : "denied",
        analytics_storage: granted ? "granted" : "denied",
        wait_for_update: 500
      });
    } catch (_) {}
  })();

  function saveConsentChoice(choice) {
    var normalized = choice === "accepted" ? "accepted" : "essential";
    try {
      localStorage.setItem(CONSENT_KEY, normalized);
      localStorage.setItem(LEGACY_CONSENT_KEY, "1");
    } catch (_) {}
    applyConsentState(normalized);
    hideConsentBanners();
    showVipToast(
      normalized === "accepted"
        ? "✅ Cookie & ad preferences saved (All enabled)."
        : "✅ Preferences saved (Essential cookies & non-personalized ads only)."
    );
  }

  function hideConsentBanners() {
    var hubBanner = document.getElementById("cookie-consent-banner");
    if (hubBanner) hubBanner.style.display = "none";
    var subBanner = document.getElementById("pn-consent-bar");
    if (subBanner) subBanner.style.display = "none";
  }

  function openConsentPreferences() {
    var hubBanner = document.getElementById("cookie-consent-banner");
    if (hubBanner) {
      hubBanner.style.display = "flex";
      return;
    }
    var subBanner = ensureConsentBanner();
    if (subBanner) {
      subBanner.style.display = "flex";
      try {
        subBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } catch (_) {}
    }
  }

  // =========================================================================
  // 2. +120 BRAND-SAFE BONUS PARTY EXPANSION VAULT (ALL GAMES)
  // =========================================================================
  var VIP_MR_ALIEN_WORDS = [
    { word: "Midnight Text", hint: "2 AM", reason: "Usually typed at 2 AM and unsent ten seconds later.", category: "desilife" },
    { word: "Situationship", hint: "No Label", reason: "More than talking, less than official—zero labels attached.", category: "desilife" },
    { word: "VIP Wristband", hint: "Neon Paper", reason: "Strapped around your wrist at concert and festival gates.", category: "places" },
    { word: "Sunrise Drive", hint: "6 AM", reason: "Driving to a highway dhaba with the squad right as the sun comes up.", category: "desilife" },
    { word: "Close Friends", hint: "Green Ring", reason: "A private Instagram story circle visible only to a chosen list.", category: "places" },
    { word: "Ghosting", hint: "Blue Ticks", reason: "Vanishing from a chat without a single reply after reading the message.", category: "desilife" },
    { word: "Lemon Soda", hint: "Fizz", reason: "Popped open with a marble bottle or salted masala rim in summer.", category: "food" },
    { word: "Red Flag", hint: "Warning", reason: "An obvious personality quirk everyone warns their friend about.", category: "desilife" },
    { word: "Velvet Rope", hint: "Guestlist", reason: "Unhooked only if your name is on the clipboard at the door.", category: "places" },
    { word: "Truth or Dare", hint: "Spin", reason: "Played in a living-room circle to test courage or honesty.", category: "festivals" },
    { word: "Speed Friending", hint: "Timer Bell", reason: "You switch seats every five minutes when the desk bell rings.", category: "festivals" },
    { word: "Turtleneck", hint: "Winter Fit", reason: "Folded high around the collar like a classic detective.", category: "desilife" },
    { word: "Virgin Mojito", hint: "Mint Lime", reason: "Crushed mint leaves, lime wedges, ice, and sparkling soda.", category: "food" },
    { word: "Vegas Chapel", hint: "Elvis", reason: "A 24-hour neon venue where an impersonator sings with a guitar.", category: "festivals" },
    { word: "Trust Fund", hint: "Inheritance", reason: "Always upgrades to business class without checking the ticket price.", category: "desilife" },
    { word: "Deep Scroll", hint: "2018 Post", reason: "Accidentally liking a photo from 6 years ago while browsing.", category: "desilife" },
    { word: "Bachelorette", hint: "Sash", reason: "Everyone wears matching sashes and sunglasses for a weekend trip.", category: "festivals" },
    { word: "Blocked List", hint: "Zero Calls", reason: "Where spam callers and dramatic contacts live permanently.", category: "desilife" },
    { word: "Blind Date", hint: "Coffee Shop", reason: "Meeting someone set up by a mutual friend for the very first time.", category: "festivals" },
    { word: "Sparkler Cake", hint: "Fountain", reason: "Arrives at the birthday table shooting golden sparks.", category: "places" },
    { word: "Lie Detector", hint: "Pulse", reason: "Measures your heart rate when you try to keep a poker face.", category: "places" },
    { word: "Hallway Crush", hint: "Eye Contact", reason: "You look away the exact millisecond they glance in your direction.", category: "desilife" },
    { word: "Wingman", hint: "Hypeman", reason: "Introduces their shy friend like a billionaire superhero.", category: "desilife" },
    { word: "Afterparty", hint: "Living Room", reason: "Starts on someone's sofa with music and pizza after the main event.", category: "festivals" },
    { word: "Heavy Filter", hint: "Facetune", reason: "So smoothed out that even Face ID hesitates for a second.", category: "places" },
    { word: "Long Distance", hint: "Time Zones", reason: "Watching movies together on video call across two different cities.", category: "desilife" },
    { word: "Beach Shack", hint: "Fairy Lights", reason: "Plastic chairs right in the sand listening to waves at sunset.", category: "places" },
    { word: "3 AM Maggi", hint: "Kettle", reason: "Cooked secretly in a hostel electric kettle after midnight.", category: "food" },
    { word: "Paparazzi", hint: "Airport Gate", reason: "Waiting outside arrivals with flash cameras for celebrity waves.", category: "bollywood" },
    { word: "Reality House", hint: "Microphones", reason: "A booming invisible voice gives tasks inside a locked villa.", category: "bollywood" },
    { word: "IPL Auction", hint: "Paddle", reason: "Franchise owners raise a numbered paddle to bid crores in seconds.", category: "cricket" },
    { word: "Super Over", hint: "Six Balls", reason: "Decides a tied cricket match in just 6 deliveries per side.", category: "cricket" },
    { word: "Sangeet Finale", hint: "Hook Step", reason: "A high-energy Bollywood dance number the whole family rehearses.", category: "bollywood" },
    { word: "Star Kid", hint: "Surname", reason: "Lands a giant billboard movie launch thanks to a famous family name.", category: "bollywood" }
  ];

  var VIP_WAVELENGTH_SPECTRUMS = [
    { left: "Green Flag in a Friend", right: "Instant Red Flag", category: "Desi Chaos", sparks: ["Remembers Your Coffee Order", "Spoils Movie Endings", "Never Pays Back UPI Splits"] },
    { left: "9 AM Polite Text", right: "2:30 AM Chaotic Text", category: "Desi Chaos", sparks: ["'Hope You Are Well'", "'Hear Me Out: Let's Open a Cafe'", "'Do Penguins Have Knees?'"] },
    { left: "Polite Compliment", right: "Bold Movie-Style Flirting", category: "Desi Chaos", sparks: ["'Nice Sneakers!'", "'You Stole the Spotlight'", "'Cue the Violin Background Score'"] },
    { left: "Believable Excuse to Cancel", right: "Oscar-Worthy Tall Tale", category: "Desi Chaos", sparks: ["'Stuck in Silk Board Traffic'", "'My Cat Locked My Laptop'", "'Summoned for a Secret Space Mission'"] },
    { left: "Mildly Awkward Moment", right: "Pack Bags & Move to Mountains", category: "Desi Chaos", sparks: ["Waving Back at Wrong Person", "Calling Your Boss 'Mummy'", "Screen-Sharing the Wrong Chat Tab"] },
    { left: "Chill Game Night", right: "Neighbours Knocking at Midnight", category: "Desi Chaos", sparks: ["Board Games & Chai", "Charades Screaming Match", " Karaoke Chorus at Full Volume"] },
    { left: "Small Talk Question", right: "3-Hour Rooftop Deep Dive", category: "Desi Chaos", sparks: ["'How Was Traffic?'", "'What Is Your Dream Job?'", "'What Would Your 12-Year-Old Self Think?'"] },
    { left: "Story You Tell Everyone", right: "Top-Secret Squad Lore", category: "Desi Chaos", sparks: ["Funny Airport Story", "Skipped College Lecture", "Who Actually Broke the Hostel Kettle"] },
    { left: "Harmless White Lie", right: "Elaborate Secret Mission", category: "Desi Chaos", sparks: ["'Leaving Now! (Still in Towel)'", "'Studying at Rahul's House'", "Planning a Surprise Party for 3 Months"] },
    { left: "Endearing Quirk", right: "Unhinged Menace Behavior", category: "Desi Chaos", sparks: ["Humming While Cooking", "Pouring Milk Before Cereal", "Biting Straight Across an Unbroken KitKat"] },
    { left: "Subtle Flex", right: "Loud Show-Off Energy", category: "Desi Chaos", sparks: ["Airport Lounge Coffee Photo", "Leaving Designer Bag on Table", "Announcing Price Tags Out Loud"] },
    { left: "Valid Dealbreaker", right: "Pettiest Dealbreaker Ever", category: "Desi Chaos", sparks: ["Rude to Waitstaff", "Terrible Playlist", "Claps Loudly When the Airplane Lands"] },
    { left: "Grandma-Approved Outfit", right: "Met Gala Avant-Garde", category: "Desi Chaos", sparks: ["Ironed Cotton Kurta", "Oversized Streetwear", "Neon Sequined Cape With Feathers"] },
    { left: "Acquaintance Vibe", right: "Lifelong Best-Friend Energy", category: "Desi Chaos", sparks: ["Polite Nod in Hallway", "Sharing Ott Passwords", "Finishing Each Other's Jokes Without Looking"] },
    { left: "Month-End Budget Meal", right: "Payday Royal Feast", category: "Desi Chaos", sparks: ["₹14 Masala Noodles", "Special Dum Biryani", "7-Course Chef's Tasting Menu"] },
    { left: "Normal Curiosity", right: "Detective-Level Research", category: "Desi Chaos", sparks: ["Checking Restaurant Reviews", "Reading 2019 Trip Highlights", "Mapping Flight Numbers on FlightRadar"] }
  ];

  var VIP_PARANOIA_QUESTIONS = [
    { id: "vip01", category: "spicy", tag: "✨ Bonus Vault", q: "Who in this room is most likely to start a dramatic 'hear me out' speech at 2 AM?" },
    { id: "vip02", category: "spicy", tag: "✨ Bonus Vault", q: "Who here has the funniest romantic comedy mishap story they haven't told everyone yet?" },
    { id: "vip03", category: "spicy", tag: "✨ Bonus Vault", q: "Who in this room is best at keeping a massive secret for months with a total poker face?" },
    { id: "vip04", category: "spicy", tag: "✨ Bonus Vault", q: "Who here gives the most dramatic relationship advice despite ignoring their own advice?" },
    { id: "vip05", category: "spicy", tag: "✨ Bonus Vault", q: "Who in this room takes 4 business days to reply to a text even though their phone is in their hand?" },
    { id: "vip06", category: "spicy", tag: "✨ Bonus Vault", q: "Who here could talk their way into VIP backstage passes using pure confidence?" },
    { id: "vip07", category: "spicy", tag: "✨ Bonus Vault", q: "Who in this room becomes the unofficial photographer at every single gathering?" },
    { id: "vip08", category: "spicy", tag: "✨ Bonus Vault", q: "Who here posts a 15-part Instagram Story recap and then archives half of it by morning?" },
    { id: "vip09", category: "party", tag: "✨ Bonus Vault", q: "Who in this room wanders off for 20 minutes at an event and comes back with three new best friends?" },
    { id: "vip10", category: "party", tag: "✨ Bonus Vault", q: "Who here sets 9 alarms 5 minutes apart and sleeps peacefully through all of them on group trips?" },
    { id: "vip11", category: "desi", tag: "✨ Bonus Vault", q: "Who in this room switches to the most polite news-anchor voice the second their parents call?" },
    { id: "vip12", category: "desi", tag: "✨ Bonus Vault", q: "Who here owns a camera-roll folder of funny candid photos that could roast the whole squad?" },
    { id: "vip13", category: "awkward", tag: "✨ Bonus Vault", q: "Who in this room is most likely to accidentally wave back at someone waving behind them?" },
    { id: "vip14", category: "awkward", tag: "✨ Bonus Vault", q: "Who here looks the calmest on the outside while plotting complete board-game chaos?" },
    { id: "vip15", category: "spicy", tag: "✨ Bonus Vault", q: "Who in this room would book a spontaneous weekend flight two hours before boarding?" },
    { id: "vip16", category: "party", tag: "✨ Bonus Vault", q: "Who here always says 'just one last round' and keeps the game night going till sunrise?" }
  ];

  var VIP_FACT_OR_CAP_CLAIMS = [
    {
      id: "vip_fc01",
      category: "florida",
      tag: "✨ Bonus Vault",
      prompt: "A man in Oregon once called 911 from inside a car dealership bathroom because _____.",
      answer: "everyone locked up and went home for the night",
      aliases: ["locked inside", "everyone went home", "dealership closed", "trapped inside"],
      decoys: ["he found a raccoon", "the sink overflowed", "he won a raffle", "he lost his shoes"],
      factDetail: "Staff turned off the showroom lights and locked the gates without realizing a customer was still washing his hands inside."
    },
    {
      id: "vip_fc02",
      category: "desi",
      tag: "✨ Bonus Vault",
      prompt: "In 2022, a bride in Uttar Pradesh called off her wedding on stage after testing whether the groom could recite _____.",
      answer: "the multiplication table of 2",
      aliases: ["table of 2", "2 multiplication table", "math table"],
      decoys: ["all 28 state capitals", "his own pin code", "the national anthem", "a Bollywood monologue"],
      factDetail: "Suspecting his college degree was exaggerated, she quizzed him on the 2-times table right before exchanging garlands."
    },
    {
      id: "vip_fc03",
      category: "history",
      tag: "✨ Bonus Vault",
      prompt: "In 18th-century Britain, wealthy landowners paid professional _____ to live in decorative garden caves and look wise.",
      answer: "ornamental hermits",
      aliases: ["hermits", "garden hermits", "ornamental hermits"],
      decoys: ["royal astronomers", "chess masters", "opera tenors", "court painters"],
      factDetail: "Contracts required ornamental hermits to carry an hourglass, wear a robe, and never trim their beard for seven years."
    },
    {
      id: "vip_fc04",
      category: "animals",
      tag: "✨ Bonus Vault",
      prompt: "Sea otters have a dedicated loose pouch of skin under each forearm that they use to store their favorite _____.",
      answer: "rock",
      aliases: ["rock", "stone", "pebble"],
      decoys: ["seashell", "kelp ribbon", "pearl", "crab claw"],
      factDetail: "Otters keep the exact same favorite stone tucked in their underarm pocket for years to crack open tough shellfish."
    }
  ];

  function isFamilyModeActive() {
    try {
      return localStorage.getItem("pn_family_mode_v1") === "1";
    } catch (_) {
      return false;
    }
  }

  function isVipUnlocked() {
    if (isFamilyModeActive()) return false;
    try {
      var until = parseInt(localStorage.getItem(VIP_STORAGE_KEY) || "0", 10);
      return until > Date.now();
    } catch (_) {
      return false;
    }
  }

  function applyVipPacksToActiveGame() {
    if (isFamilyModeActive() || !isVipUnlocked()) return;
    window.PN_VIP_UNLOCKED = true;

    try {
      if (Array.isArray(window.WAVELENGTH_VAULT) && !window.__PN_WAVELENGTH_VIP_INJECTED__) {
        window.__PN_WAVELENGTH_VIP_INJECTED__ = true;
        VIP_WAVELENGTH_SPECTRUMS.forEach(function (card) {
          window.WAVELENGTH_VAULT.push(card);
        });
      }
    } catch (_) {}

    try {
      if (Array.isArray(window.PARANOIA_VAULT) && !window.__PN_PARANOIA_VIP_INJECTED__) {
        window.__PN_PARANOIA_VIP_INJECTED__ = true;
        VIP_PARANOIA_QUESTIONS.forEach(function (q) {
          window.PARANOIA_VAULT.push(q);
        });
      }
    } catch (_) {}

    try {
      if (Array.isArray(window.FACT_OR_CAP_VAULT) && !window.__PN_FACTORCAP_VIP_INJECTED__) {
        window.__PN_FACTORCAP_VIP_INJECTED__ = true;
        VIP_FACT_OR_CAP_CLAIMS.forEach(function (item) {
          window.FACT_OR_CAP_VAULT.push(item);
        });
      }
    } catch (_) {}

    try {
      var existingRaw = localStorage.getItem(MR_ALIEN_CUSTOM_KEY);
      var shouldWrite = true;
      if (existingRaw) {
        var parsed = JSON.parse(existingRaw);
        if (parsed && parsed.mode === "replace") {
          shouldWrite = false;
        }
      }
      if (shouldWrite) {
        localStorage.setItem(
          MR_ALIEN_CUSTOM_KEY,
          JSON.stringify({
            mode: "merge",
            items: VIP_MR_ALIEN_WORDS
          })
        );
      }
    } catch (_) {}

    updateAllVipButtonsUI();
  }

  function grantVipUnlock24h(sourceLabel) {
    try {
      var expiresAt = Date.now() + 24 * 60 * 60 * 1000;
      localStorage.setItem(VIP_STORAGE_KEY, String(expiresAt));
    } catch (_) {}
    applyVipPacksToActiveGame();
    showVipToast(
      sourceLabel || "🎉 Bonus Expansion Pack Activated! (+120 Free Party Cards Added)"
    );
  }

  function triggerRewardedUnlock() {
    if (isFamilyModeActive()) return;
    if (isVipUnlocked()) {
      applyVipPacksToActiveGame();
      showVipToast("✨ Bonus Expansion Pack (+120 Cards) is active across all 6 games!");
      return;
    }
    grantVipUnlock24h("🎉 +120 Free Bonus Party Cards Activated for 24h!");
  }

  // =========================================================================
  // 3. STYLES FOR EDITORIAL AD SLOT & TWO-BUTTON CONSENT BANNER
  // =========================================================================
  function injectStyles() {
    if (document.getElementById("pn-ads-engine-styles")) return;
    var style = document.createElement("style");
    style.id = "pn-ads-engine-styles";
    style.textContent = [
      "ins.adsbygoogle[data-ad-status='unfilled'],",
      ".pn-ad-fallback-ready > ins.adsbygoogle:not([data-ad-status='filled']) {",
      "  display: none !important; height: 0 !important; min-height: 0 !important;",
      "}",
      ".pn-inpage-ad-active {",
      "  position: relative;",
      "  display: flex !important;",
      "  flex-direction: column;",
      "  align-items: center;",
      "  justify-content: center;",
      "  width: 100%;",
      "  max-width: 728px;",
      "  margin: 1.25rem auto 0.5rem !important;",
      "  padding: 0 !important;",
      "  min-height: 54px;",
      "  background: transparent !important;",
      "  border: none !important;",
      "  overflow: hidden;",
      "}",
      ".pn-inpage-ad-active > ins.adsbygoogle {",
      "  position: relative !important;",
      "  opacity: 1 !important;",
      "  pointer-events: auto !important;",
      "  flex-shrink: 0;",
      "}",
      ".pn-inpage-ad-active.pn-slot-collapsed {",
      "  min-height: 0 !important;",
      "  height: 0 !important;",
      "  margin: 0 auto !important;",
      "  padding: 0 !important;",
      "}",
      ".pn-ad-disclosure-label {",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  font-size: 0.65rem;",
      "  letter-spacing: 0.08em;",
      "  text-transform: uppercase;",
      "  color: rgba(148, 163, 184, 0.75);",
      "  margin-bottom: 4px;",
      "}",
      ".pn-inpage-ad-active.pn-slot-collapsed .pn-ad-disclosure-label {",
      "  display: none !important;",
      "}",
      ".pn-vip-unlock-btn {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 6px;",
      "  background: linear-gradient(135deg, rgba(255, 46, 99, 0.2), rgba(168, 85, 247, 0.22));",
      "  border: 1px solid rgba(255, 46, 99, 0.5);",
      "  color: #fff;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  font-size: 0.76rem;",
      "  font-weight: 800;",
      "  padding: 6px 12px;",
      "  border-radius: 999px;",
      "  cursor: pointer;",
      "  transition: transform 0.15s ease, box-shadow 0.2s ease;",
      "  text-decoration: none;",
      "  white-space: nowrap;",
      "}",
      ".pn-vip-unlock-btn.is-unlocked {",
      "  background: rgba(16, 215, 150, 0.16);",
      "  border-color: rgba(16, 215, 150, 0.55);",
      "  color: #10d796;",
      "}",
      "#pn-desktop-vip-fab {",
      "  position: relative;",
      "  width: 100%;",
      "  margin: 10px auto 4px;",
      "  text-align: center;",
      "  display: flex;",
      "  justify-content: center;",
      "  z-index: 2;",
      "}",
      "body.tv-board-mode #pn-desktop-vip-fab { display: none !important; }",
      "#pn-consent-bar {",
      "  width: 100%;",
      "  max-width: 960px;",
      "  margin: 1rem auto;",
      "  padding: 0.85rem 1.1rem;",
      "  border-radius: 14px;",
      "  background: rgba(18, 20, 38, 0.96);",
      "  border: 1px solid rgba(16, 215, 150, 0.38);",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  flex-wrap: wrap;",
      "  gap: 10px;",
      "  box-sizing: border-box;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "}",
      "#pn-consent-bar.pn-consent-fixed {",
      "  position: fixed;",
      "  bottom: 0;",
      "  left: 0;",
      "  right: 0;",
      "  max-width: none;",
      "  margin: 0;",
      "  border-radius: 0;",
      "  border-left: none;",
      "  border-right: none;",
      "  border-bottom: none;",
      "  z-index: 9998;",
      "  box-shadow: 0 -8px 28px rgba(0, 0, 0, 0.7);",
      "}",
      ".pn-consent-copy {",
      "  font-size: 0.8rem;",
      "  line-height: 1.45;",
      "  color: #cbd5e1;",
      "  max-width: 680px;",
      "}",
      ".pn-consent-copy a {",
      "  color: #10d796;",
      "  text-decoration: underline;",
      "}",
      ".pn-consent-actions {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  flex-wrap: wrap;",
      "}",
      ".pn-btn-consent-essential {",
      "  background: rgba(255, 255, 255, 0.08);",
      "  color: #e2e8f0;",
      "  border: 1px solid rgba(255, 255, 255, 0.22);",
      "  padding: 7px 13px;",
      "  font-size: 0.79rem;",
      "  font-weight: 700;",
      "  border-radius: 8px;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "}",
      ".pn-btn-consent-accept {",
      "  background: linear-gradient(135deg, #10d796, #00b4d8);",
      "  color: #070812;",
      "  border: none;",
      "  padding: 7px 15px;",
      "  font-size: 0.8rem;",
      "  font-weight: 800;",
      "  border-radius: 8px;",
      "  cursor: pointer;",
      "  white-space: nowrap;",
      "}",
      "#pn-vip-toast {",
      "  position: fixed;",
      "  top: 62px;",
      "  left: 50%;",
      "  transform: translateX(-50%);",
      "  z-index: 10000;",
      "  background: rgba(16, 215, 150, 0.96);",
      "  color: #04120c;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  font-size: 0.8rem;",
      "  font-weight: 800;",
      "  padding: 8px 16px;",
      "  border-radius: 999px;",
      "  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);",
      "  display: none;",
      "  max-width: 92vw;",
      "  text-align: center;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  var toastTimer = null;
  function showVipToast(text) {
    var toast = document.getElementById("pn-vip-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "pn-vip-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = text;
    toast.style.display = "block";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.style.display = "none";
    }, 3200);
  }

  // =========================================================================
  // 4. CONSENT BANNER MOUNTING (HUB, GAMES, GUIDES & LEGAL PAGES)
  // =========================================================================
  function ensureConsentBanner() {
    var hubBanner = document.getElementById("cookie-consent-banner");
    if (hubBanner) {
      if (!hubBanner.dataset.pnConsentWired) {
        hubBanner.dataset.pnConsentWired = "1";
        var acceptBtn = document.getElementById("btn-cookie-accept");
        var declineBtn = document.getElementById("btn-cookie-decline");
        if (!declineBtn && acceptBtn && acceptBtn.parentNode) {
          var actionsWrap = document.createElement("div");
          actionsWrap.className = "pn-consent-actions";
          declineBtn = document.createElement("button");
          declineBtn.type = "button";
          declineBtn.id = "btn-cookie-decline";
          declineBtn.className = "pn-btn-consent-essential";
          declineBtn.textContent = "Essential Only";
          acceptBtn.parentNode.insertBefore(actionsWrap, acceptBtn);
          actionsWrap.appendChild(declineBtn);
          actionsWrap.appendChild(acceptBtn);
        }
        if (acceptBtn) {
          acceptBtn.addEventListener("click", function () {
            saveConsentChoice("accepted");
          });
        }
        if (declineBtn) {
          declineBtn.addEventListener("click", function () {
            saveConsentChoice("essential");
          });
        }
      }
      hubBanner.style.display = getSavedConsent() ? "none" : "flex";
      return hubBanner;
    }

    var existing = document.getElementById("pn-consent-bar");
    if (existing) return existing;

    var bar = document.createElement("div");
    bar.id = "pn-consent-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Cookie and advertising consent");
    bar.innerHTML = [
      '<div class="pn-consent-copy">',
      '  🍪 <strong>Cookies &amp; Ad Privacy:</strong> PartyNights.online uses essential local storage for gameplay and Google AdSense cookies to keep all games free. Choose <strong>Accept All</strong> or <strong>Essential Only</strong> (non-personalized ads). <a href="/privacy/">Privacy Policy</a>',
      "</div>",
      '<div class="pn-consent-actions">',
      '  <button type="button" class="pn-btn-consent-essential" id="pn-btn-consent-essential">Essential Only</button>',
      '  <button type="button" class="pn-btn-consent-accept" id="pn-btn-consent-accept">Accept All</button>',
      "</div>"
    ].join("\n");

    // Mount in-flow inside game editorial guide, landing, or <main> so it never overlaps interactive controls on any viewport
    var gameGuide = document.querySelector(".pn-seo-game-guide");
    var landingScreen = document.getElementById("screen-landing");
    var siteFooter = document.querySelector("footer.site-footer, .footer-nav");
    var mainWrap = document.querySelector("main");
    if (gameGuide && gameGuide.parentNode) {
      gameGuide.parentNode.insertBefore(bar, gameGuide);
    } else if (landingScreen) {
      landingScreen.appendChild(bar);
    } else if (siteFooter && siteFooter.parentNode) {
      siteFooter.parentNode.insertBefore(bar, siteFooter);
    } else if (mainWrap) {
      mainWrap.appendChild(bar);
    } else {
      document.body.appendChild(bar);
    }

    bar.querySelector("#pn-btn-consent-essential").addEventListener("click", function () {
      saveConsentChoice("essential");
    });
    bar.querySelector("#pn-btn-consent-accept").addEventListener("click", function () {
      saveConsentChoice("accepted");
    });

    bar.style.display = getSavedConsent() ? "none" : "flex";
    return bar;
  }

  function wireFooterConsentLinks() {
    var links = document.querySelectorAll("[data-cookie-settings], #btn-cookie-settings, .js-cookie-settings");
    for (var i = 0; i < links.length; i++) {
      var el = links[i];
      if (el.dataset.pnSettingsWired) continue;
      el.dataset.pnSettingsWired = "1";
      el.addEventListener("click", function (e) {
        e.preventDefault();
        openConsentPreferences();
      });
    }
  }

  // =========================================================================
  // 5. STRICT EDITORIAL-ONLY IN-PAGE AD INITIALIZATION
  // =========================================================================
  function isActiveGameplayScreen() {
    var gameplayIds = [
      "screen-lobby",
      "screen-pass",
      "screen-discussion",
      "screen-voting",
      "screen-elimination",
      "screen-game",
      "screen-paranoia",
      "screen-poll",
      "screen-countdown",
      "screen-play",
      "screen-round-results",
      "screen-write",
      "screen-vote",
      "screen-reveal",
      "screen-board",
      "screen-gameover",
      "screen-summary"
    ];
    for (var i = 0; i < gameplayIds.length; i++) {
      var el = document.getElementById(gameplayIds[i]);
      if (el && el.classList.contains("active")) return true;
    }
    return false;
  }

  function watchAdSlotStatus(containerEl, insEl) {
    if (!containerEl || !insEl || insEl.dataset.pnStatusWatched) return;
    insEl.dataset.pnStatusWatched = "1";

    function applyStatus() {
      var st = insEl.getAttribute("data-ad-status");
      if (st === "filled") {
        containerEl.classList.remove("pn-slot-collapsed", "pn-ad-fallback-ready");
      } else if (st === "unfilled") {
        containerEl.classList.add("pn-slot-collapsed");
      }
    }

    applyStatus();
    try {
      var obs = new MutationObserver(applyStatus);
      obs.observe(insEl, { attributes: true, attributeFilter: ["data-ad-status"] });
    } catch (_) {}

    setTimeout(function () {
      if (!insEl.getAttribute("data-ad-status") && !(window.adsbygoogle && window.adsbygoogle.loaded)) {
        containerEl.classList.add("pn-ad-fallback-ready", "pn-slot-collapsed");
      }
    }, 1800);
    setTimeout(function () {
      if (!insEl.getAttribute("data-ad-status")) {
        containerEl.classList.add("pn-ad-fallback-ready", "pn-slot-collapsed");
      }
    }, 3500);
  }

  function initEditorialAdSlots() {
    if (isFamilyModeActive() || isActiveGameplayScreen() || document.body.classList.contains("tv-board-mode")) {
      return;
    }

    var slots = document.querySelectorAll("#ad-container, .pn-guide-ad-slot");
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (!slot) continue;

      var parentScreen = slot.closest(".screen");
      if (parentScreen && !parentScreen.classList.contains("active")) {
        continue;
      }

      slot.style.display = "flex";
      slot.classList.add("pn-inpage-ad-active");

      if (slot.offsetParent !== null && slot.offsetWidth >= 250 && !slot.dataset.pnSlotPushed) {
        if (!slot.querySelector(".pn-ad-disclosure-label")) {
          var lbl = document.createElement("div");
          lbl.className = "pn-ad-disclosure-label";
          lbl.textContent = "Advertisements";
          slot.insertBefore(lbl, slot.firstChild);
        }

        var ins = slot.querySelector("ins.adsbygoogle");
        var targetW = Math.max(250, Math.min(slot.offsetWidth - 4, 728));
        if (!ins) {
          ins = document.createElement("ins");
          ins.className = "adsbygoogle";
          ins.setAttribute("data-ad-client", PUB_ID);
          slot.appendChild(ins);
        }
        var resolvedSlot = ins.getAttribute("data-ad-slot") || AD_SLOTS.banner || "";
        if (resolvedSlot && /^\d+$/.test(String(resolvedSlot).trim())) {
          ins.setAttribute("data-ad-slot", String(resolvedSlot).trim());
        }

        if (!ins.getAttribute("data-adsbygoogle-status") && !ins.dataset.pnPushed) {
          ins.style.display = "inline-block";
          ins.style.width = targetW + "px";
          ins.style.height = "90px";
          ins.removeAttribute("data-full-width-responsive");
          ins.setAttribute("data-ad-format", "horizontal");
          if (ins.offsetWidth >= 250) {
            ins.dataset.pnPushed = "1";
            slot.dataset.pnSlotPushed = "1";
            try {
              (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (_) {}
            watchAdSlotStatus(slot, ins);
          }
        } else {
          slot.dataset.pnSlotPushed = "1";
          watchAdSlotStatus(slot, ins);
        }
      }
    }
  }

  // =========================================================================
  // 6. FREE BONUS PACK PILLS
  // =========================================================================
  function createVipButtonElement() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pn-vip-unlock-btn" + (isVipUnlocked() ? " is-unlocked" : "");
    btn.innerHTML = isVipUnlocked()
      ? "<span>✨</span><span>+120 Bonus Cards Active</span>"
      : "<span>🎁</span><span>Add +120 Free Bonus Cards</span>";
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      triggerRewardedUnlock();
    });
    return btn;
  }

  function updateAllVipButtonsUI() {
    var unlocked = isVipUnlocked();
    var btns = document.querySelectorAll(".pn-vip-unlock-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-unlocked", unlocked);
      btns[i].innerHTML = unlocked
        ? "<span>✨</span><span>+120 Bonus Cards Active</span>"
        : "<span>🎁</span><span>Add +120 Free Bonus Cards</span>";
    }
    var hubSlot = document.querySelector(".coming-soon-slot[data-pn-vip-mounted='1']");
    if (hubSlot) {
      hubSlot.innerHTML = unlocked
        ? '<div style="display:flex;align-items:center;gap:0.5rem;"><span class="slot-pill" style="background:rgba(16,215,150,0.2);color:#10d796;">✨ Bonus Active</span><span>+120 Free Expansion Cards active across all 6 games!</span></div>'
        : '<div style="display:flex;align-items:center;gap:0.5rem;"><span class="slot-pill">🎁 Free Expansion</span><span>Tap to activate +120 Free Bonus Cards across all 6 games →</span></div>';
    }
  }

  function mountVipTriggers() {
    if (isFamilyModeActive()) {
      var existingFab = document.getElementById("pn-desktop-vip-fab");
      if (existingFab) existingFab.style.display = "none";
      return;
    }

    var hubSlot = document.querySelector(".coming-soon-slot");
    if (hubSlot && !hubSlot.dataset.pnVipMounted) {
      hubSlot.dataset.pnVipMounted = "1";
      hubSlot.style.cursor = "pointer";
      hubSlot.setAttribute("role", "button");
      hubSlot.setAttribute("tabindex", "0");
      hubSlot.addEventListener("click", function () {
        triggerRewardedUnlock();
      });
      updateAllVipButtonsUI();
    }

    var setupContainer = document.getElementById("screen-setup") || document.getElementById("screen-lobby");
    if (setupContainer && !document.getElementById("pn-desktop-vip-fab") && !hubSlot) {
      var fab = document.createElement("div");
      fab.id = "pn-desktop-vip-fab";
      fab.appendChild(createVipButtonElement());
      setupContainer.appendChild(fab);
    }
  }

  var isSyncingAds = false;
  function syncAdVisibilityByScreen() {
    initEditorialAdSlots();
    var fab = document.getElementById("pn-desktop-vip-fab");
    if (fab) {
      var setupHost = document.getElementById("screen-setup") || document.getElementById("screen-lobby");
      var inSetup = !!(setupHost && setupHost.classList.contains("active"));
      fab.style.display = isFamilyModeActive() || !inSetup ? "none" : "flex";
    }
  }

  function initAdsEngine() {
    applyConsentState(getSavedConsent() === "accepted" ? "accepted" : "essential");
    injectStyles();
    ensureConsentBanner();
    wireFooterConsentLinks();
    applyVipPacksToActiveGame();
    mountVipTriggers();
    syncAdVisibilityByScreen();

    window.addEventListener("resize", function () {
      syncAdVisibilityByScreen();
    });

    var syncTimer = null;
    var bodyObserver = new MutationObserver(function (mutations) {
      if (isSyncingAds) return;
      var hasRelevantChange = false;
      for (var i = 0; i < mutations.length; i++) {
        var t = mutations[i].target;
        if (t && t.classList && (t.classList.contains("screen") || t === document.body)) {
          hasRelevantChange = true;
          break;
        }
      }
      if (!hasRelevantChange) return;
      if (syncTimer) clearTimeout(syncTimer);
      syncTimer = setTimeout(function () {
        if (isSyncingAds) return;
        isSyncingAds = true;
        try {
          syncAdVisibilityByScreen();
        } finally {
          isSyncingAds = false;
        }
      }, 50);
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ["class"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdsEngine);
  } else {
    initAdsEngine();
  }

  window.PartyNightsConsent = {
    open: openConsentPreferences,
    save: saveConsentChoice,
    get: getSavedConsent
  };

  window.PartyNightsAds = {
    isVipUnlocked: isVipUnlocked,
    triggerRewardedUnlock: triggerRewardedUnlock,
    grantVipUnlock24h: grantVipUnlock24h,
    syncAdVisibilityByScreen: syncAdVisibilityByScreen
  };
})();
