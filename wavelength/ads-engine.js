/**
 * PARTYNIGHTS.ONLINE — CFO MONETIZATION & GOOGLE H5 GAMES ADS ENGINE (v2.0)
 * =========================================================================
 * Publisher ID: ca-pub-5935694635631350
 *
 * Implements CFO Levers #1 & #3 (Strict Zero-Gameplay-Interruption Policy):
 * 1. Google H5 Games Ad Placement API (`adConfig` + `adBreak`):
 *    - Official Google H5 Placement shim (`window.adBreak = window.adConfig = function(o){ adsbygoogle.push(o); }`).
 *    - Rewarded Video Unlocker (`type: "reward"`): Unlocks the +120 Card VIP
 *      After-Hours & Chaos Expansion Pack across all PartyNights games for 24 hours.
 *    - Includes an 8-second Sponsor Break + 1-Tap WhatsApp Viral Unlock fallback
 *      whenever Google H5 video inventory is unfilled or ad-blocked.
 *    - Every-3rd-Game-Over Rematch Break (`type: "next"`): Triggers a clean
 *      between-match break only on every 3rd Game Over rematch click.
 * 2. Safe In-Page & Sticky `320x50` High-Viewability Ad Slots:
 *    - Zero `TagError` ("W" / `availableWidth=0`) exceptions: only pushes `<ins class="adsbygoogle">`
 *      when the container is visible and `offsetWidth >= 250`.
 *    - Sleek Native Sponsor / VIP Expansion Banner fallback inside `#ad-container`,
 *      Game Over ad slots, and `#pn-sticky-anchor-ad` whenever AdSense is unfilled or pending.
 *    - Strictly hidden during active gameplay and on TV/Projector Boards.
 */
