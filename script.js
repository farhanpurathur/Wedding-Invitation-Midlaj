(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  /* ========================================================================
     1. POPULATE ALL EDITABLE CONTENT FROM config.js
     ======================================================================== */
  function hydrateContent() {
    document.title = cfg.meta.pageTitle;

    // Visual backdrops
    const curtainUrl = `url('${cfg.assets.curtainImage}')`;
    $("curtainLeft").style.backgroundImage = curtainUrl;
    $("curtainRight").style.backgroundImage = curtainUrl;
    $("heroBg").style.backgroundImage = `url('${cfg.assets.palaceArchImage}')`;

    // Cover
    $("coverBismillah").textContent = cfg.cover.bismillahArabic;
    $("coverTopLabel").textContent = cfg.cover.topLabel;
    $("coverMonogram").textContent = cfg.couple.monogram;
    $("coverSubtitle").textContent = cfg.cover.subtitle;
    $("coverGroom").textContent = cfg.couple.groomFullName;
    $("coverBride").textContent = cfg.couple.brideFullName;
    $("openBtnText").textContent = cfg.cover.tapButtonText;
    $("coverHint").textContent = cfg.cover.tapHint;

    // Hero
    $("heroBismillah").textContent = cfg.hero.bismillahArabic;
    $("heroPreHeading").textContent = cfg.hero.preHeading;
    $("heroGroom").textContent = cfg.couple.groomFullName;
    $("heroBride").textContent = cfg.couple.brideFullName;
    $("heroPostHeading").textContent = cfg.hero.postHeading;
    $("heroDatePill").textContent = cfg.event.dateDisplay;
    $("heroTimePill").textContent = cfg.event.timeDisplay;
    $("heroVenuePill").textContent = cfg.venue.name;
    $("scrollLabel").textContent = cfg.hero.scrollLabel;

    // Emotional Message
    $("msgScriptHeading").textContent = cfg.invitationMessage.scriptHeading;
    $("msgTitle").textContent = cfg.invitationMessage.title;
    const msgWrap = $("msgParagraphs");
    msgWrap.innerHTML = "";
    cfg.invitationMessage.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      msgWrap.appendChild(p);
    });

    // Single Islamic Quote
    $("quoteArabic").textContent = cfg.islamicQuote.arabic;
    $("quoteTranslation").textContent = cfg.islamicQuote.translation;
    $("quoteRef").textContent = cfg.islamicQuote.reference;

    // Couple Portrait Spotlight
    $("coupleTagline").textContent = cfg.couple.tagline;
    const coupleImg = $("coupleMainImg");
    coupleImg.src = cfg.assets.coupleMainPhoto;
    coupleImg.alt = cfg.assets.coupleMainCaption;
    $("portraitBadgeNames").textContent = cfg.assets.coupleMainCaption;

    // Scratch Card
    $("scratchEyebrow").textContent = cfg.scratchCard.eyebrow;
    $("scratchHeading").textContent = cfg.scratchCard.heading;
    $("scratchRevealBanner").textContent = cfg.scratchCard.revealBanner;
    $("scratchDateBig").textContent = cfg.event.dateDisplay;
    $("scratchDayTime").textContent = `${cfg.event.dayOfWeek} • ${cfg.event.timeDisplay}`;
    $("scratchVenue").textContent = cfg.venue.name;
    $("tapRevealBtn").textContent = cfg.scratchCard.helperButtonText;

    // Countdown
    $("countdownEyebrow").textContent = cfg.countdown.eyebrow;
    $("countdownHeading").textContent = cfg.countdown.heading;
    $("countdownDoneMsg").textContent = cfg.countdown.completedMessage;

    // Ceremony Details
    $("ceremonyHeading").textContent = cfg.event.ceremonyTitle;
    $("ceremonyTimeBadge").textContent = cfg.event.timeNote;
    $("ceremonyTitle").textContent = cfg.event.ceremonyTitle;
    $("ceremonyDateFull").textContent = `${cfg.event.dayOfWeek}, ${cfg.event.dateDisplay}`;
    $("ceremonyVenueName").textContent = cfg.venue.name;
    $("ceremonyMapBtn").href = cfg.venue.mapUrl;

    // Gallery
    $("galleryEyebrow").textContent = cfg.gallerySection.eyebrow;
    $("galleryHeading").textContent = cfg.gallerySection.heading;
    $("gallerySubtitle").textContent = cfg.gallerySection.subtitle;

    // Venue
    $("venueSubtitle").textContent = cfg.venue.subtitle;
    $("venueTitle").textContent = cfg.venue.name;
    $("venueDatetime").textContent = `${cfg.event.dateDisplay} • ${cfg.event.timeDisplay}`;
    $("venueNote").textContent = cfg.venue.note;
    $("venueMapBtn").href = cfg.venue.mapUrl;
    $("venueMapBtnText").textContent = cfg.venue.mapButtonText;

    // Closing & WhatsApp Share
    $("closingScript").textContent = cfg.closing.scriptHeading;
    $("closingHeading").textContent = cfg.closing.heading;
    $("closingGroom").textContent = cfg.couple.groomFullName;
    $("closingBride").textContent = cfg.couple.brideFullName;
    $("closingMeta").textContent = `${cfg.event.dateDisplay} • ${cfg.event.timeDisplay} • ${cfg.venue.name}`;

    const shareUrl = window.location.href;
    const shareMsg = `${cfg.closing.whatsappShareIntro}\n\nLocation: ${cfg.venue.mapUrl}\nInvitation: ${shareUrl}`;
    $("whatsappShareBtn").href = `https://wa.me/?text=${encodeURIComponent(shareMsg)}`;

    // Audio Source
    const audioEl = $("bgMusic");
    if (cfg.music && cfg.music.src) {
      audioEl.src = cfg.music.src;
    }
  }

  /* ========================================================================
     2. PARTICLE & FLOWER PETAL ENGINE (Canvas Overlay)
     ======================================================================== */
  const fxCanvas = $("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");
  const particles = [];
  let fxRaf = null;

  function resizeFxCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = window.innerWidth * dpr;
    fxCanvas.height = window.innerHeight * dpr;
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeFxCanvas();
  window.addEventListener("resize", resizeFxCanvas);

  function spawnParticles(items) {
    particles.push(...items);
    if (!fxRaf) {
      fxRaf = requestAnimationFrame(renderFxLoop);
    }
  }

  function triggerGoldSparkleBurst(cx, cy, count = 42) {
    const colors = ["#fae7b5", "#e5c36c", "#fff4cc", "#c89d3c"];
    const batch = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 5.2;
      batch.push({
        type: "spark",
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        gravity: 0.04,
        size: 1.8 + Math.random() * 2.8,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: colors[i % colors.length],
        rot: 0,
        vRot: 0,
        swayPhase: Math.random() * 6.28,
      });
    }
    spawnParticles(batch);
  }

  function triggerPetalPop(originX, originY) {
    const palette = [
      "#8b1530", // deep rose
      "#b82345", // crimson petal
      "#e8b4be", // blush rose
      "#f9efe4", // ivory blossom
      "#ebd082", // gold leaf
    ];
    const batch = [];
    const count = 95;
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.65;
      const speed = 3.2 + Math.random() * 8.2;
      const isFlower = i % 5 === 0;
      batch.push({
        type: isFlower ? "flower" : "petal",
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 35,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        gravity: 0.075 + Math.random() * 0.045,
        drag: 0.985,
        size: isFlower ? 7 + Math.random() * 5 : 6 + Math.random() * 6,
        alpha: 1,
        decay: 0.0045 + Math.random() * 0.0045,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        swayPhase: Math.random() * Math.PI * 2,
      });
    }
    spawnParticles(batch);
  }

  function drawPetalShape(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, p.alpha);
    ctx.fillStyle = p.color;

    if (p.type === "spark") {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.type === "flower") {
      const lobes = 5;
      for (let i = 0; i < lobes; i++) {
        ctx.rotate((Math.PI * 2) / lobes);
        ctx.beginPath();
        ctx.ellipse(0, p.size * 0.55, p.size * 0.34, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#fae7b5";
      ctx.beginPath();
      ctx.arc(0, 0, p.size * 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.4, p.size * 0.65, p.size * 0.8, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.8, -p.size * 0.85, -p.size * 0.4, 0, -p.size);
      ctx.fill();
    }
    ctx.restore();
  }

  function renderFxLoop() {
    fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.swayPhase += 0.06;
      if (p.drag) {
        p.vx *= p.drag;
        p.vy *= p.drag;
      }
      p.vy += p.gravity;
      p.x += p.vx + (p.type !== "spark" ? Math.sin(p.swayPhase) * 0.6 : 0);
      p.y += p.vy;
      p.rot += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
        particles.splice(i, 1);
      } else {
        drawPetalShape(fxCtx, p);
      }
    }

    if (particles.length > 0) {
      fxRaf = requestAnimationFrame(renderFxLoop);
    } else {
      fxRaf = null;
    }
  }

  /* ========================================================================
     3. BACKGROUND AUDIO WITH SMOOTH FADE-IN
     ======================================================================== */
  const bgMusic = $("bgMusic");
  const audioToggle = $("audioToggle");
  const audioLabel = $("audioLabel");
  let isPlaying = false;
  let fadeTimer = null;

  function syncAudioUI() {
    audioToggle.classList.toggle("is-playing", isPlaying);
    audioToggle.setAttribute("aria-pressed", String(isPlaying));
    audioLabel.textContent = isPlaying ? "Playing" : "Muted";
  }

  function fadeInMusic() {
    const targetVol = (cfg.music && cfg.music.volume) || 0.55;
    bgMusic.volume = 0;
    const playPromise = bgMusic.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          isPlaying = true;
          syncAudioUI();
          clearInterval(fadeTimer);
          fadeTimer = setInterval(() => {
            if (bgMusic.volume + 0.04 >= targetVol) {
              bgMusic.volume = targetVol;
              clearInterval(fadeTimer);
            } else {
              bgMusic.volume += 0.04;
            }
          }, 70);
        })
        .catch(() => {
          isPlaying = false;
          syncAudioUI();
        });
    }
  }

  audioToggle.addEventListener("click", () => {
    if (isPlaying) {
      clearInterval(fadeTimer);
      bgMusic.pause();
      isPlaying = false;
      syncAudioUI();
    } else {
      fadeInMusic();
    }
  });

  /* ========================================================================
     4. CURTAIN COVER TAP-TO-OPEN & REPLAY
     ======================================================================== */
  const coverOverlay = $("coverOverlay");
  const openInviteBtn = $("openInviteBtn");

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  function resetScrollToTop() {
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    document.documentElement.style.scrollBehavior = prevBehavior;
  }

  function setCoverLocked(locked) {
    document.documentElement.classList.toggle("cover-locked", locked);
    document.body.classList.toggle("cover-locked", locked);
  }

  coverOverlay.addEventListener(
    "touchmove",
    (e) => {
      if (!coverOverlay.classList.contains("is-hidden-done")) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  function openCurtains() {
    if (coverOverlay.classList.contains("is-opening")) return;
    resetScrollToTop();
    coverOverlay.classList.add("is-opening");

    const rect = openInviteBtn.getBoundingClientRect();
    triggerGoldSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 48);

    if (cfg.music && cfg.music.autoPlayOnOpen) {
      fadeInMusic();
    }

    audioToggle.classList.remove("is-hidden");

    setTimeout(() => {
      resetScrollToTop();
      setCoverLocked(false);
      coverOverlay.classList.add("is-hidden-done");
      resetScrollToTop();
      triggerScrollRevealCheck();
    }, 1350);
  }

  openInviteBtn.addEventListener("click", openCurtains);

  $("replayCoverBtn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      resetScrollToTop();
      coverOverlay.classList.remove("is-hidden-done", "is-opening");
      setCoverLocked(true);
    }, 350);
  });

  /* ========================================================================
     5. SCROLL REVEAL ANIMATIONS
     ======================================================================== */
  const revealNodes = document.querySelectorAll(".reveal-up, .reveal-scale");
  let revealObserver = null;

  function triggerScrollRevealCheck() {
    if ("IntersectionObserver" in window) {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-in");
                revealObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
        );
      }
      revealNodes.forEach((el) => revealObserver.observe(el));
    } else {
      revealNodes.forEach((el) => el.classList.add("is-in"));
    }
  }

  /* ========================================================================
     6. SCRATCH-TO-REVEAL DATE CANVAS + FLOWER/PETAL POP
     ======================================================================== */
  function initScratchCard() {
    const wrap = $("scratchCardWrap");
    const canvas = $("scratchCanvas");
    const statusText = $("scratchStatusText");
    const tapRevealBtn = $("tapRevealBtn");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });

    let width = 0;
    let height = 0;
    let isDrawing = false;
    let lastPt = null;
    let isRevealed = false;
    let strokeCounter = 0;

    function paintGoldFoil() {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(280, Math.round(rect.width));
      height = Math.max(200, Math.round(rect.height));
      canvas.width = width;
      canvas.height = height;

      ctx.globalCompositeOperation = "source-over";
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#9f7625");
      grad.addColorStop(0.28, "#e6c770");
      grad.addColorStop(0.5, "#f7e6ad");
      grad.addColorStop(0.74, "#c99f3f");
      grad.addColorStop(1, "#8f661c");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle brushed metallic shimmer lines
      ctx.strokeStyle = "rgba(255, 250, 228, 0.14)";
      ctx.lineWidth = 1;
      for (let x = -height; x < width + height; x += 9) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height * 0.65, height);
        ctx.stroke();
      }

      // Inner ornamental frame
      ctx.strokeStyle = "rgba(74, 11, 27, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(14, 14, width - 28, height - 28);

      // Foil prompt copy
      ctx.fillStyle = "#3c0816";
      ctx.textAlign = "center";
      ctx.font = "600 13px 'Cinzel', Georgia, serif";
      ctx.fillText(cfg.scratchCard.foilText, width / 2, height / 2 - 4);
      ctx.font = "500 11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillStyle = "rgba(60, 8, 22, 0.78)";
      ctx.fillText("Swipe across with your finger", width / 2, height / 2 + 20);
    }

    function getLocalPoint(e) {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * width,
        y: ((clientY - rect.top) / rect.height) * height,
      };
    }

    function scratchTo(pt) {
      if (isRevealed) return;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 42;

      ctx.beginPath();
      if (lastPt) {
        ctx.moveTo(lastPt.x, lastPt.y);
      } else {
        ctx.moveTo(pt.x, pt.y);
      }
      ctx.lineTo(pt.x, pt.y);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 21, 0, Math.PI * 2);
      ctx.fill();

      lastPt = pt;
      strokeCounter++;

      if (strokeCounter % 5 === 0) {
        checkScratchProgress();
      }
    }

    function checkScratchProgress() {
      const imgData = ctx.getImageData(0, 0, width, height).data;
      let cleared = 0;
      let sampled = 0;
      // Sample every 16th pixel for fast mobile CPU performance
      for (let i = 3; i < imgData.length; i += 64) {
        sampled++;
        if (imgData[i] < 128) cleared++;
      }
      if (sampled > 0 && cleared / sampled >= 0.38) {
        completeScratchReveal();
      }
    }

    function completeScratchReveal() {
      if (isRevealed) return;
      isRevealed = true;
      canvas.classList.add("is-cleared");
      wrap.classList.add("is-revealed");
      statusText.textContent = cfg.scratchCard.postRevealMessage;
      tapRevealBtn.classList.add("is-hidden");

      const rect = wrap.getBoundingClientRect();
      triggerPetalPop(rect.left + rect.width / 2, rect.top + rect.height / 2);

      if (navigator.vibrate) {
        try { navigator.vibrate([30, 40, 30]); } catch (_) {}
      }
    }

    canvas.addEventListener("pointerdown", (e) => {
      if (isRevealed) return;
      isDrawing = true;
      lastPt = null;
      canvas.setPointerCapture(e.pointerId);
      scratchTo(getLocalPoint(e));
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDrawing || isRevealed) return;
      scratchTo(getLocalPoint(e));
    });

    const stopDrawing = () => {
      isDrawing = false;
      lastPt = null;
      if (!isRevealed) checkScratchProgress();
    };

    canvas.addEventListener("pointerup", stopDrawing);
    canvas.addEventListener("pointercancel", stopDrawing);

    tapRevealBtn.addEventListener("click", completeScratchReveal);

    paintGoldFoil();
  }

  /* ========================================================================
     7. LIVE WEDDING COUNTDOWN TIMER
     ======================================================================== */
  function initCountdown() {
    const targetMs = new Date(cfg.event.isoStart).getTime();
    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function updateTick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        $("cdDays").textContent = "00";
        $("cdHours").textContent = "00";
        $("cdMinutes").textContent = "00";
        $("cdSeconds").textContent = "00";
        $("countdownDoneMsg").classList.remove("is-hidden");
        return;
      }
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;

      $("cdDays").textContent = pad(days);
      $("cdHours").textContent = pad(hours);
      $("cdMinutes").textContent = pad(mins);
      $("cdSeconds").textContent = pad(secs);
    }

    updateTick();
    setInterval(updateTick, 1000);
  }

  /* ========================================================================
     8. GALLERY GRID & LIGHTBOX MODAL
     ======================================================================== */
  function initGallery() {
    const grid = $("galleryGrid");
    const modal = $("lightboxModal");
    const lbImg = $("lightboxImg");
    const lbCap = $("lightboxCaption");
    const items = cfg.gallerySection.items || [];
    let currentIdx = 0;

    grid.innerHTML = "";
    items.forEach((item, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `gallery-card ${item.zoomClass || ""}`;
      card.setAttribute("aria-label", `View photo: ${item.caption || item.alt}`);

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.alt || "Couple photograph";
      img.loading = "eager";
      if (item.objectPosition) {
        img.style.objectPosition = item.objectPosition;
      }

      const cap = document.createElement("div");
      cap.className = "gallery-caption-bar";
      cap.textContent = item.caption || "";

      card.appendChild(img);
      card.appendChild(cap);
      card.addEventListener("click", () => openLightbox(idx));
      grid.appendChild(card);
    });

    function showSlide(idx) {
      currentIdx = (idx + items.length) % items.length;
      const item = items[currentIdx];
      lbImg.src = item.src;
      lbImg.alt = item.alt || "";
      lbCap.textContent = item.caption || "";
    }

    function openLightbox(idx) {
      if (!items.length) return;
      showSlide(idx);
      modal.hidden = false;
    }

    function closeLightbox() {
      modal.hidden = true;
    }

    $("lightboxClose").addEventListener("click", closeLightbox);
    $("lightboxPrev").addEventListener("click", () => showSlide(currentIdx - 1));
    $("lightboxNext").addEventListener("click", () => showSlide(currentIdx + 1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (modal.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIdx - 1);
      if (e.key === "ArrowRight") showSlide(currentIdx + 1);
    });
  }

  /* ========================================================================
     9. ADD TO CALENDAR (.ICS) & COPY LINK TOAST
     ======================================================================== */
  function showToast(msg) {
    const toast = $("toast");
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function toIcsUtc(isoStr) {
    const d = new Date(isoStr);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  $("addCalendarBtn").addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      `DTSTART:${toIcsUtc(cfg.event.isoStart)}`,
      `DTEND:${toIcsUtc(cfg.event.isoEnd)}`,
      `SUMMARY:${cfg.event.calendarTitle}`,
      `DESCRIPTION:${cfg.event.calendarDescription} (${cfg.venue.mapUrl})`,
      `LOCATION:${cfg.venue.name}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding-invitation-26-dec-2026.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite saved");
  });

  $("copyLinkBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Invitation link copied");
    } catch {
      showToast("Copy link from your browser address bar");
    }
  });

  /* ========================================================================
     BOOT
     ======================================================================== */
  hydrateContent();
  initScratchCard();
  initCountdown();
  initGallery();
  triggerScrollRevealCheck();

  if (new URLSearchParams(window.location.search).get("open") === "1") {
    coverOverlay.classList.add("is-opening", "is-hidden-done");
    setCoverLocked(false);
    audioToggle.classList.remove("is-hidden");
    document.querySelectorAll(".reveal-up, .reveal-scale").forEach((el) => el.classList.add("is-in"));
    if (window.location.hash) {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: "auto", block: "start" }));
      }
    }
  }
})();
