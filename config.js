/**
 * ============================================================================
 * WEDDING INVITATION CONFIGURATION — EDIT EVERYTHING EASILY HERE
 * ============================================================================
 * Change any text, names, date, time, venue, Google Maps link, photos,
 * gallery items, Islamic quote, or background music below.
 * Save this file and refresh index.html to see your updates immediately.
 */

window.WEDDING_CONFIG = {
  // 1. Browser Tab & WhatsApp Share Metadata
  meta: {
    pageTitle: "Wedding Invitation | Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya",
    ogTitle: "Wedding Invitation — Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya",
    ogDescription:
      "With the blessings of Allah, join us on Saturday, 26 December 2026 at 12:00 PM at VP Auditorium.",
  },

  // 2. Couple Names & Monogram
  couple: {
    groomFullName: "Aswlahi Muhammed Midlaj Hudawi",
    brideFullName: "Mufeeda Mahdiyya",
    groomShortName: "Midlaj",
    brideShortName: "Mufeeda",
    monogram: "M & M",
    tagline: "Two Souls • One Destiny",
  },

  // 3. Date, Time & Countdown Target (ISO 8601 with timezone +05:30 IST)
  event: {
    ceremonyTitle: "Wedding Ceremony",
    dateDisplay: "26 December 2026",
    dateNumeric: "26 / 12 / 2026",
    dayOfWeek: "Saturday",
    timeDisplay: "12:00 PM",
    timeNote: "12:00 PM Onwards",
    // Used by the live countdown timer and Add-to-Calendar (.ics) generator:
    isoStart: "2026-12-26T12:00:00+05:30",
    isoEnd: "2026-12-26T15:00:00+05:30",
    calendarTitle: "Wedding of Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya",
    calendarDescription:
      "With the blessings of Allah, we warmly invite you to celebrate our wedding ceremony at VP Auditorium.",
  },

  // 4. Venue & Google Maps Link
  venue: {
    name: "VP Auditorium",
    subtitle: "Wedding Venue",
    note: "Your presence, warm wishes, and heartfelt duas are the greatest gifts we could ask for.",
    mapUrl: "https://maps.app.goo.gl/BfZhSZjVcVYcaMDi8?g_st=ic",
    mapButtonText: "View on Google Maps",
  },

  // 5. Opening Curtain Cover & Hero Copy
  cover: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    topLabel: "You Are Warmly Invited",
    subtitle: "The Wedding Celebration Of",
    tapButtonText: "Tap to Open",
    tapHint: "Sound will gently begin when opened",
  },

  hero: {
    bismillahArabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    preHeading: "With the blessings of Allah, we joyfully invite you to celebrate",
    postHeading: "As they begin their forever journey together",
    scrollLabel: "Scroll",
  },

  // 6. Emotional Invitation Message
  invitationMessage: {
    scriptHeading: "A Blessed Beginning",
    title: "With Hearts Full of Gratitude",
    paragraphs: [
      "Together with our families, we joyfully invite you to share in our happiness as we unite in marriage under the grace and mercy of Allah.",
      "Your presence, warm smiles, and sincere duas will make this cherished day truly unforgettable as we step into a lifetime of love, faith, and companionship.",
    ],
  },

  // 7. Single Islamic Quote (kept to one dedicated quote as requested)
  islamicQuote: {
    arabic:
      "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
    translation:
      "“And among His signs is that He created for you spouses from among yourselves that you may find tranquility in them; and He placed between you affection and mercy.”",
    reference: "Surah Ar-Rum (30:21)",
  },

  // 8. Scratch-to-Reveal Card Copy
  scratchCard: {
    eyebrow: "A Date To Hold Close",
    heading: "Scratch to Reveal",
    foilText: "✦ Scratch here to reveal the date ✦",
    revealBanner: "You're Invited!",
    helperButtonText: "Tap to Reveal",
    postRevealMessage: "Save this blessed date in your heart & calendar",
  },

  // 9. Countdown Section Copy
  countdown: {
    eyebrow: "Until The Celebration",
    heading: "Counting Every Heartbeat",
    completedMessage: "The Blessed Day Has Arrived — Alhamdulillah!",
  },

  // 10. Photos & Visual Assets (swap paths anytime!)
  assets: {
    curtainImage: "assets/images/curtain-cover.jpg",
    palaceArchImage: "assets/images/palace-arch.jpg",
    coupleMainPhoto: "assets/images/couple-main.jpg",
    coupleMainCaption: "Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya",
  },

  // 11. Gallery Section (Add more photos in assets/images/ and list them here)
  gallerySection: {
    eyebrow: "Cherished Moments",
    heading: "Our Gallery",
    subtitle: "A glimpse of grace, warmth, and timeless togetherness.",
    items: [
      {
        src: "assets/images/gallery-1.jpg",
        alt: "Aswlahi Muhammed Midlaj Hudawi and Mufeeda Mahdiyya looking at each other",
        caption: "Together in Grace & Faith",
        objectPosition: "50% 20%",
        zoomClass: "",
      },
      {
        src: "assets/images/gallery-2.jpg",
        alt: "Groom Aswlahi Muhammed Midlaj Hudawi portrait",
        caption: "Joyful Anticipation",
        objectPosition: "48% 18%",
        zoomClass: "",
      },
      {
        src: "assets/images/gallery-3.jpg",
        alt: "Couple beside the floral wedding car",
        caption: "Beginning Our Forever",
        objectPosition: "50% 22%",
        zoomClass: "",
      },
    ],
  },

  // 12. Background Music
  music: {
    // Replace with any .mp3 or .wav file inside assets/audio/
    src: "assets/audio/wedding-theme.wav",
    volume: 0.55,
    autoPlayOnOpen: true,
  },

  // 13. Closing & WhatsApp Share Message
  closing: {
    scriptHeading: "With Love & Duas",
    heading: "We Can’t Wait to Celebrate With You",
    whatsappShareIntro:
      "Assalamu Alaikum! You are warmly invited to the wedding of Aswlahi Muhammed Midlaj Hudawi & Mufeeda Mahdiyya on Saturday, 26 December 2026 at 12:00 PM at VP Auditorium.",
  },
};