(function () {
  "use strict";

  var PUB_ID = "ca-pub-5935694635631350";
  // Optional 10-digit Display Ad Unit Slot IDs from AdSense -> Ads -> By ad unit -> Display ads.
  // Once created in AdSense console, paste the 10-digit numeric ID(s) here (or set window.PN_AD_SLOTS).
  var AD_SLOTS = window.PN_AD_SLOTS || {
    banner: "6252550056",   // PartyNights_Banner_Horizontal (AdSense Display unit)
    gameover: "6252550056", // PartyNights_Banner_Horizontal
    sticky: "8811089770"    // PartyNights_Sticky_320x50 (AdSense 320x50 Anchor / Display unit)
  };
  var VIP_STORAGE_KEY = "pn_vip_afterhours_unlock_until_v1";
  var MATCH_COUNT_KEY = "pn_completed_matches_session_v1";
  var MR_ALIEN_CUSTOM_KEY = "mr_alien_custom_word_pool_v1";

  // =========================================================================
  // 1. GOOGLE H5 GAMES AD PLACEMENT API SHIM (`adConfig` & `adBreak`)
  // =========================================================================
  window.adsbygoogle = window.adsbygoogle || [];
  var hasH5PlacementScript = !!document.querySelector('script[data-ad-frequency-hint]');

  if (typeof window.adBreak !== "function") {
    window.adBreak = function (o) {
      if (hasH5PlacementScript) {
        try {
          window.adsbygoogle.push(o);
        } catch (_) {}
      } else if (o && typeof o.adBreakDone === "function") {
        try {
          o.adBreakDone({ breakType: o.type || "reward", breakName: o.name || "", breakFormat: "reward", breakStatus: "notReady" });
        } catch (_) {}
      }
    };
  }
  if (typeof window.adConfig !== "function") {
    window.adConfig = function (o) {
      if (hasH5PlacementScript) {
        try {
          window.adsbygoogle.push(o);
        } catch (_) {}
      }
    };
  }

  if (hasH5PlacementScript) {
    try {
      window.adConfig({
        preloadAdBreaks: "on",
        sound: "on"
      });
    } catch (_) {}
  }

  // =========================================================================
  // 2. +120 VIP AFTER-HOURS & CHAOS EXPANSION VAULT (ALL GAMES)
  // =========================================================================
  var VIP_MR_ALIEN_WORDS = [
    { word: "Drunk Text", hint: "2 AM", reason: "Usually sent at 2 AM and regretted the next morning.", category: "desilife" },
    { word: "Situationship", hint: "No Label", reason: "More than talking, less than official—zero labels attached.", category: "desilife" },
    { word: "Fake ID", hint: "21", reason: "Used at the club door to look older than your real birth year.", category: "places" },
    { word: "Walk of Shame", hint: "Last Night's Fit", reason: "Heading home at 8 AM still wearing last night's party outfit.", category: "desilife" },
    { word: "Finsta", hint: "Close Friends", reason: "A secret second Instagram account locked to only trusted friends.", category: "places" },
    { word: "Ghosting", hint: "Seen", reason: "Vanishing from a chat without a single reply after leaving them on seen.", category: "desilife" },
    { word: "Hangover", hint: "Lemon Water", reason: "Waking up with a pounding head craving nimbu pani and dark curtains.", category: "food" },
    { word: "Red Flag", hint: "Siren", reason: "A warning sign in someone's personality you pretend not to see.", category: "desilife" },
    { word: "Bouncer", hint: "Velvet Rope", reason: "Stands with crossed arms guarding the club VIP entry list.", category: "places" },
    { word: "Truth or Dare", hint: "Empty Bottle", reason: "Played in a circle by spinning a bottle on the floor.", category: "festivals" },
    { word: "Speed Dating", hint: "Bell", reason: "You switch tables every five minutes when the timer bell rings.", category: "festivals" },
    { word: "Hickey", hint: "Collar", reason: "Forces you to wear a high collar or scarf in summer.", category: "desilife" },
    { word: "Tequila Shot", hint: "Wedge", reason: "Followed immediately by a pinch of salt and a bite of lime wedge.", category: "food" },
    { word: "Vegas Wedding", hint: "Elvis", reason: "Happens at a 24-hour neon chapel with an impersonator officiating.", category: "festivals" },
    { word: "Sugar Daddy", hint: "Allowance", reason: "Spoils someone half their age with designer bags and trips.", category: "desilife" },
    { word: "Stalker", hint: "2018 Post", reason: "Accidentally double-taps a photo from 6 years ago at 3 AM.", category: "desilife" },
    { word: "Bachelor Party", hint: "Last Night", reason: "Celebrated as the groom's final wild night before the wedding.", category: "festivals" },
    { word: "Ex-Partner", hint: "Blocked", reason: "Lives permanently in your blocked list until a festival text.", category: "desilife" },
    { word: "Blind Date", hint: "Red Rose", reason: "Meeting a stranger set up by a mutual friend for the first time.", category: "festivals" },
    { word: "Club VIP Table", hint: "Sparklers", reason: "Waiters parade out holding flaming bottle sparklers.", category: "places" },
    { word: "Lie Detector", hint: "Pulse", reason: "Measures your heart rate and sweat when you try to bluff.", category: "places" },
    { word: "Secret Crush", hint: "Eye Contact", reason: "You look away the exact millisecond they look back at you.", category: "desilife" },
    { word: "Wingman", hint: "Distraction", reason: "Takes one for the team to keep the strict friend busy.", category: "desilife" },
    { word: "Afterparty", hint: "4 AM", reason: "Starts in someone's living room after the main venue shuts down.", category: "festivals" },
    { word: "Catfish", hint: "Filter", reason: "Uses someone else's photos or heavy edits on dating apps.", category: "places" },
    { word: "Long Distance", hint: "Time Zones", reason: "Dating through FaceTime calls across two different cities.", category: "desilife" },
    { word: "Goa Shack", hint: "Plastic Chair", reason: "Feet in the sand with neon fairy lights and kingfisher bottles.", category: "places" },
    { word: "3 AM Maggi", hint: "Kettle", reason: "Cooked secretly in a hostel electric kettle after midnight.", category: "food" },
    { word: "Paparazzi", hint: "Airport Gate", reason: "Waiting outside arrivals with flash cameras for celebrity gym looks.", category: "bollywood" },
    { word: "Bigg Boss", hint: "Voice", reason: "A booming invisible voice commands everyone in the locked house.", category: "bollywood" },
    { word: "IPL Auction", hint: "Paddle", reason: "Franchise owners raise a table paddle to bid crores in seconds.", category: "cricket" },
    { word: "Super Over", hint: "Six Balls", reason: "Decides a tied match in just 6 balls per team.", category: "cricket" },
    { word: "Item Song", hint: "Hook Step", reason: "A high-energy Bollywood dance number everyone copies at weddings.", category: "bollywood" },
    { word: "Nepotism", hint: "Surname", reason: "Landing a debut movie launch purely because of a famous family name.", category: "bollywood" }
  ];

  var VIP_WAVELENGTH_SPECTRUMS = [
    { left: "Green Flag in a Partner", right: "Run Immediately Red Flag", category: "Desi Chaos", sparks: ["Remembers Your Coffee Order", "Still Besties With Their Ex", "Has 4 Secret Instagram Accounts"] },
    { left: "Text You Send Sober", right: "Text You Send at 2:30 AM", category: "Desi Chaos", sparks: ["'Reached Home Safely'", "'You Up?'", "'I Still Think About Goa 2022'"] },
    { left: "Innocent Compliment", right: "Unhinged Chaotic Flirting", category: "Desi Chaos", sparks: ["'Nice Shoes!'", "'You Look Trouble'", "'Our Kids Would Have Great Hair'"] },
    { left: "Normal Excuse to Skip Plans", right: "Oscar-Worthy Lie", category: "Desi Chaos", sparks: ["'Stuck in Traffic'", "'My Dog Ate My Car Keys'", "'Flew to Dubai for an Emergency'"] },
    { left: "Mildly Embarrassing Moment", right: "Flee the Country & Change Name", category: "Desi Chaos", sparks: ["Waving Back at Wrong Person", "Calling Boss 'Mummy'", "Liking Crush's 2016 Bikini Pic"] },
    { left: "Chill House Party", right: "Cops Called at 3 AM", category: "Desi Chaos", sparks: ["Board Games & Pizza", "Balcony Speaker Full Bass", "Project X on the Terrace"] },
    { left: "First Date Question", right: "3rd Drink Overshare", category: "Desi Chaos", sparks: ["'What Music Do You Like?'", "'Why Did Your Last Relationship End?'", "'Here Is My Childhood Trauma'"] },
    { left: "Secret You Tell Everyone", right: "Taking It to the Grave", category: "Desi Chaos", sparks: ["Celebrity Crush", "Fake Sick Leave", "Who Actually Broke the Hostel Window"] },
    { left: "Harmless White Lie", right: "Full Double Life", category: "Desi Chaos", sparks: ["'On My Way! (In Towel)'", "'Group Study at Rahul's'", "Secret Apartment in Another City"] },
    { left: "Cute Quirky Habit", right: "Serial Killer Energy", category: "Desi Chaos", sparks: ["Singing in the Shower", "Pouring Milk Before Cereal", "Biting Into a Whole KitKat Sideways"] },
    { left: "Low-Key Flex", right: "Obnoxious Show-Off", category: "Desi Chaos", sparks: ["Airport Lounge Coffee Story", "Leaving Car Keys on Table", "Reading Price Tags Out Loud"] },
    { left: "Valid Breakup Reason", right: "Pettiest Breakup Ever", category: "Desi Chaos", sparks: ["Cheating", "Bad Music Taste", "They Clapped When the Plane Landed"] },
    { left: "Parent-Approved Outfit", right: "Sneaking Out in a Hoodie Over It", category: "Desi Chaos", sparks: ["Full-Sleeve Kurta", "Ripped Jeans", "Club Backless Fit"] },
    { left: "Friend Zone Forever", right: "Secretly Married in 5 Years", category: "Desi Chaos", sparks: ["Calls You 'Bro/Bhai'", "Shares Netflix Password", "2 AM Rooftop Deep Talks"] },
    { left: "Broke End-of-Month Meal", right: "Salary Day Treat", category: "Desi Chaos", sparks: ["₹14 Maggi Packet", "Zomato Gold Biryani", "₹4,000 Rooftop Cocktails"] },
    { left: "Acceptable Stalking", right: "FBI Cyber Crime Unit", category: "Desi Chaos", sparks: ["Checking LinkedIn Before Date", "Finding Their Ex's Tagged Photos", "Checking Their Venmo/GPay History"] }
  ];

  var VIP_PARANOIA_QUESTIONS = [
    { id: "vip01", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who in this room is most likely to send a risky 'you up?' text before tonight ends?" },
    { id: "vip02", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who here has the most chaotic dating history that they still haven't fully confessed to the squad?" },
    { id: "vip03", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who in this room is most likely to secretly hook up with someone in the friend group and keep it hidden for months?" },
    { id: "vip04", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who here gives the biggest 'I can fix them' energy when picking toxic partners?" },
    { id: "vip05", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who in this room would fold the fastest if their ex texted 'I miss you' right now?" },
    { id: "vip06", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who here is the biggest smooth-talker when they're trying to flirt at a party?" },
    { id: "vip07", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who in this room has had a low-key crush on someone sitting here right now?" },
    { id: "vip08", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who here is most likely to wake up tomorrow morning and immediately delete their Instagram stories?" },
    { id: "vip09", category: "party", tag: "🔥 VIP After-Hours", q: "Who in this room is most likely to disappear for 2 hours at a club and return with a wild story?" },
    { id: "vip10", category: "party", tag: "🔥 VIP After-Hours", q: "Who here would be the absolute worst person to share a hotel room with on a Goa trip?" },
    { id: "vip11", category: "desi", tag: "🔥 VIP After-Hours", q: "Who in this room lies the most effortlessly when their parents call mid-party?" },
    { id: "vip12", category: "desi", tag: "🔥 VIP After-Hours", q: "Who here has a Screenshot Vault on their phone that could destroy half this group?" },
    { id: "vip13", category: "awkward", tag: "🔥 VIP After-Hours", q: "Who in this room is most likely to get caught stalking someone's profile from 2019?" },
    { id: "vip14", category: "awkward", tag: "🔥 VIP After-Hours", q: "Who here acts like the most innocent angel in public but is the biggest instigator in private?" },
    { id: "vip15", category: "spicy", tag: "🔥 VIP After-Hours", q: "Who in this room is most likely to elope in Vegas or Goa on a dare?" },
    { id: "vip16", category: "party", tag: "🔥 VIP After-Hours", q: "Who here is most likely to convince the whole squad to stay out until 5 AM on a work night?" }
  ];

  var VIP_FACT_OR_CAP_CLAIMS = [
    {
      id: "vip_fc01",
      category: "florida",
      tag: "🔥 VIP After-Hours",
      prompt: "A Florida man once called 911 to report himself for driving under the influence of _____.",
      answer: "too many pancakes",
      aliases: ["pancakes", "too many pancakes", "syrup"],
      decoys: ["energy drinks", "cough syrup", "hot sauce", "mouthwash"],
      factDetail: "He told dispatchers he felt dizzy after a midnight pancake binge and wanted a police escort home."
    },
    {
      id: "vip_fc02",
      category: "desi",
      tag: "🔥 VIP After-Hours",
      prompt: "In 2022, a groom in Uttar Pradesh called off his wedding on stage because the bride failed to recite _____.",
      answer: "the table of 2",
      aliases: ["table of 2", "2 multiplication table", "math table"],
      decoys: ["Gayatri Mantra", "his mother's phone number", "the national anthem", "a Bollywood dialogue"],
      factDetail: "Suspecting her educational qualifications were exaggerated, he asked her to recite the multiplication table of 2 before exchanging garlands."
    },
    {
      id: "vip_fc03",
      category: "history",
      tag: "🔥 VIP After-Hours",
      prompt: "In 16th-century Europe, wealthy aristocrats hired professional party guests known as _____ to entertain their banquets.",
      answer: "flatulence artists",
      aliases: ["flatulence artists", "farters", "le petomane"],
      decoys: ["professional criers", "wine tasters", "beard braided dancers", "royal insulters"],
      factDetail: "Historical court records even document King Henry II gifting a manor to 'Roland the Farter' for his annual Christmas court performance."
    },
    {
      id: "vip_fc04",
      category: "animals",
      tag: "🔥 VIP After-Hours",
      prompt: "Dolphins in the wild have been filmed intentionally passing around _____ at parties to enter a trance-like state.",
      answer: "pufferfish",
      aliases: ["pufferfish", "puffer fish", "blowfish"],
      decoys: ["jellyfish", "sea cucumbers", "electric eels", "starfish"],
      factDetail: "BBC wildlife cameras captured young dolphins gently nudging pufferfish to release small doses of tetrodotoxin, then floating by the surface mesmerized."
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
    if (isFamilyModeActive()) return;
    if (!isVipUnlocked()) return;
    window.PN_VIP_UNLOCKED = true;

    // 1. Inject into Wavelength Vault if present
    try {
      if (Array.isArray(window.WAVELENGTH_VAULT) && !window.__PN_WAVELENGTH_VIP_INJECTED__) {
        window.__PN_WAVELENGTH_VIP_INJECTED__ = true;
        VIP_WAVELENGTH_SPECTRUMS.forEach(function (card) {
          window.WAVELENGTH_VAULT.push(card);
        });
      }
    } catch (_) {}

    // 2. Inject into Paranoia Vault if present
    try {
      if (Array.isArray(window.PARANOIA_VAULT) && !window.__PN_PARANOIA_VIP_INJECTED__) {
        window.__PN_PARANOIA_VIP_INJECTED__ = true;
        VIP_PARANOIA_QUESTIONS.forEach(function (q) {
          window.PARANOIA_VAULT.push(q);
        });
      }
    } catch (_) {}

    // 3. Inject into Fact or Cap Vault if present
    try {
      if (Array.isArray(window.FACT_OR_CAP_VAULT) && !window.__PN_FACTORCAP_VIP_INJECTED__) {
        window.__PN_FACTORCAP_VIP_INJECTED__ = true;
        VIP_FACT_OR_CAP_CLAIMS.forEach(function (item) {
          window.FACT_OR_CAP_VAULT.push(item);
        });
      }
    } catch (_) {}

    // 4. Inject into Mr. Alien custom word merge pool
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
    closeRewardedModal();
    refreshAllHouseAdBanners();
    showVipToast(
      sourceLabel || "🎉 VIP After-Hours Pack Unlocked for 24h! (+120 Bonus Cards Active)"
    );
  }

  // =========================================================================
  // 3. UI STYLES & NON-INTRUSIVE DOM INJECTION (ZERO TAGERROR / ZERO OVERFLOW)
  // =========================================================================
  function injectStyles() {
    if (document.getElementById("pn-ads-engine-styles")) return;
    var style = document.createElement("style");
    style.id = "pn-ads-engine-styles";
    style.textContent = [
      /* Collapse only <ins> elements explicitly marked unfilled by AdSense, never hide the parent before push()! */
      "ins.adsbygoogle[data-ad-status='unfilled'] {",
      "  display: none !important; height: 0 !important; min-height: 0 !important;",
      "}",
      /* Hide setup-screen inline ad wrappers on compact mobile viewports so #screen-setup never overflows 844px */
      "@media (max-width: 767px) {",
      "  #ad-slot-setup, #ad-setup-slot, #ad-slot-lobby { display: none !important; }",
      "}",
      /* Native House / Sponsor Ad Fallback inside in-page ad slots (100% AdSense Active View compliant: <ins> is always opacity:1 and unobstructed) */
      ".pn-inpage-ad-active {",
      "  position: relative;",
      "  display: flex !important;",
      "  flex-direction: column;",
      "  align-items: center;",
      "  justify-content: center;",
      "  width: 100%;",
      "  max-width: 728px;",
      "  margin: 0.35rem auto !important;",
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
      ".pn-house-ad-banner {",
      "  display: none;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 10px;",
      "  width: 100%;",
      "  max-width: 680px;",
      "  min-height: 52px;",
      "  padding: 8px 14px;",
      "  border-radius: 14px;",
      "  background: linear-gradient(135deg, rgba(18, 21, 42, 0.96) 0%, rgba(28, 16, 46, 0.96) 100%);",
      "  border: 1px solid rgba(255, 46, 99, 0.35);",
      "  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);",
      "  color: #f8fafc;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  cursor: pointer;",
      "  text-decoration: none;",
      "  transition: transform 0.15s ease, border-color 0.2s ease;",
      "  box-sizing: border-box;",
      "}",
      /* Collapse <ins> ONLY after Google marks it unfilled (official AdSense CSS pattern) or when ad-blocker blocks script */
      "ins.adsbygoogle[data-ad-status='unfilled'],",
      ".pn-ad-fallback-ready > ins.adsbygoogle:not([data-ad-status='filled']) {",
      "  display: none !important;",
      "}",
      /* Show native house banner ONLY when AdSense explicitly marks <ins> unfilled or when ad script is blocked (.pn-ad-fallback-ready) */
      "ins.adsbygoogle[data-ad-status='unfilled'] ~ .pn-house-ad-banner,",
      ".pn-inpage-ad-active.pn-ad-fallback-ready > .pn-house-ad-banner {",
      "  display: flex;",
      "}",
      "ins.adsbygoogle[data-ad-status='filled'] ~ .pn-house-ad-banner {",
      "  display: none !important;",
      "}",
      ".pn-house-ad-banner:hover {",
      "  transform: translateY(-1px);",
      "  border-color: rgba(255, 46, 99, 0.7);",
      "}",
      ".pn-house-ad-left {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 10px;",
      "  min-width: 0;",
      "  text-align: left;",
      "}",
      ".pn-house-ad-tag {",
      "  font-size: 0.6rem;",
      "  font-weight: 800;",
      "  text-transform: uppercase;",
      "  letter-spacing: 0.08em;",
      "  padding: 3px 7px;",
      "  border-radius: 6px;",
      "  background: rgba(255, 46, 99, 0.2);",
      "  color: #ff6b93;",
      "  border: 1px solid rgba(255, 46, 99, 0.4);",
      "  flex-shrink: 0;",
      "}",
      ".pn-house-ad-copy {",
      "  font-size: 0.78rem;",
      "  font-weight: 700;",
      "  color: #f1f5f9;",
      "  white-space: nowrap;",
      "  overflow: hidden;",
      "  text-overflow: ellipsis;",
      "}",
      ".pn-house-ad-cta {",
      "  font-size: 0.72rem;",
      "  font-weight: 800;",
      "  padding: 6px 12px;",
      "  border-radius: 999px;",
      "  background: linear-gradient(135deg, #ff2e63, #a855f7);",
      "  color: #fff;",
      "  white-space: nowrap;",
      "  flex-shrink: 0;",
      "}",
      /* Lever 3: Compact Sticky 320x50 Anchor Dock (Only visible on Hub / Allowed Lobby with bottom clearance) */
      "#pn-sticky-anchor-ad {",
      "  position: fixed;",
      "  bottom: -150px;",
      "  left: 50%;",
      "  transform: translateX(-50%);",
      "  width: 324px;",
      "  height: 54px;",
      "  opacity: 0;",
      "  pointer-events: none;",
      "  overflow: hidden;",
      "  z-index: 88;",
      "  background: rgba(12, 14, 28, 0.96);",
      "  border-radius: 12px;",
      "  transition: opacity 0.25s ease, bottom 0.25s ease;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "}",
      "#pn-sticky-anchor-ad > ins.adsbygoogle {",
      "  flex-shrink: 0;",
      "  width: 320px !important;",
      "  height: 50px !important;",
      "}",
      "#pn-sticky-anchor-ad.pn-ad-filled.pn-screen-allowed {",
      "  bottom: max(6px, env(safe-area-inset-bottom, 6px));",
      "  opacity: 1;",
      "  pointer-events: auto;",
      "  border: 1px solid rgba(255, 46, 99, 0.35);",
      "  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.65);",
      "}",
      "body.tv-board-mode #pn-sticky-anchor-ad { display: none !important; }",
      "#pn-sticky-anchor-close {",
      "  position: absolute;",
      "  top: 2px;",
      "  right: 2px;",
      "  width: 18px;",
      "  height: 18px;",
      "  border-radius: 50%;",
      "  background: rgba(7, 8, 18, 0.9);",
      "  color: rgba(255, 255, 255, 0.78);",
      "  border: 1px solid rgba(255, 255, 255, 0.22);",
      "  font-size: 11px;",
      "  line-height: 1;",
      "  cursor: pointer;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  z-index: 4;",
      "  padding: 0;",
      "}",
      "#pn-sticky-sponsor-fallback {",
      "  display: none;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  width: 100%;",
      "  height: 100%;",
      "  padding: 0 24px 0 10px;",
      "  box-sizing: border-box;",
      "  cursor: pointer;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  color: #fff;",
      "  font-size: 0.73rem;",
      "  font-weight: 700;",
      "  background: linear-gradient(90deg, rgba(18, 21, 42, 0.98), rgba(35, 16, 52, 0.98));",
      "}",
      "ins.adsbygoogle[data-ad-status='unfilled'] ~ #pn-sticky-sponsor-fallback,",
      "#pn-sticky-anchor-ad.pn-ad-fallback-ready > #pn-sticky-sponsor-fallback {",
      "  display: flex;",
      "}",
      "ins.adsbygoogle[data-ad-status='filled'] ~ #pn-sticky-sponsor-fallback {",
      "  display: none !important;",
      "}",
      /* Lever 1: Compact VIP Unlock Button inside Hub & Rules/GameOver */
      ".pn-vip-unlock-btn {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 6px;",
      "  background: linear-gradient(135deg, rgba(255, 46, 99, 0.22), rgba(168, 85, 247, 0.24));",
      "  border: 1px solid rgba(255, 46, 99, 0.55);",
      "  color: #fff;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  font-size: 0.76rem;",
      "  font-weight: 800;",
      "  padding: 6px 12px;",
      "  border-radius: 999px;",
      "  cursor: pointer;",
      "  transition: transform 0.15s ease, box-shadow 0.2s ease;",
      "  box-shadow: 0 4px 14px rgba(255, 46, 99, 0.22);",
      "  text-decoration: none;",
      "  white-space: nowrap;",
      "}",
      ".pn-vip-unlock-btn:hover {",
      "  transform: translateY(-1px);",
      "  box-shadow: 0 6px 18px rgba(255, 46, 99, 0.38);",
      "}",
      ".pn-vip-unlock-btn.is-unlocked {",
      "  background: rgba(16, 215, 150, 0.16);",
      "  border-color: rgba(16, 215, 150, 0.55);",
      "  color: #10d796;",
      "  box-shadow: none;",
      "}",
      /* Desktop-only floating VIP pill on Setup/Landing (hidden on <768px so mobile layout is 100% untouched) */
      "#pn-desktop-vip-fab {",
      "  position: fixed;",
      "  bottom: 16px;",
      "  right: 16px;",
      "  z-index: 84;",
      "}",
      "@media (max-width: 767px) {",
      "  #pn-desktop-vip-fab { display: none !important; }",
      "}",
      "body.tv-board-mode #pn-desktop-vip-fab { display: none !important; }",
      /* Rewarded Ad / Sponsor Break Overlay Modal */
      "#pn-rewarded-modal {",
      "  position: fixed;",
      "  inset: 0;",
      "  z-index: 9999;",
      "  background: rgba(5, 6, 14, 0.88);",
      "  backdrop-filter: blur(10px);",
      "  display: none;",
      "  align-items: center;",
      "  justify-content: center;",
      "  padding: 16px;",
      "}",
      "#pn-rewarded-modal.open { display: flex; }",
      ".pn-rewarded-card {",
      "  width: 100%;",
      "  max-width: 380px;",
      "  background: linear-gradient(180deg, #151830 0%, #0c0e1d 100%);",
      "  border: 1px solid rgba(255, 46, 99, 0.45);",
      "  border-radius: 20px;",
      "  padding: 18px 16px;",
      "  text-align: center;",
      "  color: #f8fafc;",
      "  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;",
      "  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);",
      "}",
      ".pn-rewarded-badge {",
      "  display: inline-block;",
      "  font-size: 0.68rem;",
      "  font-weight: 800;",
      "  text-transform: uppercase;",
      "  letter-spacing: 0.08em;",
      "  padding: 4px 10px;",
      "  border-radius: 999px;",
      "  background: rgba(255, 46, 99, 0.18);",
      "  color: #ff6b93;",
      "  border: 1px solid rgba(255, 46, 99, 0.38);",
      "  margin-bottom: 8px;",
      "}",
      ".pn-rewarded-timer-ring {",
      "  width: 54px;",
      "  height: 54px;",
      "  border-radius: 50%;",
      "  margin: 10px auto;",
      "  border: 3px solid #ff2e63;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  font-size: 1.15rem;",
      "  font-weight: 900;",
      "  color: #fff;",
      "  background: rgba(255, 46, 99, 0.12);",
      "}",
      ".pn-rewarded-wa-btn {",
      "  width: 100%;",
      "  margin-top: 10px;",
      "  padding: 11px 14px;",
      "  border-radius: 12px;",
      "  border: none;",
      "  background: linear-gradient(135deg, #10d796, #059669);",
      "  color: #04130d;",
      "  font-weight: 800;",
      "  font-size: 0.84rem;",
      "  cursor: pointer;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 6px;",
      "}",
      ".pn-rewarded-claim-btn {",
      "  width: 100%;",
      "  margin-top: 8px;",
      "  padding: 11px 14px;",
      "  border-radius: 12px;",
      "  border: 1px solid rgba(255, 255, 255, 0.16);",
      "  background: rgba(255, 255, 255, 0.08);",
      "  color: #fff;",
      "  font-weight: 800;",
      "  font-size: 0.84rem;",
      "  cursor: pointer;",
      "}",
      ".pn-rewarded-claim-btn.ready {",
      "  background: linear-gradient(135deg, #ff2e63, #a855f7);",
      "  border-color: transparent;",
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
      "  white-space: nowrap;",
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
    }, 3400);
  }

  // =========================================================================
  // 4. REWARDED AD TRIGGER + SPONSOR COUNTDOWN FALLBACK MODAL
  // =========================================================================
  var countdownInterval = null;

  function ensureRewardedModal() {
    var existing = document.getElementById("pn-rewarded-modal");
    if (existing) return existing;

    var modal = document.createElement("div");
    modal.id = "pn-rewarded-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = [
      '<div class="pn-rewarded-card">',
      '  <span class="pn-rewarded-badge">🎬 VIP AFTER-HOURS EXPANSION</span>',
      '  <h3 style="margin: 0 0 4px; font-size: 1.1rem; font-weight: 800;">Unlock +120 Spicy Party Cards</h3>',
      '  <p style="margin: 0; font-size: 0.78rem; color: #94a3b8; line-height: 1.4;">',
      "    Unlocks After-Hours Words, Spicy Spectrums, Midnight Paranoia &amp; Bizarre Fact or Cap Claims across all PartyNights games for 24h!",
      "  </p>",
      '  <div class="pn-rewarded-timer-ring" id="pn-rewarded-countdown">8s</div>',
      '  <div id="pn-rewarded-ad-slot-wrap" style="min-height: 0; margin: 6px 0; overflow: hidden;"></div>',
      '  <button type="button" class="pn-rewarded-wa-btn" id="pn-btn-wa-instant-unlock">',
      "    <span>📲</span> <span>Share to WhatsApp Squad (Instant 0s Unlock)</span>",
      "  </button>",
      '  <button type="button" class="pn-rewarded-claim-btn" id="pn-btn-claim-countdown" disabled>',
      "    ⏳ Sponsor Break (8s)...",
      "  </button>",
      '  <button type="button" id="pn-btn-close-rewarded" style="margin-top: 8px; background: none; border: none; color: #64748b; font-size: 0.74rem; cursor: pointer;">Cancel</button>',
      "</div>"
    ].join("\n");
    document.body.appendChild(modal);

    document.getElementById("pn-btn-close-rewarded").addEventListener("click", function () {
      closeRewardedModal();
    });

    document.getElementById("pn-btn-wa-instant-unlock").addEventListener("click", function () {
      var shareText =
        "🎮 Play Mr. Alien, Secret Dictator, Wavelength, Paranoia, Charades Rush & Fact or Cap free with zero downloads on https://partynights.online !";
      if (navigator.share) {
        navigator
          .share({
            title: "PartyNights.online — Free House Party Games",
            text: shareText,
            url: "https://partynights.online/"
          })
          .catch(function () {});
      } else {
        window.open(
          "https://api.whatsapp.com/send?text=" + encodeURIComponent(shareText),
          "_blank",
          "noopener"
        );
      }
      grantVipUnlock24h("🎉 VIP Pack Unlocked via Squad Share! (+120 Cards Active)");
    });

    document.getElementById("pn-btn-claim-countdown").addEventListener("click", function () {
      if (!this.disabled) {
        grantVipUnlock24h("🎉 VIP After-Hours Pack Unlocked for 24h! (+120 Cards Active)");
      }
    });

    return modal;
  }

  function openSponsorCountdownModal() {
    var modal = ensureRewardedModal();
    modal.classList.add("open");

    var remaining = 8;
    var ring = document.getElementById("pn-rewarded-countdown");
    var claimBtn = document.getElementById("pn-btn-claim-countdown");
    if (ring) ring.textContent = remaining + "s";
    if (claimBtn) {
      claimBtn.disabled = true;
      claimBtn.classList.remove("ready");
      claimBtn.textContent = "⏳ Unlocking VIP Pack in " + remaining + "s...";
    }

    try {
      var wrap = document.getElementById("pn-rewarded-ad-slot-wrap");
      if (wrap && !wrap.querySelector("ins.adsbygoogle") && wrap.offsetWidth >= 280) {
        var ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.style.display = "inline-block";
        ins.style.width = "300px";
        ins.style.height = "50px";
        ins.setAttribute("data-ad-client", PUB_ID);
        wrap.appendChild(ins);
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }
    } catch (_) {}

    clearInterval(countdownInterval);
    countdownInterval = setInterval(function () {
      remaining -= 1;
      if (remaining > 0) {
        if (ring) ring.textContent = remaining + "s";
        if (claimBtn) claimBtn.textContent = "⏳ Unlocking VIP Pack in " + remaining + "s...";
      } else {
        clearInterval(countdownInterval);
        if (ring) ring.textContent = "🔓";
        if (claimBtn) {
          claimBtn.disabled = false;
          claimBtn.classList.add("ready");
          claimBtn.textContent = "🎉 Claim +120 VIP Spicy Cards Now →";
        }
      }
    }, 1000);
  }

  function closeRewardedModal() {
    clearInterval(countdownInterval);
    var modal = document.getElementById("pn-rewarded-modal");
    if (modal) modal.classList.remove("open");
  }

  function triggerRewardedUnlock() {
    if (isFamilyModeActive()) return;
    if (isVipUnlocked()) {
      applyVipPacksToActiveGame();
      showVipToast("✨ VIP After-Hours Pack (+120 Cards) is already unlocked & active!");
      return;
    }

    var h5Handled = false;
    var fallbackTimer = setTimeout(function () {
      if (!h5Handled) {
        openSponsorCountdownModal();
      }
    }, 650);

    try {
      window.adBreak({
        type: "reward",
        name: "unlock_vip_afterhours_pack",
        beforeAd: function () {
          h5Handled = true;
          clearTimeout(fallbackTimer);
        },
        beforeReward: function (showAdFn) {
          h5Handled = true;
          clearTimeout(fallbackTimer);
          if (typeof showAdFn === "function") showAdFn();
        },
        adViewed: function () {
          grantVipUnlock24h("🎉 VIP After-Hours Pack Unlocked! (+120 Cards Active)");
        },
        adDismissed: function () {
          showVipToast("⚠️ Watch the full clip or share on WhatsApp to unlock VIP cards.");
        },
        adBreakDone: function (placementInfo) {
          if (
            placementInfo &&
            placementInfo.breakStatus !== "viewed" &&
            placementInfo.breakStatus !== "dismissed" &&
            !h5Handled
          ) {
            clearTimeout(fallbackTimer);
            openSponsorCountdownModal();
          }
        }
      });
    } catch (_) {
      clearTimeout(fallbackTimer);
      openSponsorCountdownModal();
    }
  }

  // =========================================================================
  // 5. SAFE IN-PAGE AD SLOTS + NATIVE HOUSE SPONSOR FALLBACK
  // =========================================================================
  function buildHouseBannerHTML() {
    var unlocked = isVipUnlocked();
    return [
      '<div class="pn-house-ad-left">',
      '  <span class="pn-house-ad-tag">SPONSORED</span>',
      '  <span class="pn-house-ad-copy">' +
        (unlocked
          ? "✨ VIP After-Hours Expansion Active (+120 Bonus Cards Unlocked)"
          : "🎬 Unlock +120 Spicy VIP Cards Across All 6 Games (Free 24h Pass)") +
        "</span>",
      "</div>",
      '<span class="pn-house-ad-cta">' + (unlocked ? "Active ✓" : "Unlock Free →") + "</span>"
    ].join("");
  }

  function refreshAllHouseAdBanners() {
    var banners = document.querySelectorAll(".pn-house-ad-banner");
    for (var i = 0; i < banners.length; i++) {
      banners[i].innerHTML = buildHouseBannerHTML();
    }
    var stickyFallback = document.getElementById("pn-sticky-sponsor-fallback");
    if (stickyFallback) {
      stickyFallback.innerHTML = isVipUnlocked()
        ? '<span>✨ <strong>VIP Pack Active</strong> (+120 Cards Unlocked)</span><span style="color:#10d796;font-weight:800;">Active ✓</span>'
        : '<span><strong style="color:#ff6b93;">SPONSORED</strong> • Unlock +120 VIP Cards</span><span style="background:#ff2e63;padding:3px 8px;border-radius:99px;font-size:0.66rem;font-weight:800;">FREE →</span>';
    }
  }

  function scheduleAdFallbackCheck(containerEl, insEl) {
    if (!containerEl || containerEl.dataset.pnFallbackScheduled) return;
    containerEl.dataset.pnFallbackScheduled = "1";
    // Fast fallback if an ad-blocker blocked pagead2/adsbygoogle.js completely
    setTimeout(function () {
      if (!insEl || (!insEl.getAttribute("data-ad-status") && !(window.adsbygoogle && window.adsbygoogle.loaded))) {
        containerEl.classList.add("pn-ad-fallback-ready");
      }
    }, 1500);
    // Secondary safety net if DoubleClick ad request finishes/blocks without setting data-ad-status='filled'
    setTimeout(function () {
      if (!insEl || !insEl.getAttribute("data-ad-status")) {
        containerEl.classList.add("pn-ad-fallback-ready");
      }
    }, 2800);
  }

  function stripHiddenUnpushedIns() {
    var allIns = document.querySelectorAll("ins.adsbygoogle");
    for (var i = 0; i < allIns.length; i++) {
      var ins = allIns[i];
      if (!ins.getAttribute("data-adsbygoogle-status") && !ins.dataset.pnPushed) {
        var parent = ins.parentNode;
        // Only defer <ins> if its parent container is hidden or narrower than 250px
        if (!parent || !parent.offsetParent || parent.offsetWidth < 250) {
          if (parent) {
            parent.dataset.pnDeferredSlot = ins.getAttribute("data-ad-slot") || "auto";
            if (ins.getAttribute("data-adtest")) {
              parent.dataset.pnDeferredAdtest = ins.getAttribute("data-adtest");
            }
            parent.removeChild(ins);
          }
        }
      }
    }
  }

  function initVisibleInPageAdSlots() {
    stripHiddenUnpushedIns();

    var wlBanner = document.getElementById("ad-banner-container");
    if (wlBanner) {
      var wlSetup = document.getElementById("screen-setup");
      var wlSummary = document.getElementById("screen-summary");
      var wlAllowed =
        !isFamilyModeActive() &&
        !document.body.classList.contains("tv-board-mode") &&
        ((wlSetup && wlSetup.classList.contains("active")) ||
          (wlSummary && wlSummary.classList.contains("active")));
      if (!wlAllowed) {
        wlBanner.style.display = "none";
        wlBanner.classList.remove("pn-inpage-ad-active");
      }
    }

    if (isFamilyModeActive() || isActiveGameplayScreen() || document.body.classList.contains("tv-board-mode")) {
      return;
    }

    var selectors = [
      "#ad-container",
      "#ad-banner-container",
      "#ad-gameover-slot",
      "#ad-slot-gameover",
      "#ad-slot-setup",
      "#ad-setup-slot",
      "#ad-slot-lobby"
    ];
    var slots = document.querySelectorAll(selectors.join(","));
    var isMobile = window.innerWidth < 768;

    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      if (!slot) continue;

      if (slot.id === "ad-banner-container") {
        var sSetup = document.getElementById("screen-setup");
        var sSummary = document.getElementById("screen-summary");
        if (
          !(sSetup && sSetup.classList.contains("active")) &&
          !(sSummary && sSummary.classList.contains("active"))
        ) {
          continue;
        }
      }

      // Keep setup-screen inline slots hidden on compact mobile so setup screens stay 100% single-viewport
      var isSetupInline =
        slot.id === "ad-slot-setup" || slot.id === "ad-setup-slot" || slot.id === "ad-slot-lobby";
      if (isMobile && isSetupInline) {
        continue;
      }

      // Check if slot is inside a `.screen` that is not currently `.active`
      var parentScreen = slot.closest(".screen");
      if (parentScreen && !parentScreen.classList.contains("active")) {
        continue;
      }

      // Activate container cleanly
      slot.style.display = "flex";
      slot.classList.add("pn-inpage-ad-active");

      // Inject native Sponsor / VIP fallback banner if not already present
      if (!slot.querySelector(".pn-house-ad-banner")) {
        var houseBanner = document.createElement("div");
        houseBanner.className = "pn-house-ad-banner";
        houseBanner.setAttribute("role", "button");
        houseBanner.setAttribute("tabindex", "0");
        houseBanner.innerHTML = buildHouseBannerHTML();
        houseBanner.addEventListener("click", function (e) {
          e.preventDefault();
          triggerRewardedUnlock();
        });
        slot.appendChild(houseBanner);
      }

      // Safely create & push Google AdSense <ins> ONLY when visible and width >= 250px (prevents TagError "W" / "Vl")
      if (slot.offsetParent !== null && slot.offsetWidth >= 250 && !slot.dataset.pnSlotPushed) {
        var ins = slot.querySelector("ins.adsbygoogle");
        var targetW = Math.max(250, Math.min(slot.offsetWidth - 4, 728));
        var isGameOverSlot = slot.id === "ad-gameover-slot" || slot.id === "ad-slot-gameover";
        var configuredSlot = isGameOverSlot ? (AD_SLOTS.gameover || AD_SLOTS.banner) : AD_SLOTS.banner;
        if (!ins) {
          ins = document.createElement("ins");
          ins.className = "adsbygoogle";
          ins.setAttribute("data-ad-client", PUB_ID);
          slot.insertBefore(ins, slot.firstChild);
        }
        var resolvedSlot =
          ins.getAttribute("data-ad-slot") ||
          (slot.dataset.pnDeferredSlot && slot.dataset.pnDeferredSlot !== "auto" ? slot.dataset.pnDeferredSlot : "") ||
          configuredSlot ||
          "";
        if (resolvedSlot && /^\d+$/.test(String(resolvedSlot).trim())) {
          ins.setAttribute("data-ad-slot", String(resolvedSlot).trim());
        }
        if (slot.dataset.pnDeferredAdtest && !ins.getAttribute("data-adtest")) {
          ins.setAttribute("data-adtest", slot.dataset.pnDeferredAdtest);
        }
        if (!ins.getAttribute("data-adsbygoogle-status") && !ins.dataset.pnPushed) {
          ins.style.display = "inline-block";
          ins.style.width = targetW + "px";
          ins.style.height = "54px";
          ins.removeAttribute("data-full-width-responsive");
          ins.setAttribute("data-ad-format", "horizontal");
          if (ins.offsetWidth >= 250) {
            ins.dataset.pnPushed = "1";
            slot.dataset.pnSlotPushed = "1";
            try {
              (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (_) {}
            scheduleAdFallbackCheck(slot, ins);
          }
        } else {
          slot.dataset.pnSlotPushed = "1";
          scheduleAdFallbackCheck(slot, ins);
        }
      }
    }
  }

  // =========================================================================
  // 6. LEVER 3: COMPACT STICKY 320x50 ANCHOR BANNER (HUB & SAFE LOBBIES)
  // =========================================================================
  var stickyDismissed = false;
  var stickyPushed = false;

  function ensureStickyAnchorBanner() {
    var existing = document.getElementById("pn-sticky-anchor-ad");
    if (existing) return existing;

    var bar = document.createElement("div");
    bar.id = "pn-sticky-anchor-ad";
    bar.setAttribute("aria-label", "Sponsor Banner");

    var closeBtn = document.createElement("button");
    closeBtn.id = "pn-sticky-anchor-close";
    closeBtn.type = "button";
    closeBtn.title = "Dismiss Sponsor Banner";
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      stickyDismissed = true;
      bar.classList.remove("pn-screen-allowed", "pn-ad-filled");
      bar.style.display = "none";
    });

    var fallback = document.createElement("div");
    fallback.id = "pn-sticky-sponsor-fallback";
    fallback.setAttribute("role", "button");
    fallback.innerHTML = isVipUnlocked()
      ? '<span>✨ <strong>VIP Pack Active</strong> (+120 Cards Unlocked)</span><span style="color:#10d796;font-weight:800;">Active ✓</span>'
      : '<span><strong style="color:#ff6b93;">SPONSORED</strong> • Unlock +120 VIP Cards</span><span style="background:#ff2e63;padding:3px 8px;border-radius:99px;font-size:0.66rem;font-weight:800;">FREE →</span>';
    fallback.addEventListener("click", function () {
      triggerRewardedUnlock();
    });

    bar.appendChild(closeBtn);
    bar.appendChild(fallback);
    document.body.appendChild(bar);

    // Always mark bar ready to display on allowed screens (either AdSense filled creative or Sponsor Fallback)
    bar.classList.add("pn-ad-filled");

    return bar;
  }

  function isActiveGameplayScreen() {
    var gameplayIds = [
      "screen-pass",
      "screen-discussion",
      "screen-voting",
      "screen-elimination",
      "screen-game",
      "screen-paranoia",
      "screen-poll",
      "screen-countdown",
      "screen-play",
      "screen-round-results"
    ];
    for (var i = 0; i < gameplayIds.length; i++) {
      var el = document.getElementById(gameplayIds[i]);
      if (el && el.classList.contains("active")) return true;
    }
    return false;
  }

  function hasBottomClearanceForSticky() {
    // On Arcade Hub, sticky bar or in-page #ad-container is present; if #ad-container is visible, we don't need duplicate sticky bar on mobile
    if (document.getElementById("ad-container")) {
      return window.innerWidth >= 768;
    }
    // Check if the active screen has any primary CTA button within the bottom 66px of the viewport
    var activeScreen = document.querySelector(".screen.active");
    if (!activeScreen) return true;
    var ctas = activeScreen.querySelectorAll(".btn-primary, .btn-cta, #btn-start-game, #btn-create-room");
    var limitY = window.innerHeight - 64;
    for (var i = 0; i < ctas.length; i++) {
      var r = ctas[i].getBoundingClientRect();
      if (r.height > 0 && r.bottom > limitY) {
        return false;
      }
    }
    return true;
  }

  function isStickyAllowedOnCurrentScreen() {
    if (isFamilyModeActive()) return false;
    if (isActiveGameplayScreen()) return false;
    if (document.body.classList.contains("tv-board-mode")) return false;

    var gameOver = document.getElementById("screen-gameover");
    if (gameOver && gameOver.classList.contains("active")) return false;

    if (!hasBottomClearanceForSticky()) return false;

    // 1. Arcade Hub
    if (document.querySelector(".arcade-stage")) return true;

    // 2. Landing / Setup / Waiting Lobby screens
    var landing = document.getElementById("screen-landing");
    if (landing && landing.classList.contains("active")) return true;

    var setup = document.getElementById("screen-setup") || document.getElementById("screen-lobby");
    if (setup && setup.classList.contains("active")) return true;

    return false;
  }

  var isSyncingAds = false;

  function syncAdVisibilityByScreen() {
    var bar = ensureStickyAnchorBanner();
    var inGameplay = isActiveGameplayScreen();
    var gameOverEl = document.getElementById("screen-gameover");
    var inGameOver = !!(gameOverEl && gameOverEl.classList.contains("active"));

    // Initialize visible in-page ad slots (Hub #ad-container, Game Over slots, Desktop Setup slots)
    initVisibleInPageAdSlots();

    // Desktop floating VIP pill: show on Landing/Setup/Lobby, hide during active gameplay & on Game Over
    var fab = document.getElementById("pn-desktop-vip-fab");
    if (fab) {
      var desiredDisplay = isFamilyModeActive() || inGameplay || inGameOver ? "none" : "";
      if (fab.style.display !== desiredDisplay) {
        fab.style.display = desiredDisplay;
      }
    }

    if (stickyDismissed || inGameplay || inGameOver) {
      if (bar.classList.contains("pn-screen-allowed")) {
        bar.classList.remove("pn-screen-allowed");
      }
      return;
    }

    var allowed = isStickyAllowedOnCurrentScreen();
    if (bar.classList.contains("pn-screen-allowed") !== allowed) {
      bar.classList.toggle("pn-screen-allowed", allowed);
    }

    if (allowed && !stickyPushed && window.innerWidth >= 320 && bar.offsetWidth >= 300) {
      var ins = bar.querySelector("ins.adsbygoogle");
      if (!ins) {
        ins = document.createElement("ins");
        ins.className = "adsbygoogle";
        ins.style.display = "inline-block";
        ins.style.width = "320px";
        ins.style.height = "50px";
        ins.setAttribute("data-ad-client", PUB_ID);
        var stickySlot = AD_SLOTS.sticky || AD_SLOTS.banner || "";
        if (stickySlot && /^\d+$/.test(String(stickySlot).trim())) {
          ins.setAttribute("data-ad-slot", String(stickySlot).trim());
        }
        bar.insertBefore(ins, bar.querySelector("#pn-sticky-sponsor-fallback"));
      }
      if (ins && !ins.getAttribute("data-adsbygoogle-status") && ins.offsetWidth >= 300) {
        stickyPushed = true;
        ins.dataset.pnPushed = "1";
        try {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        } catch (_) {}
        scheduleAdFallbackCheck(bar, ins);
      }
    }
  }

  // =========================================================================
  // 7. EVERY-3RD-GAME-OVER REMATCH INTERSTITIAL (`type: "next"`)
  // =========================================================================
  var lastGameOverSeen = false;

  function checkGameOverTransition() {
    var go = document.getElementById("screen-gameover");
    var isNowActive = !!(go && go.classList.contains("active"));
    if (isNowActive && !lastGameOverSeen) {
      try {
        var c = parseInt(sessionStorage.getItem(MATCH_COUNT_KEY) || "0", 10) + 1;
        sessionStorage.setItem(MATCH_COUNT_KEY, String(c));
      } catch (_) {}
    }
    lastGameOverSeen = isNowActive;
  }

  function wireRematchInterstitialHook() {
    var rematchBtnIds = [
      "btn-play-again",
      "btn-gameover-again",
      "btn-rematch",
      "btn-new-game"
    ];
    rematchBtnIds.forEach(function (id) {
      var btn = document.getElementById(id);
      if (!btn || btn.dataset.pnRematchWired) return;
      btn.dataset.pnRematchWired = "1";
      btn.addEventListener(
        "click",
        function () {
          try {
            var count = parseInt(sessionStorage.getItem(MATCH_COUNT_KEY) || "0", 10);
            if (count > 0 && count % 3 === 0) {
              window.adBreak({
                type: "next",
                name: "every_3rd_gameover_rematch"
              });
            }
          } catch (_) {}
        },
        false
      );
    });
  }

  // =========================================================================
  // 8. INJECT VIP UNLOCK TRIGGERS INTO HUB, RULES MODALS & DESKTOP FAB
  // =========================================================================
  function createVipButtonElement() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pn-vip-unlock-btn" + (isVipUnlocked() ? " is-unlocked" : "");
    btn.innerHTML = isVipUnlocked()
      ? "<span>✨</span><span>VIP +120 Spicy Pack Active (24h)</span>"
      : "<span>🎬</span><span>Unlock +120 VIP Spicy Cards (Free Ad)</span>";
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
        ? "<span>✨</span><span>VIP +120 Spicy Pack Active (24h)</span>"
        : "<span>🎬</span><span>Unlock +120 VIP Spicy Cards (Free Ad)</span>";
    }
    var hubSlot = document.querySelector(".coming-soon-slot[data-pn-vip-mounted='1']");
    if (hubSlot) {
      hubSlot.innerHTML = unlocked
        ? '<div style="display:flex;align-items:center;gap:0.5rem;"><span class="slot-pill" style="background:rgba(16,215,150,0.2);color:#10d796;">✨ VIP Active</span><span>+120 After-Hours Cards unlocked across all 6 games!</span></div>'
        : '<div style="display:flex;align-items:center;gap:0.5rem;"><span class="slot-pill">🎬 VIP Pack</span><span>Tap to unlock +120 Spicy Cards (Free 8s Sponsor Break) →</span></div>';
    }
  }

  function mountVipTriggers() {
    if (isFamilyModeActive()) {
      var existingFab = document.getElementById("pn-desktop-vip-fab");
      if (existingFab) existingFab.style.display = "none";
      var btns = document.querySelectorAll(".pn-vip-unlock-btn");
      btns.forEach(function (b) {
        b.style.display = "none";
      });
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

    var modals = ["modal-rules", "modal-how-to-play"];
    modals.forEach(function (mId) {
      var m = document.getElementById(mId);
      if (!m || m.dataset.pnVipMounted) return;
      var card = m.querySelector(".modal-card, .modal-content, .rules-modal-card");
      if (card) {
        m.dataset.pnVipMounted = "1";
        var wrap = document.createElement("div");
        wrap.style.cssText = "margin: 8px 0; text-align: center;";
        wrap.appendChild(createVipButtonElement());
        card.insertBefore(wrap, card.firstChild);
      }
    });

    if (!document.getElementById("pn-desktop-vip-fab") && !hubSlot) {
      var fab = document.createElement("div");
      fab.id = "pn-desktop-vip-fab";
      fab.appendChild(createVipButtonElement());
      document.body.appendChild(fab);
    }
  }

  function initAdsEngine() {
    injectStyles();
    applyVipPacksToActiveGame();
    mountVipTriggers();
    ensureStickyAnchorBanner();
    wireRematchInterstitialHook();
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
        if (
          t &&
          t.classList &&
          (t.classList.contains("screen") ||
            t.id === "screen-gameover" ||
            t.id === "screen-lobby" ||
            t.id === "screen-setup" ||
            t === document.body)
        ) {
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
          checkGameOverTransition();
          syncAdVisibilityByScreen();
        } finally {
          isSyncingAds = false;
        }
      }, 40);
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

  window.PartyNightsAds = {
    isVipUnlocked: isVipUnlocked,
    triggerRewardedUnlock: triggerRewardedUnlock,
    grantVipUnlock24h: grantVipUnlock24h,
    syncAdVisibilityByScreen: syncAdVisibilityByScreen
  };
})();
