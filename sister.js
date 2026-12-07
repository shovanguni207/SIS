(function () {
  // ====== EDIT THIS PART ======
  var CONFIG = {
    name: "Sis",           // her name or nickname
    from: "Your brother",  // how you sign the letter
    storageKey: "sisterBirthday.v1"
  };

  // Chapters: a title page, then its reasons. Swap the sample lines for real memories.
  var CHAPTERS = [
    {
      title: "Since Day One", emoji: "🧸", sub: "Chapter 1", accent: "#ff7a59", tint: "#ffe1d6",
      intro: "Where it all started.",
      reasons: [
        "You were my first best friend in the family, long before I knew what that meant.",
"You have known me longer than almost anyone, and you still choose to hang out.",
"You were in every childhood game, every silly argument, and every laugh that came right after.",
"You can finish my sentences, and sometimes my snacks.",
"You remember family stories that nobody else does.",
"We have a whole language of eye-rolls that only the two of us understand."
      ]
    },
    {
      title: "How You Show Up", emoji: "📞", sub: "Chapter 2", accent: "#e8567f", tint: "#ffdbe6",
      intro: "Because it is always you.",
      reasons: [
        "You pick up the phone, even when you are busy.",
        "You notice when I am quiet, and you never make me explain.",
        "You have my back, even when I am wrong. You just tell me gently afterward.",
        "You remember the small things that matter to me.",
        "You give the best advice, even when I pretend I did not need it.",
        "You show up. Every single time."
      ]
    },
    {
      title: "Your Heart", emoji: "💗", sub: "Chapter 3", accent: "#a06cd5", tint: "#eadcfb",
      intro: "The part of you I admire most.",
      reasons: [
        "You are kind to people who can do nothing for you.",
        "You forgive faster than anyone I know.",
        "You cry at the right movies and laugh at the wrong moments.",
        "You make strangers feel like old friends.",
        "You give without keeping score.",
        "You make everyone around you feel a little more seen."
      ]
    },
    {
      title: "Just You", emoji: "✨", sub: "Chapter 4", accent: "#f59e0b", tint: "#ffedc7",
      intro: "The things only you do.",
      reasons: [
        "Your laugh is the best sound in any room.",
        "You have the weirdest taste, and somehow it works.",
        "You can fix a bad day with one dumb joke.",
        "You are brave in ways you do not even notice.",
        "You are stubborn, and I would not change it. Mostly.",
        "You make ordinary days feel like a celebration."
      ]
    },
    {
      title: "What You Taught Me", emoji: "🌱", sub: "Chapter 5", accent: "#2f9e78", tint: "#d5f3e6",
      intro: "Lessons I never asked for, and needed.",
      reasons: [
        "You taught me it is okay to be loud, silly, and completely myself.",
        "You showed me how to be strong without being hard.",
        "You taught me that family is something you keep building with love.",
        "You make me want to be a better sibling.",
        "You proved that growing up does not mean growing apart.",
        "You believe in me on the days I don't."
      ]
    },
    {
      title: "Always", emoji: "🏡", sub: "Chapter 6", accent: "#3b82f6", tint: "#d9e8ff",
      intro: "The last chapter, for now.",
      reasons: [
        "No matter how far apart we are, you still feel like home.",
        "You will always be my first call for good news and bad news.",
        "I am proud of who you are becoming.",
        "Whatever life throws at us, I know we will face it together.",
        "I could never pick a better sister, even with a thousand tries.",
        "Because you are you."
      ]
    }
  ];

  // The little emoji that drift up the background in each chapter (same order as above).
  var FLOATS = [
    ["🧸", "🎈", "⭐"],
    ["💌", "📞", "💕"],
    ["💗", "💖", "🌸"],
    ["✨", "⭐", "🌟"],
    ["🍃", "🌱", "🌸"],
    ["🏮", "⭐", "🌙"]
  ];
  var DEFAULT_FLOATS = ["🎈", "✨", "🎀"];

  var LETTER = [
    "I could keep writing reasons for a very long time, and I still would not run out.",
    "Thank you for being the person I can be fully myself around, for the laughs, for the fights that never lasted, and for being there on all the days that mattered.",
    "I hope this year is gentle with you and gives you everything you have been quietly hoping for.",
    "Happy birthday. I love you more than I say out loud."
  ];

  // Game 4 (quiz). Every answer moves on. "best: true" gets the bigger celebration.
  // These are placeholders: rewrite them about HER quirks.
  var QUIZ = [
    { q: "Pick her natural habitat.", options: [
      { t: "Under a blanket, with snacks", r: "Accurate. Do not disturb.", best: true },
      { t: "Wherever the party is", r: "Bold choice. Also plausible." },
      { t: "On the phone for three hours", r: "Ah, the classic." },
      { t: "The kitchen, 2 a.m., fridge open", r: "Midnight chef energy." }
    ]},
    { q: "What happens when someone tells her to calm down?", options: [
      { t: "She calms down instantly", r: "Ha. We both know that is not true." },
      { t: "The exact opposite of calm", r: "Correct, and somehow it is endearing.", best: true },
      { t: "A very long speech", r: "Worth listening to, honestly." },
      { t: "The Look. Just the Look.", r: "The Look has ended many arguments." }
    ]},
    { q: "Her real superpower is...", options: [
      { t: "Finding the one good snack", r: "A rare and valuable skill." },
      { t: "Knowing everyone's business", r: "Every family needs an intelligence agency." },
      { t: "Making people feel at home", r: "That one. Easily that one.", best: true },
      { t: "Winning every argument", r: "She would like you to know she did win this one." }
    ]},
    { q: "The best part of being her sibling?", options: [
      { t: "Free advice, asked for or not", r: "Always delivered with love." },
      { t: "She is always on my side", r: "And she would never admit how much it matters.", best: true },
      { t: "Borrowed hoodies that never return", r: "It was never really yours." },
      { t: "All of the above", r: "Correct. Always correct." }
    ]}
  ];

  // Game 5 (seedling): one line appears at each growth stage.
  var SEED_LINES = [
    "Every big thing starts small.",
    "Keep showing up, and things grow.",
    "You grew into someone amazing.",
    "And you are only just blooming."
  ];

  // Game 6 (secret word). Accepts any answer in the list, ignoring capital letters.
  var CODE = {
    question: "Type the secret word only the two of us know.",
    answers: ["Kanye West" , "kanye west" , "Kanye west" , "kanye West"],
    hint: "It is what I call you when I am being sappy."
  };
  // Secret cheat code: type this anywhere (or into the secret word box) to unlock everything.
  var CHEAT = "ththth111";

  // The finale: she writes her own reason, blows out a cake, then picks a slice.
  // Each slice is one wish (use 3 to 8). These are placeholders. Make them promises you will keep.
  var WISHES = [
    { emoji: "🎬", title: "Movie night, your pick", note: "Snacks are on me." },
    { emoji: "🍽️", title: "Your favorite meal", note: "Cooked or ordered, you choose." },
    { emoji: "🛍️", title: "A little shopping trip", note: "Within reason. Mostly." },
    { emoji: "🎡", title: "A day out, my treat", note: "You pick the place." },
    { emoji: "🙊", title: "One full day of no teasing", note: "I will try. I really will." },
    { emoji: "💌", title: "A wish of your choice", note: "Anything, as long as it is possible." }
  ];
  var FINALE = {
    reasonTitle: "Now it's your turn",
    reasonPrompt: "Write one reason you are glad we are siblings. It becomes the last reason on the list.",
    cakeTitle: "Make a wish",
    cakeHint: "Take a deep breath and blow into your phone, or just tap the cake.",
    pickTitle: "Pick a slice",
    pickNote: "Whichever one you choose will come true.",
    redeem: "Screenshot this and show it to me. A promise is a promise.",
    shareLabel: "Send it to me"
  };
  // ====== END EDIT ======

  var DEFAULT_THEME = { accent: "#ff7a59", tint: "#ffe1d6" };
  var LETTER_CARD = { title: "A letter for you", emoji: "💌", accent: "#ff7a59", tint: "#ffe1d6" };
  var FINALE_CARD = { title: "One last wish", emoji: "🎂", accent: "#e8567f", tint: "#ffdbe6" };
  var SKIP_AFTER_MS = 45000;

  // Trail layout (px). Nodes zig-zag down the page; x is a fraction of the width.
  var XS = [0.2, 0.76, 0.28, 0.74, 0.26, 0.72, 0.3, 0.7];
  var NODE_Y0 = 24, STEP = 132, NODE_R = 34;

  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    return e;
  }
  function svgEl(name, attrs) {
    var e = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  function shuffle(a) {
    var arr = a.slice();
    for (var k = arr.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1));
      var t = arr[k]; arr[k] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  // ---- progress (saved on her device) ----
  function load() {
    try {
      var raw = localStorage.getItem(CONFIG.storageKey);
      if (raw) {
        var a = JSON.parse(raw);
        if (Array.isArray(a) && a.length === CHAPTERS.length) return a.map(Boolean);
      }
    } catch (e) {}
    return CHAPTERS.map(function () { return false; });
  }
  function save() {
    try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(won)); } catch (e) {}
  }
  var won = load();

  // ---- elements ----
  var screens = { intro: $("intro"), map: $("map"), game: $("game"), story: $("story"), finale: $("finale") };
  var cake = $("cake"), trail = $("trail"), mapSub = $("mapSub"), resetBtn = $("resetBtn");
  var gameLabel = $("gameLabel"), gameTitle = $("gameTitle"), gameHint = $("gameHint");
  var gameArea = $("gameArea"), gameStatus = $("gameStatus"), gameBack = $("gameBack"), skipBtn = $("skip");
  var card = $("card"), emoji = $("emoji"), small = $("small"), text = $("text"), letterEl = $("letter");
  var bar = $("bar"), label = $("chapterLabel");
  var back = $("back"), next = $("next"), tip = $("tip"), mapBtn = $("mapBtn");
  var soundBtn = $("sound");

  $("title").textContent = "Happy Birthday, " + CONFIG.name;
  document.title = "Happy Birthday, " + CONFIG.name;

  // ---- sound (tiny synth, no files) ----
  var MUTE_KEY = CONFIG.storageKey + ".mute";
  var muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === "1"; } catch (e) {}
  var audio = null;

  function paintSound() {
    soundBtn.textContent = muted ? "🔇" : "🔊";
    soundBtn.setAttribute("aria-pressed", muted ? "true" : "false");
    soundBtn.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
  }
  paintSound();
  soundBtn.addEventListener("click", function () {
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (e) {}
    paintSound();
    if (!muted) sfx.ding(2);
  });

  function getCtx() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { audio = new AC(); } catch (e) { return null; }
    }
    if (audio.state === "suspended") audio.resume();
    return audio;
  }
  function tone(freq, delay, dur, vol, type) {
    var c = getCtx();
    if (!c) return;
    var t = c.currentTime + delay;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  var SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
  var sfx = {
    ding: function (i) { if (!muted) tone(SCALE[(i || 0) % SCALE.length], 0, 0.28, 0.06, "sine"); },
    unlock: function () {
      if (muted) return;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, k) { tone(f, k * 0.11, 0.4, 0.07, "triangle"); });
    }
  };

  // ---- background: drifting emoji ----
  var floatList = DEFAULT_FLOATS, floatTimer = null;
  function spawnFloater() {
    if (document.hidden) return;
    var box = $("floaters");
    if (box.children.length >= 12) return;
    var n = el("span", "floater");
    n.textContent = floatList[Math.floor(Math.random() * floatList.length)];
    n.style.left = (Math.random() * 100) + "%";
    n.style.setProperty("--s", (18 + Math.random() * 22).toFixed(0) + "px");
    n.style.setProperty("--d", (12 + Math.random() * 10).toFixed(1) + "s");
    n.style.setProperty("--dx", (Math.random() * 120 - 60).toFixed(0) + "px");
    n.style.setProperty("--rot", (Math.random() * 60 - 30).toFixed(0) + "deg");
    n.addEventListener("animationend", function () { n.remove(); });
    box.appendChild(n);
  }
  function setFloaters(list) {
    floatList = list;
    if (reduce || floatTimer) return;
    floatTimer = setInterval(spawnFloater, 1000);
    spawnFloater();
  }

  function theme(t) {
    var root = document.documentElement.style;
    root.setProperty("--accent", t.accent);
    root.setProperty("--tint", t.tint);
    var fi = CHAPTERS.indexOf(t);
    setFloaters(fi >= 0 ? FLOATS[fi] : DEFAULT_FLOATS);
  }

  // ---- confetti + tap sparkles ----
  function confetti(x, y, count) {
    if (reduce) return;
    var colors = ["#ff7a59", "#e8567f", "#a06cd5", "#f59e0b", "#2f9e78", "#3b82f6"];
    for (var k = 0; k < count; k++) {
      var s = el("span", "confetti");
      s.style.left = x + "px";
      s.style.top = y + "px";
      s.style.setProperty("--x", (Math.random() * 360 - 180).toFixed(0) + "px");
      s.style.setProperty("--y", (Math.random() * 300 - 120).toFixed(0) + "px");
      s.style.setProperty("--r", (Math.random() * 720 - 360).toFixed(0) + "deg");
      s.style.setProperty("--w", (6 + Math.random() * 6).toFixed(0) + "px");
      s.style.setProperty("--h", (10 + Math.random() * 8).toFixed(0) + "px");
      s.style.setProperty("--d", (1100 + Math.random() * 900).toFixed(0) + "ms");
      s.style.setProperty("--c", colors[Math.floor(Math.random() * colors.length)]);
      document.body.appendChild(s);
      (function (n) { setTimeout(function () { n.remove(); }, 2100); })(s);
    }
  }
  function confettiAt(node, count) {
    var r = node.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, count);
  }

  function sparkle(x, y) {
    for (var k = 0; k < 6; k++) {
      var s = el("span", "spark");
      s.textContent = "✦";
      s.style.left = x + "px";
      s.style.top = y + "px";
      var ang = (Math.PI * 2 * k) / 6 + Math.random() * 0.6;
      var dist = 26 + Math.random() * 26;
      s.style.setProperty("--x", (Math.cos(ang) * dist).toFixed(0) + "px");
      s.style.setProperty("--y", (Math.sin(ang) * dist).toFixed(0) + "px");
      s.style.setProperty("--s", (10 + Math.random() * 10).toFixed(0) + "px");
      document.body.appendChild(s);
      (function (n) { setTimeout(function () { n.remove(); }, 700); })(s);
    }
  }
  document.addEventListener("pointerdown", function (e) {
    if (reduce) return;
    if (e.target.closest && e.target.closest(".catch-field, input")) return;
    sparkle(e.clientX, e.clientY);
  }, { passive: true });

  // ---- screen switching ----
  var cleanup = null, skipTimer = null, finishTimer = null;

  function stopGame() {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    clearTimeout(skipTimer);
    clearTimeout(finishTimer);
    gameArea.innerHTML = "";
  }

  function showScreen(name) {
    stopGame();
    if (finaleCleanup) { try { finaleCleanup(); } catch (e) {} finaleCleanup = null; }
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    window.scrollTo(0, 0);
  }

  // ---- the winding trail ----
  var popIdx = null, lastK = 0;

  function firstLocked() {
    var k = 0;
    while (k < CHAPTERS.length && won[k]) k++;
    return k;
  }

  function buildTrail(k) {
    lastK = k;
    trail.innerHTML = "";
    var cards = CHAPTERS.concat([LETTER_CARD, FINALE_CARD]);
    var total = cards.length;
    var W = trail.clientWidth || 340;
    var H = NODE_Y0 + STEP * (total - 1) + NODE_R * 2 + 70;
    trail.style.height = H + "px";

    var pts = cards.map(function (c, i) {
      return { x: XS[i] * W, y: NODE_Y0 + STEP * i + NODE_R };
    });
    function seg(i) {
      var a = pts[i], b = pts[i + 1], my = (a.y + b.y) / 2;
      return "M" + a.x + " " + a.y + " C" + a.x + " " + my + " " + b.x + " " + my + " " + b.x + " " + b.y;
    }

    var svg = svgEl("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    trail.appendChild(svg);
    for (var i = 0; i < total - 1; i++) {
      svg.appendChild(svgEl("path", { d: seg(i), "class": "base" }));
    }
    for (var j = 0; j < total - 1 && j < k; j++) {
      var p = svgEl("path", { d: seg(j), "class": "walked" });
      p.style.stroke = cards[j].accent;
      svg.appendChild(p);
      var len = p.getTotalLength();
      p.style.setProperty("--len", len);
      p.style.animationDelay = (j * 0.25) + "s";
    }

    cards.forEach(function (c, idx) {
      var isLetter = idx === CHAPTERS.length;
      var isFinale = idx === CHAPTERS.length + 1;
      var allWon = won[CHAPTERS.length - 1];
      var state = isFinale
        ? (!allWon ? "locked" : finaleIsDone() ? "done" : "next")
        : isLetter
          ? (allWon ? "done" : "locked")
          : (won[idx] ? "done" : (idx === 0 || won[idx - 1]) ? "next" : "locked");

      var stop = el("div", "stop");
      stop.style.left = pts[idx].x + "px";
      stop.style.top = (NODE_Y0 + STEP * idx) + "px";

      var b = el("button", "node " + state);
      b.type = "button";
      b.style.setProperty("--ta", c.accent);
      b.style.setProperty("--tt", c.tint);
      b.textContent = state === "locked" ? "🔒" : c.emoji;
      if (idx === popIdx && !reduce) b.classList.add("unlockpop");

      var lab = el("span", "n-label");
      var t = el("span", "n-title"); t.textContent = c.title;
      var s = el("span", "n-sub");
      s.textContent = state === "locked" ? "Locked"
        : state === "next" ? (isFinale ? "Make a wish" : "Tap to play")
        : (isFinale ? "See your wish" : "Read again");
      lab.appendChild(t); lab.appendChild(s);

      if (state === "locked") {
        b.disabled = true;
        b.setAttribute("aria-label", c.title + ", locked");
      } else {
        b.setAttribute("aria-label", c.title + (state === "next" ? ", play to unlock" : ", read"));
        b.addEventListener("click", function () {
          if (isFinale) startFinale(false);
          else if (isLetter) openLetter();
          else if (won[idx]) openChapter(idx);
          else playChapter(idx);
        });
      }
      stop.appendChild(b); stop.appendChild(lab);
      trail.appendChild(stop);
    });
    popIdx = null;

    var wk = el("div", "walker");
    wk.textContent = "🎈";
    wk.setAttribute("aria-hidden", "true");
    wk.style.left = pts[k].x + "px";
    wk.style.top = (pts[k].y - NODE_R - 4) + "px";
    trail.appendChild(wk);
    return wk;
  }

  function goMap() {
    theme(DEFAULT_THEME);
    showScreen("map");
    var k = firstLocked();
    var count = won.filter(Boolean).length;
    mapSub.textContent = count === 0
      ? "Play a tiny game to open each one."
      : count + " of " + CHAPTERS.length + " unlocked";
    var wk = buildTrail(k);
    if (k > 1) {
      setTimeout(function () {
        wk.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      }, 150);
    }
  }

  var resizeT = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      if (!screens.map.hidden) buildTrail(lastK);
    }, 200);
  });

  // ---- game runner ----
  var curIdx = 0, misses = 0, finished = false, skipAfter = 3, previewMode = false;

  var api = {
    status: function (t) { gameStatus.textContent = t; },
    miss: function () {
      misses++;
      if (misses >= skipAfter) skipBtn.hidden = false;
    },
    win: function () { finish(true); }
  };

  function finish(celebrate) {
    if (finished) return;
    finished = true;
    clearTimeout(skipTimer);
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    if (!previewMode) {
      won[curIdx] = true;
      popIdx = curIdx + 1;
      save();
    }
    gameStatus.textContent = previewMode ? "Preview done. Nothing was changed 🔓" : "Chapter unlocked 🔓";
    skipBtn.hidden = true;

    var ov = el("div", "unlock");
    var lk = el("span", "lock");
    lk.textContent = "🔒";
    ov.appendChild(lk);
    gameArea.appendChild(ov);
    setTimeout(function () {
      lk.textContent = "🔓";
      lk.classList.add("open");
      sfx.unlock();
      if (celebrate) confettiAt(ov, 60);
    }, reduce ? 0 : 600);
    finishTimer = setTimeout(function () {
      if (previewMode) goMap(); else openChapter(curIdx);
    }, reduce ? 900 : 1900);
  }

  function playChapter(idx, preview) {
    var g = GAMES[idx], ch = CHAPTERS[idx];
    curIdx = idx;
    previewMode = !!preview;
    theme(ch);
    showScreen("game");
    gameLabel.textContent = ch.sub + " · " + ch.title + (previewMode ? " · preview" : "");
    gameTitle.textContent = g.title;
    gameHint.textContent = g.hint;
    gameStatus.textContent = "";
    skipBtn.hidden = true;
    misses = 0;
    finished = false;
    skipAfter = g.skipAfter || 3;
    skipTimer = setTimeout(function () { skipBtn.hidden = false; }, SKIP_AFTER_MS);
    cleanup = g.start(gameArea, api);
  }

  gameBack.addEventListener("click", goMap);
  skipBtn.addEventListener("click", function () { finish(false); });

  // ---- games ----
  function memoryGame(area, a) {
    var icons = ["🧸", "🚲", "🍦", "🖍️", "🪁", "🎂"];
    var deck = shuffle(icons.concat(icons));
    var grid = el("div", "mem-grid");
    var first = null, lock = false, matched = 0, timers = [];
    a.status("0 of " + icons.length + " pairs");

    deck.forEach(function (ic) {
      var b = el("button", "mem-card");
      b.type = "button";
      b.setAttribute("aria-label", "Hidden card");
      var backFace = el("span", "face back"); backFace.textContent = "?";
      var front = el("span", "face front"); front.textContent = ic;
      b.appendChild(backFace); b.appendChild(front);
      b.dataset.ic = ic;
      b.addEventListener("click", function () {
        if (lock || b.classList.contains("up")) return;
        b.classList.add("up");
        if (!first) { first = b; return; }
        var f = first; first = null;
        if (f.dataset.ic === b.dataset.ic) {
          f.classList.add("done"); b.classList.add("done");
          matched++;
          sfx.ding(matched);
          a.status(matched + " of " + icons.length + " pairs");
          if (matched === icons.length) a.win();
        } else {
          lock = true;
          a.miss();
          timers.push(setTimeout(function () {
            f.classList.remove("up"); b.classList.remove("up");
            lock = false;
          }, 700));
        }
      });
      grid.appendChild(b);
    });
    area.appendChild(grid);
    return function () { timers.forEach(clearTimeout); };
  }

  function phoneGame(area, a) {
    var field = el("div", "phone-field");
    area.appendChild(field);
    var target = 10, got = 0, alive = 0, timers = [];
    a.status("Picked up 0 of " + target);

    function spawn() {
      if (alive >= 3 || got >= target) return;
      var b = el("button", "phone");
      b.type = "button";
      b.textContent = "📱";
      b.setAttribute("aria-label", "Ringing phone");
      var w = Math.max(field.clientWidth - 64, 0), h = Math.max(field.clientHeight - 64, 0);
      b.style.left = Math.round(Math.random() * w) + "px";
      b.style.top = Math.round(Math.random() * h) + "px";
      field.appendChild(b);
      alive++;
      var gone = false;
      b.addEventListener("click", function () {
        if (gone) return;
        gone = true; alive--; got++;
        b.classList.add("hit");
        b.textContent = "💬";
        sfx.ding(got);
        a.status("Picked up " + got + " of " + target);
        timers.push(setTimeout(function () { b.remove(); }, 350));
        if (got >= target) a.win();
      });
      timers.push(setTimeout(function () {
        if (gone) return;
        gone = true; alive--; b.remove();
      }, 2200));
    }

    var iv = setInterval(spawn, 650);
    spawn();
    return function () { clearInterval(iv); timers.forEach(clearTimeout); };
  }

  function heartGame(area, a) {
    var field = el("div", "catch-field");
    var basket = el("div", "basket");
    basket.textContent = "🧺";
    field.appendChild(basket);
    area.appendChild(field);

    var target = 15, got = 0, bx = 0.5, hearts = [], last = 0, spawnIn = 0.3, raf = 0, running = true;
    a.status("Caught 0 of " + target);

    function place() { basket.style.left = (bx * 100) + "%"; }
    function setX(clientX) {
      var r = field.getBoundingClientRect();
      bx = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      place();
    }
    function onMove(e) { setX(e.clientX); }
    function onKey(e) {
      if (e.key === "ArrowLeft") { bx = Math.max(0, bx - 0.08); place(); }
      if (e.key === "ArrowRight") { bx = Math.min(1, bx + 0.08); place(); }
    }
    field.addEventListener("pointermove", onMove);
    field.addEventListener("pointerdown", onMove);
    document.addEventListener("keydown", onKey);
    place();

    function spawn() {
      var n = el("span", "heart");
      n.textContent = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];
      var h = { node: n, x: 0.08 + Math.random() * 0.84, y: -30, v: 130 + Math.random() * 70 };
      n.style.left = (h.x * 100) + "%";
      field.appendChild(n);
      hearts.push(h);
    }

    function tick(ts) {
      if (!running) return;
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      spawnIn -= dt;
      if (spawnIn <= 0 && hearts.length < 6) { spawn(); spawnIn = 0.55 + Math.random() * 0.35; }
      var H = field.clientHeight, W = field.clientWidth;
      for (var k = hearts.length - 1; k >= 0; k--) {
        var h = hearts[k];
        h.y += h.v * dt;
        h.node.style.transform = "translate(-50%," + h.y + "px)";
        var caught = h.y >= H - 76 && h.y <= H - 14 && Math.abs(h.x - bx) * W < 52;
        if (caught) {
          h.node.remove(); hearts.splice(k, 1); got++;
          sfx.ding(got);
          a.status("Caught " + got + " of " + target);
          if (got >= target) { running = false; a.win(); return; }
        } else if (h.y > H) {
          h.node.remove(); hearts.splice(k, 1);
        }
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    return function () {
      running = false;
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
    };
  }

  function quizGame(area, a) {
    var box = el("div", "quiz");
    area.appendChild(box);
    var idx = 0, timers = [];

    function show() {
      box.innerHTML = "";
      var q = QUIZ[idx];
      a.status("Question " + (idx + 1) + " of " + QUIZ.length);
      var p = el("p", "quiz-q"); p.textContent = q.q;
      var react = el("p", "quiz-react"); react.setAttribute("aria-live", "polite");
      var list = el("div", "quiz-opts");
      var answered = false;
      q.options.forEach(function (o) {
        var b = el("button", "opt");
        b.type = "button";
        b.textContent = o.t;
        b.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          b.classList.add("picked");
          react.textContent = o.r;
          sfx.ding(o.best ? 4 : 1);
          confettiAt(b, o.best ? 28 : 8);
          timers.push(setTimeout(function () {
            idx++;
            if (idx < QUIZ.length) show(); else a.win();
          }, 1700));
        });
        list.appendChild(b);
      });
      box.appendChild(p); box.appendChild(list); box.appendChild(react);
    }
    show();
    return function () { timers.forEach(clearTimeout); };
  }

  function seedGame(area, a) {
    var stages = [
      { at: 0, e: "🌰", line: "Tap to water the seed." },
      { at: 3, e: "🌱", line: SEED_LINES[0] },
      { at: 6, e: "🌿", line: SEED_LINES[1] },
      { at: 8, e: "🪴", line: SEED_LINES[2] },
      { at: 10, e: "🌷", line: SEED_LINES[3] }
    ];
    var target = 10, taps = 0, stage = 0, timers = [];
    var wrap = el("div", "seed");
    var plant = el("div", "plant"); plant.textContent = stages[0].e; plant.setAttribute("aria-hidden", "true");
    var line = el("p", "seed-line"); line.textContent = stages[0].line; line.setAttribute("aria-live", "polite");
    var btn = el("button", "btn"); btn.type = "button"; btn.textContent = "💧 Water";
    wrap.appendChild(plant); wrap.appendChild(line); wrap.appendChild(btn);
    area.appendChild(wrap);
    a.status("Watered 0 of " + target);

    btn.addEventListener("click", function () {
      if (taps >= target) return;
      taps++;
      sfx.ding(taps - 1);
      a.status("Watered " + taps + " of " + target);
      if (!reduce) {
        var d = el("span", "drop"); d.textContent = "💧";
        wrap.appendChild(d);
        timers.push(setTimeout(function () { d.remove(); }, 650));
      }
      plant.style.transform = "scale(" + (1 + taps * 0.035) + ")";
      var s = stage;
      while (s + 1 < stages.length && taps >= stages[s + 1].at) s++;
      if (s !== stage) {
        stage = s;
        plant.textContent = stages[s].e;
        line.textContent = stages[s].line;
        plant.classList.remove("pop"); void plant.offsetWidth;
        if (!reduce) plant.classList.add("pop");
      }
      if (taps >= target) { btn.disabled = true; timers.push(setTimeout(a.win, 700)); }
    });
    return function () { timers.forEach(clearTimeout); };
  }

  function codeGame(area, a) {
    var wrap = el("div", "code");
    var q = el("p", "code-q"); q.textContent = CODE.question;
    var input = el("input"); input.type = "text"; input.autocomplete = "off";
    input.setAttribute("autocapitalize", "none"); input.setAttribute("autocorrect", "off");
    input.spellcheck = false; input.setAttribute("aria-label", "Secret word");
    var btn = el("button", "btn"); btn.type = "button"; btn.textContent = "Unlock";
    var msg = el("p", "code-msg"); msg.setAttribute("aria-live", "polite");
    var hint = el("p", "code-hint"); hint.textContent = "Hint: " + CODE.hint; hint.hidden = true;
    wrap.appendChild(q); wrap.appendChild(input); wrap.appendChild(btn); wrap.appendChild(msg); wrap.appendChild(hint);
    area.appendChild(wrap);
    var wrong = 0;

    function submit() {
      var v = input.value.trim().toLowerCase().replace(/\s+/g, " ");
      if (!v) return;
      if (v === CHEAT) { unlockAll(); return; }
      var ok = CODE.answers.some(function (x) { return x.toLowerCase() === v; });
      if (ok) { msg.textContent = "Yes! That's the one."; a.win(); return; }
      wrong++;
      a.miss();
      msg.textContent = "Not quite. Try again!";
      wrap.classList.remove("shake"); void wrap.offsetWidth;
      if (!reduce) wrap.classList.add("shake");
      if (wrong >= 2) hint.hidden = false;
    }
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });
    return function () {};
  }

  var GAMES = [
    { title: "Match the memories", hint: "Flip the cards and find every pair.", skipAfter: 10, start: memoryGame },
    { title: "Pick up the phone", hint: "Tap each ringing phone before it stops.", skipAfter: 3, start: phoneGame },
    { title: "Catch the hearts", hint: "Slide your finger to move the basket.", skipAfter: 3, start: heartGame },
    { title: "How well do you know you?", hint: "Go with your gut.", skipAfter: 3, start: quizGame },
    { title: "Grow the seedling", hint: "Tap the button to water it.", skipAfter: 3, start: seedGame },
    { title: "The secret word", hint: "Only the two of us would know this one.", skipAfter: 3, start: codeGame }
  ];

  // ---- story ----
  var offsets = [], run = 0;
  CHAPTERS.forEach(function (ch) { offsets.push(run); run += ch.reasons.length; });
  var totalReasons = run;

  var slides = [], i = 0;

  function slidesFor(idx) {
    var ch = CHAPTERS[idx];
    var list = [{ type: "chapter", ch: ch }];
    ch.reasons.forEach(function (r, k) {
      list.push({ type: "reason", ch: ch, text: r, n: offsets[idx] + k + 1 });
    });
    return list;
  }

  function openChapter(idx) {
    slides = slidesFor(idx);
    i = 0;
    showScreen("story");
    render();
  }
  function openLetter() {
    slides = [{ type: "letter", ch: CHAPTERS[CHAPTERS.length - 1] }];
    i = 0;
    showScreen("story");
    render();
  }

  // Words fade in one after another, so it reads like someone saying it to her.
  function revealWords(node, str) {
    node.textContent = "";
    var words = str.split(" ");
    words.forEach(function (w, k) {
      var s = el("span", "w");
      s.textContent = w;
      if (!reduce) s.style.animationDelay = (120 + k * 60) + "ms";
      node.appendChild(s);
      if (k < words.length - 1) node.appendChild(document.createTextNode(" "));
    });
  }

  function render() {
    var s = slides[i];
    theme(s.ch);
    card.classList.remove("swap", "is-chapter", "is-letter");
    void card.offsetWidth;
    if (!reduce) card.classList.add("swap");
    letterEl.hidden = true;
    letterEl.innerHTML = "";
    emoji.hidden = false;
    small.hidden = false;

    if (s.type === "chapter") {
      card.classList.add("is-chapter");
      emoji.textContent = s.ch.emoji;
      small.textContent = s.ch.intro;
      text.textContent = s.ch.title;
      label.textContent = s.ch.sub + " of " + CHAPTERS.length;
    } else if (s.type === "reason") {
      emoji.hidden = true;
      small.textContent = "Reason " + s.n + " of " + totalReasons;
      revealWords(text, s.text);
      label.textContent = s.ch.title;
    } else {
      card.classList.add("is-letter");
      emoji.textContent = "💌";
      small.hidden = true;
      text.textContent = "Dear " + CONFIG.name + ",";
      LETTER.forEach(function (p, k) {
        var el2 = el("p");
        el2.textContent = p;
        if (!reduce) el2.style.animationDelay = (500 + k * 700) + "ms";
        letterEl.appendChild(el2);
      });
      var sign = el("p", "sign");
      sign.textContent = "Love, " + CONFIG.from;
      if (!reduce) sign.style.animationDelay = (500 + LETTER.length * 700) + "ms";
      letterEl.appendChild(sign);
      letterEl.hidden = false;
      label.textContent = "One last thing";
    }

    var lastSlide = i === slides.length - 1;
    bar.style.width = (slides.length > 1 ? i / (slides.length - 1) * 100 : 100) + "%";
    back.disabled = i === 0;
    back.hidden = slides.length === 1;
    next.textContent = lastSlide ? (s.type === "letter" ? "One last thing 🎂" : "Back to the map") : "Next";
    tip.hidden = slides.length === 1;

    if (s.type === "chapter" || s.type === "letter") {
      var r = card.getBoundingClientRect();
      confetti(r.left + r.width / 2, r.top + 40, s.type === "letter" ? 60 : 24);
      sfx.unlock();
    }
  }

  function go(d) {
    var n = i + d;
    if (n < 0 || n >= slides.length) return;
    i = n;
    render();
  }

  next.addEventListener("click", function () {
    if (i === slides.length - 1) {
      if (slides[i].type === "letter") startFinale(false); else goMap();
    } else go(1);
  });
  back.addEventListener("click", function () { go(-1); });
  mapBtn.addEventListener("click", goMap);

  document.addEventListener("keydown", function (e) {
    if (screens.story.hidden) return;
    if (e.key === "ArrowRight") { if (i < slides.length - 1) go(1); }
    if (e.key === "ArrowLeft") go(-1);
  });

  var sx = null;
  card.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  card.addEventListener("touchend", function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx;
    sx = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ---- finale: her own reason, blow out the cake, pick a wish slice ----
  var FINALE_KEY = CONFIG.storageKey + ".finale";
  var finaleCleanup = null, finaleRun = 0, finalePreview = false;
  var fState = { reason: "", slice: null };
  var fTimers = [], micStop = null, fBlown = false, fPicked = null;

  var fReason = $("fReason"), fCakeStep = $("fCake"), fDone = $("fDone");
  var fReasonTitle = $("fReasonTitle"), fReasonPrompt = $("fReasonPrompt"), fReasonInput = $("fReasonInput");
  var fCount = $("fCount"), fReasonGo = $("fReasonGo"), fReasonSkip = $("fReasonSkip");
  var fCakeTitle = $("fCakeTitle"), fCakeHint = $("fCakeHint"), fStage = $("fStage");
  var fCakeBtn = $("fCakeBtn"), fCanvas = $("fCanvas"), fA11y = $("fA11y"), fStatus = $("fStatus"), fMic = $("fMic"), fTap = $("fTap");
  var fReasonCard = $("fReasonCard"), fDoneNum = $("fDoneNum"), fDoneReason = $("fDoneReason");
  var fWishEmoji = $("fWishEmoji"), fWishTitle = $("fWishTitle"), fWishNote = $("fWishNote"), fRedeem = $("fRedeem");
  var fPreviewNote = $("fPreviewNote"), fBackMap = $("fBackMap"), fShare = $("fShare"), fShareMsg = $("fShareMsg");

  function loadFinale() {
    try {
      var raw = localStorage.getItem(FINALE_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === "object") {
          return {
            reason: typeof o.reason === "string" ? o.reason : "",
            slice: (typeof o.slice === "number" && o.slice >= 0 && o.slice < WISHES.length) ? o.slice : null
          };
        }
      }
    } catch (e) {}
    return null;
  }
  function saveFinale() {
    if (finalePreview) return;
    try { localStorage.setItem(FINALE_KEY, JSON.stringify(fState)); } catch (e) {}
  }
  function finaleIsDone() {
    var s = loadFinale();
    return !!(s && s.slice !== null);
  }

  function later(ms, fn) { fTimers.push(setTimeout(fn, ms)); }
  function showStep(node) {
    [fReason, fCakeStep, fDone].forEach(function (n) { n.hidden = n !== node; });
    window.scrollTo(0, 0);
  }

  function startFinale(preview) {
    finalePreview = !!preview;
    theme(FINALE_CARD);
    showScreen("finale");
    var saved = finalePreview ? null : loadFinale();
    fState = saved || { reason: "", slice: null };
    fTimers = [];
    finaleCleanup = function () {
      finaleRun++;
      stopScene();
      fTimers.forEach(clearTimeout);
      fTimers = [];
      if (micStop) { micStop(); micStop = null; }
    };
    if (saved && saved.slice !== null) showDone();
    else if (saved && saved.reason) stepCake();
    else stepReason();
  }

  // a: her own reason
  function updateCount() {
    var n = fReasonInput.value.length;
    fCount.textContent = n + " / " + fReasonInput.maxLength;
    fReasonGo.disabled = fReasonInput.value.trim().length < 3;
  }
  function stepReason() {
    showStep(fReason);
    fReasonTitle.textContent = FINALE.reasonTitle;
    fReasonPrompt.textContent = FINALE.reasonPrompt;
    fReasonInput.value = fState.reason || "";
    updateCount();
  }
  fReasonInput.addEventListener("input", updateCount);
  fReasonGo.addEventListener("click", function () {
    var v = fReasonInput.value.trim();
    if (v.length < 3) return;
    fState.reason = v;
    saveFinale();
    sfx.ding(4);
    confettiAt(fReasonGo, 24);
    stepCake();
  });
  fReasonSkip.addEventListener("click", function () {
    fState.reason = "";
    stepCake();
  });

  // b + c: ONE continuous shot. A small 3D cake is drawn on a canvas. The camera starts low in front
  // of the lit candles, then glides up and around to look down on the cut cake, so there is no cut.
  var CAKE = { R: 100, PR: 126, H: 52, T: 9, CH: 32 };
  var BANDS = [
    { h: 12, c: "#f1c58f" }, { h: 4, c: "#fff6ee" }, { h: 12, c: "#f1c58f" },
    { h: 4, c: "#fff6ee" }, { h: 12, c: "#f1c58f" }, { h: 8, c: "#ffb3c6" }
  ];
  var PHI0 = 14 * Math.PI / 180, PHI1 = 70 * Math.PI / 180, YAW0 = -0.55;
  var MOVE_MS = 2600, MOVE_DELAY = 800;
  var CANDLES = [
    { x: -30, y: 4, c: "#a78bfa" }, { x: 0, y: -16, c: "#ff7a59" }, { x: 30, y: 4, c: "#a78bfa" }
  ];
  var SPRINKLE = ["#ff7a59", "#a06cd5", "#3b82f6", "#2f9e78", "#f59e0b", "#ffffff"];
  var BG_FADE = [255, 238, 243];
  var cake3d = null;

  function hexRGB(h) {
    var n = parseInt(h.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  // darken or lighten a hex color (shade) and wash it toward the background (fade)
  function mixTone(hex, shade, fade) {
    var c = hexRGB(hex), out = [], k;
    for (k = 0; k < 3; k++) {
      var v = Math.min(255, c[k] * shade);
      out.push(Math.round(v + (BG_FADE[k] - v) * fade));
    }
    return "rgb(" + out.join(",") + ")";
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function quad(ctx, a, b, c, d, fill) {
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]);
    ctx.closePath();
    ctx.fillStyle = fill; ctx.fill();
    ctx.strokeStyle = fill; ctx.lineWidth = 0.8; ctx.stroke();
  }

  function stopScene() {
    if (cake3d) { cancelAnimationFrame(cake3d.raf); cake3d = null; }
  }

  function fitScene(sc) {
    var size = fStage.clientWidth || 330;
    sc.dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    sc.k = size / 330;
    fCanvas.width = Math.round(size * sc.dpr);
    fCanvas.height = Math.round(size * sc.dpr);
  }

  function startScene() {
    stopScene();
    var N = WISHES.length;
    var sc = {
      N: N, k: 1, dpr: 1, mode: "lit", lit: true, phi: PHI0, zoom: 1, yaw: YAW0,
      flame: 1, blow: 0, smokeLeft: 0, smokeAcc: 0, puffs: [], moveStart: 0, titled: false, labelA: 0,
      hover: -1, focus: -1, picked: -1, pickT: 0, emoji: "", off: [], lift: [], deco: [],
      now: 0, last: 0, raf: 0
    };
    for (var i = 0; i < N; i++) {
      sc.off.push(0); sc.lift.push(0);
      var rnd = rng(i * 977 + 13), spr = [];
      for (var s = 0; s < 9; s++) {
        spr.push({ f: 0.14 + rnd() * 0.72, r: 0.22 + rnd() * 0.62, rot: rnd() * Math.PI, c: SPRINKLE[Math.floor(rnd() * SPRINKLE.length)] });
      }
      sc.deco.push(spr);
    }
    cake3d = sc;
    fitScene(sc);
    fCanvas.style.cursor = "pointer";
    sc.raf = requestAnimationFrame(frame);
  }

  function frame(ts) {
    var sc = cake3d;
    if (!sc) return;
    var dt = sc.last ? Math.min(0.05, (ts - sc.last) / 1000) : 0.016;
    sc.last = ts; sc.now = ts;
    updateScene(sc, dt);
    drawScene(sc);
    sc.raf = requestAnimationFrame(frame);
  }

  function updateScene(sc, dt) {
    var N = sc.N, i, p;

    if (!sc.lit) sc.flame = Math.max(0, sc.flame - dt * 3.2);

    if (sc.smokeLeft > 0) {
      sc.smokeAcc += dt; sc.smokeLeft -= dt;
      while (sc.smokeAcc > 0.09) {
        sc.smokeAcc -= 0.09;
        CANDLES.forEach(function (c) {
          sc.puffs.push({
            x: c.x + (Math.random() - 0.5) * 3, y: c.y, z: CAKE.H + CAKE.CH + 4,
            vx: (Math.random() - 0.5) * 8, vz: 22 + Math.random() * 14,
            age: 0, life: 1.5 + Math.random() * 0.6, size: 2.5
          });
        });
      }
    }
    for (i = sc.puffs.length - 1; i >= 0; i--) {
      p = sc.puffs[i];
      p.age += dt; p.x += p.vx * dt; p.z += p.vz * dt;
      if (p.age >= p.life) sc.puffs.splice(i, 1);
    }

    // the camera: ease from the front view up to a high angle, while the cake turns to face us
    if (sc.mode === "move") {
      var u = Math.min(1, (sc.now - sc.moveStart) / (reduce ? 1 : MOVE_MS));
      var e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      sc.phi = PHI0 + (PHI1 - PHI0) * e;
      sc.zoom = 1 + 0.05 * e;
      sc.yaw = YAW0 * (1 - e);
      sc.labelA = Math.max(0, Math.min(1, (u - 0.72) / 0.28));
      if (!sc.titled && u > 0.5) {
        sc.titled = true;
        fCakeTitle.textContent = FINALE.pickTitle;
        fCakeHint.textContent = FINALE.pickNote;
        fStatus.textContent = "";
      }
      if (u >= 1) { sc.mode = "pick"; enterPick(sc); }
    } else if (sc.mode === "pick") {
      sc.phi = PHI1 + (reduce ? 0 : Math.sin(sc.now / 1000) * 0.012);
    } else {
      sc.phi = PHI0 + (reduce ? 0 : Math.sin(sc.now / 1100) * 0.012);
    }

    if (sc.picked >= 0) sc.pickT = Math.min(1, sc.pickT + dt * 2.2);
    for (i = 0; i < N; i++) {
      var tOff = 0, tLift = 0;
      if (sc.mode === "pick") {
        if (i === sc.picked) { tOff = 36; tLift = 14; }
        else if (sc.picked < 0 && (i === sc.hover || i === sc.focus)) { tOff = 9; tLift = 3; }
      }
      var f = Math.min(1, dt * (i === sc.picked ? 6 : 12));
      sc.off[i] += (tOff - sc.off[i]) * f;
      sc.lift[i] += (tLift - sc.lift[i]) * f;
    }
  }

  function drawScene(sc) {
    var ctx = fCanvas.getContext("2d");
    var R = CAKE.R, H = CAKE.H, PR = CAKE.PR, T = CAKE.T, CH = CAKE.CH, N = sc.N;
    var cyw = Math.cos(sc.yaw), syw = Math.sin(sc.yaw);
    var sp = Math.sin(sc.phi), cp = Math.cos(sc.phi), Z = sc.zoom, Hc = H / 2;
    var TAU = Math.PI * 2;
    var i, j, k, m;

    // plan (x, y toward viewer) + height z  ->  screen, after turning the cake by yaw
    function Pj(x, y, z) {
      var rx = x * cyw - y * syw, ry = x * syw + y * cyw;
      return [165 + rx * Z, 165 + (ry * sp - (z - Hc) * cp) * Z];
    }

    ctx.setTransform(sc.dpr * sc.k, 0, 0, sc.dpr * sc.k, 0, 0);
    ctx.clearRect(0, 0, 330, 330);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // ---- the table shadow and the plate ----
    var c0 = Pj(0, 0, -T), g, a0, a1, mid, p;
    ctx.save();
    ctx.translate(c0[0] + 4 * Z, c0[1] + 6 * Z);
    ctx.scale(1, Math.max(sp, 0.16));
    g = ctx.createRadialGradient(0, 0, PR * Z * 0.55, 0, 0, (PR + 18) * Z);
    g.addColorStop(0, "rgba(120,60,70,0.22)");
    g.addColorStop(1, "rgba(120,60,70,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, (PR + 18) * Z, 0, TAU); ctx.fill();
    ctx.restore();

    var pn = 48;
    for (j = 0; j < pn; j++) {
      a0 = TAU * j / pn; a1 = TAU * (j + 1) / pn; mid = (a0 + a1) / 2;
      if (Math.sin(mid + sc.yaw) <= 0) continue;
      quad(ctx, Pj(PR * Math.cos(a0), PR * Math.sin(a0), 0), Pj(PR * Math.cos(a1), PR * Math.sin(a1), 0),
        Pj(PR * Math.cos(a1), PR * Math.sin(a1), -T), Pj(PR * Math.cos(a0), PR * Math.sin(a0), -T),
        mixTone("#e8d0c3", 0.86 + 0.14 * Math.sin(mid + sc.yaw - 0.6), 0));
    }
    var pc = Pj(0, 0, 0);
    ctx.beginPath();
    for (j = 0; j <= pn; j++) {
      p = Pj(PR * Math.cos(TAU * j / pn), PR * Math.sin(TAU * j / pn), 0);
      if (j === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath();
    g = ctx.createRadialGradient(pc[0], pc[1], 2, pc[0], pc[1], PR * Z);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#fbeae1");
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "#e6cdbf"; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath();
    for (j = 0; j <= pn; j++) {
      p = Pj((PR - 12) * Math.cos(TAU * j / pn), (PR - 12) * Math.sin(TAU * j / pn), 0);
      if (j === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
    }
    ctx.closePath();
    ctx.strokeStyle = "rgba(226,200,186,0.75)"; ctx.lineWidth = 1.2; ctx.stroke();

    // soft contact shadow of the cake on the plate
    var cs = Pj(7, 11, 0);
    ctx.save();
    ctx.translate(cs[0], cs[1]);
    ctx.scale(1, Math.max(sp, 0.16));
    g = ctx.createRadialGradient(0, 0, R * Z * 0.6, 0, 0, (R + 12) * Z);
    g.addColorStop(0, "rgba(110,50,60,0.30)");
    g.addColorStop(1, "rgba(110,50,60,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, (R + 12) * Z, 0, TAU); ctx.fill();
    ctx.restore();

    // shadow of the lifted slice on the plate
    if (sc.picked >= 0) {
      var pa0 = -Math.PI / 2 + sc.picked * TAU / N, pa1 = pa0 + TAU / N, pam = (pa0 + pa1) / 2;
      var so = sc.off[sc.picked] * 0.8 + 4;
      ctx.beginPath();
      p = Pj(Math.cos(pam) * so, Math.sin(pam) * so, 0);
      ctx.moveTo(p[0], p[1]);
      for (j = 0; j <= 10; j++) {
        var sa = pa0 + (pa1 - pa0) * j / 10;
        p = Pj(R * Math.cos(sa) + Math.cos(pam) * so, R * Math.sin(sa) + Math.sin(pam) * so, 0);
        ctx.lineTo(p[0], p[1]);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(110,50,60," + (0.2 * sc.pickT).toFixed(3) + ")";
      ctx.fill();
    }

    // ---- the cake, one wedge at a time, back to front ----
    function fadeOf(idx) { return sc.picked < 0 ? 0 : (idx === sc.picked ? 0 : sc.pickT * 0.55); }

    function drawWedge(w) {
      var wa0 = -Math.PI / 2 + w * TAU / N, wa1 = wa0 + TAU / N, wam = (wa0 + wa1) / 2;
      var ox = Math.cos(wam) * sc.off[w], oy = Math.sin(wam) * sc.off[w], zl = sc.lift[w];
      var fade = fadeOf(w);
      var hot = (w === sc.hover || w === sc.focus) && sc.picked < 0;
      function Q(x, y, z) { return Pj(x + ox, y + oy, z + zl); }
      var n = Math.max(5, Math.round((wa1 - wa0) / (Math.PI / 14)));
      var s0, s1, mm, sh, zb, zt, b, e;

      // curved outer wall, in sponge / cream / frosting stripes
      for (j = 0; j < n; j++) {
        s0 = wa0 + (wa1 - wa0) * j / n; s1 = wa0 + (wa1 - wa0) * (j + 1) / n; mm = (s0 + s1) / 2;
        if (Math.sin(mm + sc.yaw) <= 0) continue;
        sh = 0.8 + 0.2 * Math.sin(mm + sc.yaw - 0.6);
        zb = 0;
        for (b = 0; b < BANDS.length; b++) {
          zt = zb + BANDS[b].h;
          quad(ctx, Q(R * Math.cos(s0), R * Math.sin(s0), zt), Q(R * Math.cos(s1), R * Math.sin(s1), zt),
            Q(R * Math.cos(s1), R * Math.sin(s1), zb), Q(R * Math.cos(s0), R * Math.sin(s0), zb),
            mixTone(BANDS[b].c, sh, fade));
          zb = zt;
        }
      }

      // the two cut faces, where you can see the layers inside
      var faces = [[wa1, Math.cos(wa1 + sc.yaw) > 0, 0.9], [wa0, -Math.cos(wa0 + sc.yaw) > 0, 0.72]];
      for (k = 0; k < faces.length; k++) {
        if (!faces[k][1]) continue;
        e = faces[k][0];
        zb = 0;
        for (b = 0; b < BANDS.length; b++) {
          zt = zb + BANDS[b].h;
          quad(ctx, Q(0, 0, zt), Q(R * Math.cos(e), R * Math.sin(e), zt),
            Q(R * Math.cos(e), R * Math.sin(e), zb), Q(0, 0, zb), mixTone(BANDS[b].c, faces[k][2], fade));
          zb = zt;
        }
      }

      // frosting on top
      function topPath() {
        var q = Q(0, 0, H), t;
        ctx.beginPath();
        ctx.moveTo(q[0], q[1]);
        for (t = 0; t <= 12; t++) {
          q = Q(R * Math.cos(wa0 + (wa1 - wa0) * t / 12), R * Math.sin(wa0 + (wa1 - wa0) * t / 12), H);
          ctx.lineTo(q[0], q[1]);
        }
        ctx.closePath();
      }
      var par = w % 2, ct = Q(0, 0, H);
      topPath();
      g = ctx.createRadialGradient(ct[0], ct[1], 4, ct[0], ct[1], R * Z);
      g.addColorStop(0, mixTone(par ? "#ffe9f0" : "#ffdde7", hot ? 1.03 : 1, fade));
      g.addColorStop(1, mixTone(par ? "#ffc9d8" : "#ffb9cd", hot ? 1.03 : 1, fade));
      ctx.fillStyle = g;
      ctx.fill();

      // piped dollops along the rim
      var nd = Math.max(3, Math.round(R * (wa1 - wa0) / 15)), d, dp, dr = 6.2 * Z;
      for (d = 0; d < nd; d++) {
        var da = wa0 + (wa1 - wa0) * (d + 0.5) / nd;
        dp = Q((R - 7) * Math.cos(da), (R - 7) * Math.sin(da), H + 2);
        ctx.fillStyle = "rgba(120,50,70," + (0.14 * (1 - fade)).toFixed(3) + ")";
        ctx.beginPath(); ctx.ellipse(dp[0] + 1.2 * Z, dp[1] + 1.8 * Z, dr, dr * (0.5 + 0.4 * sp), 0, 0, TAU); ctx.fill();
        ctx.fillStyle = mixTone("#fff8fb", 1, fade);
        ctx.beginPath(); ctx.ellipse(dp[0], dp[1], dr, dr * (0.55 + 0.4 * sp), 0, 0, TAU); ctx.fill();
        ctx.fillStyle = mixTone("#ffd3e0", 1, fade);
        ctx.beginPath(); ctx.ellipse(dp[0] - dr * 0.2, dp[1] - dr * 0.15, dr * 0.45, dr * 0.3, 0, 0, TAU); ctx.fill();
      }

      // sprinkles
      ctx.lineWidth = 2.2 * Z;
      for (k = 0; k < sc.deco[w].length; k++) {
        var sd = sc.deco[w][k];
        var sg = wa0 + (wa1 - wa0) * sd.f, sx = R * sd.r * Math.cos(sg), sy = R * sd.r * Math.sin(sg);
        var sa1 = Q(sx, sy, H + 0.5), sa2 = Q(sx + 4.5 * Math.cos(sd.rot), sy + 4.5 * Math.sin(sd.rot), H + 0.5);
        ctx.strokeStyle = mixTone(sd.c, 1, fade);
        ctx.beginPath(); ctx.moveTo(sa1[0], sa1[1]); ctx.lineTo(sa2[0], sa2[1]); ctx.stroke();
      }

      // a strawberry
      var br = 8.5 * Z;
      var bs = Q(R * 0.75 * Math.cos(wam), R * 0.75 * Math.sin(wam), H);
      var bp = Q(R * 0.75 * Math.cos(wam), R * 0.75 * Math.sin(wam), H + 6);
      ctx.fillStyle = "rgba(110,40,55," + (0.22 * (1 - fade)).toFixed(3) + ")";
      ctx.beginPath(); ctx.ellipse(bs[0] + 2 * Z, bs[1] + 2 * Z, br, br * (0.45 + 0.5 * sp), 0, 0, TAU); ctx.fill();
      g = ctx.createRadialGradient(bp[0] - br * 0.3, bp[1] - br * 0.35, 1, bp[0], bp[1], br);
      g.addColorStop(0, mixTone("#ff8b9a", 1, fade));
      g.addColorStop(1, mixTone("#d42b49", 1, fade));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bp[0], bp[1], br, 0, TAU); ctx.fill();
      ctx.fillStyle = mixTone("#3aa66a", 1, fade);
      ctx.beginPath(); ctx.ellipse(bp[0], bp[1] - br * 0.82, br * 0.55, br * 0.24, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255," + (0.7 * (1 - fade)).toFixed(3) + ")";
      ctx.beginPath(); ctx.ellipse(bp[0] - br * 0.35, bp[1] - br * 0.3, br * 0.22, br * 0.13, -0.6, 0, TAU); ctx.fill();

      // the clean cut edges on top, plus the rim highlight
      topPath();
      ctx.strokeStyle = "rgba(255,255,255,0.95)"; ctx.lineWidth = 1.8; ctx.stroke();
      if (sc.focus === w && sc.picked < 0) { topPath(); ctx.strokeStyle = "#3b2430"; ctx.lineWidth = 2.6; ctx.stroke(); }

      // a soft line down the front wall where the cake is cut
      for (k = 0; k < 2; k++) {
        e = k === 0 ? wa0 : wa1;
        if (Math.sin(e + sc.yaw) > 0) {
          var l0 = Q(R * Math.cos(e), R * Math.sin(e), H), l1 = Q(R * Math.cos(e), R * Math.sin(e), 0);
          ctx.strokeStyle = "rgba(120,60,70,0.2)"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(l0[0], l0[1]); ctx.lineTo(l1[0], l1[1]); ctx.stroke();
        }
      }

      // the "?" that hides her wish
      if (sc.labelA > 0 && w !== sc.picked) {
        var lp = Q(R * 0.47 * Math.cos(wam), R * 0.47 * Math.sin(wam), H);
        ctx.save();
        ctx.translate(lp[0], lp[1]);
        ctx.scale(1, 0.55 + 0.45 * sp);
        ctx.globalAlpha = sc.labelA * (1 - fade);
        ctx.font = "700 " + Math.round(30 * Z) + "px Quicksand, 'Trebuchet MS', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.lineWidth = 4; ctx.strokeStyle = "rgba(255,255,255,0.9)";
        ctx.strokeText("?", 0, 0);
        ctx.fillStyle = "#e8567f";
        ctx.fillText("?", 0, 0);
        ctx.restore();
      }
    }

    var order = [];
    for (i = 0; i < N; i++) order.push(i);
    function depth(w) {
      var am = -Math.PI / 2 + (w + 0.5) * TAU / N;
      return Math.sin(am + sc.yaw) * (R * 0.55 + sc.off[w]);
    }
    order.sort(function (x, y) { return depth(x) - depth(y); });
    for (i = 0; i < order.length; i++) drawWedge(order[i]);

    // ---- candles, flames and smoke (the candles stand on the middle of the cake) ----
    var cs2 = CANDLES.map(function (c, idx) { return { c: c, idx: idx, d: c.x * syw + c.y * cyw }; });
    cs2.sort(function (x, y) { return x.d - y.d; });
    cs2.forEach(function (o) {
      var c = o.c, base = Pj(c.x, c.y, H), tip = Pj(c.x, c.y, H + CH);
      ctx.fillStyle = "rgba(100,40,55,0.18)";
      ctx.beginPath(); ctx.ellipse(base[0] + 2 * Z, base[1] + 1.5 * Z, 6 * Z, 6 * Z * (0.4 + 0.5 * sp), 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = mixTone(c.c, 0.92, 0); ctx.lineWidth = 8 * Z;
      ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(tip[0], tip[1]); ctx.stroke();
      ctx.strokeStyle = mixTone(c.c, 1.3, 0); ctx.lineWidth = 2.4 * Z;
      ctx.beginPath(); ctx.moveTo(base[0] - 2 * Z, base[1]); ctx.lineTo(tip[0] - 2 * Z, tip[1]); ctx.stroke();
      ctx.strokeStyle = "#5a3b2e"; ctx.lineWidth = 1.4 * Z;
      ctx.beginPath(); ctx.moveTo(tip[0], tip[1] - 3 * Z); ctx.lineTo(tip[0], tip[1] - 6 * Z); ctx.stroke();

      var f = sc.flame;
      if (f > 0.02) {
        var flick = reduce ? 1 : 1 + 0.07 * Math.sin(sc.now * 0.013 + o.idx * 2.1);
        var gr = ctx.createRadialGradient(tip[0], tip[1] - 11 * Z, 1, tip[0], tip[1] - 11 * Z, 22 * Z * f);
        gr.addColorStop(0, "rgba(255,210,90,0.5)");
        gr.addColorStop(1, "rgba(255,210,90,0)");
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(tip[0], tip[1] - 11 * Z, 22 * Z * f, 0, TAU); ctx.fill();
        ctx.save();
        ctx.translate(tip[0], tip[1] - 5 * Z);
        ctx.transform(1, 0, -sc.blow * 0.7, 1, 0, 0);
        ctx.scale(f * Z, f * Z * flick * (1 - sc.blow * 0.45));
        ctx.beginPath(); ctx.ellipse(0, -9, 4.6, 9.5, 0, 0, TAU); ctx.fillStyle = "#ffb22e"; ctx.fill();
        ctx.beginPath(); ctx.ellipse(0, -7, 2.6, 6, 0, 0, TAU); ctx.fillStyle = "#ffe48a"; ctx.fill();
        ctx.restore();
      }
    });

    sc.puffs.forEach(function (pf) {
      var q = Pj(pf.x, pf.y, pf.z);
      var al = (1 - pf.age / pf.life) * 0.4;
      ctx.fillStyle = "rgba(160,140,146," + al.toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(q[0], q[1], (pf.size + pf.age * 5) * Z, 0, TAU); ctx.fill();
    });

    // ---- her wish pops up above the slice she picked ----
    if (sc.picked >= 0) {
      var wa = -Math.PI / 2 + (sc.picked + 0.5) * TAU / N;
      var ex = Math.cos(wa) * (R * 0.42 + sc.off[sc.picked]), ey = Math.sin(wa) * (R * 0.42 + sc.off[sc.picked]);
      var ep = Pj(ex, ey, H + sc.lift[sc.picked] + 22);
      var pop = sc.pickT < 1 ? 1 + 0.4 * Math.sin(sc.pickT * Math.PI) : 1;
      var bob = reduce ? 0 : Math.sin(sc.now / 380) * 2.5;
      ctx.save();
      ctx.globalAlpha = Math.min(1, sc.pickT * 1.6);
      ctx.translate(ep[0], ep[1] - bob);
      ctx.scale(pop, pop);
      ctx.font = Math.round(40 * Z) + "px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(sc.emoji, 0, 0);
      ctx.restore();
    }
  }

  // which slice is under this point? (works once the camera has settled and the cake faces us)
  function hitSlice(sc, lx, ly) {
    var sp = Math.sin(sc.phi), cp = Math.cos(sc.phi), Z = sc.zoom, c = Math.cos(sc.yaw), s = Math.sin(sc.yaw);
    var rx = (lx - 165) / Z, ry = ((ly - 165) / Z + (CAKE.H / 2) * cp) / sp;
    var x = rx * c + ry * s, y = -rx * s + ry * c;
    var r = Math.sqrt(x * x + y * y);
    if (r > CAKE.R * 1.04 || r < 10) return -1;
    var a = Math.atan2(y, x) + Math.PI / 2;
    a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    return Math.min(sc.N - 1, Math.floor(a / (2 * Math.PI / sc.N)));
  }
  function stagePoint(e) {
    var r = fCanvas.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width * 330, (e.clientY - r.top) / r.height * 330];
  }
  fCanvas.addEventListener("pointermove", function (e) {
    var sc = cake3d;
    if (!sc || sc.mode !== "pick" || sc.picked >= 0) return;
    var p = stagePoint(e);
    sc.hover = hitSlice(sc, p[0], p[1]);
    fCanvas.style.cursor = sc.hover >= 0 ? "pointer" : "default";
  });
  fCanvas.addEventListener("pointerleave", function () { if (cake3d) cake3d.hover = -1; });
  fCanvas.addEventListener("click", function (e) {
    var sc = cake3d;
    if (!sc) return;
    if (sc.mode === "lit") { blowOut(); return; }
    if (sc.mode === "pick" && sc.picked < 0) {
      var p = stagePoint(e), h = hitSlice(sc, p[0], p[1]);
      if (h >= 0) pick(h);
    }
  });
  window.addEventListener("resize", function () { if (cake3d) fitScene(cake3d); });

  function stepCake() {
    showStep(fCakeStep);
    fBlown = false;
    fPicked = null;
    fCakeBtn.disabled = false;
    fCakeTitle.textContent = FINALE.cakeTitle;
    fCakeHint.textContent = FINALE.cakeHint;
    fStatus.textContent = "";
    fMic.hidden = false;
    fMic.disabled = false;
    fTap.hidden = false;
    Array.prototype.forEach.call(fA11y.querySelectorAll(".sr-slice"), function (n) { n.remove(); });
    startScene();
  }

  function startMic() {
    if (fBlown) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      fStatus.textContent = "No mic here. Just tap the cake!";
      return;
    }
    fMic.disabled = true;
    fStatus.textContent = "Allow the mic, then blow!";
    var run = finaleRun;
    navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    }).then(function (stream) {
      function stopTracks() { stream.getTracks().forEach(function (t) { t.stop(); }); }
      if (run !== finaleRun || fBlown) { stopTracks(); return; }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { stopTracks(); fStatus.textContent = "No mic here. Just tap the cake!"; fMic.disabled = false; return; }
      var c = new AC();
      if (c.state === "suspended") c.resume();
      var an = c.createAnalyser();
      an.fftSize = 512;
      c.createMediaStreamSource(stream).connect(an);
      var buf = new Uint8Array(an.fftSize);
      var base = 0, baseN = 0, hold = 0, last = 0, raf = 0, alive = true;

      function stop() {
        alive = false;
        cancelAnimationFrame(raf);
        stopTracks();
        try { c.close(); } catch (e) {}
      }
      micStop = stop;
      fStatus.textContent = "Listening... take a deep breath and blow!";

      function loop(ts) {
        if (!alive) return;
        if (!last) last = ts;
        var dt = Math.min(0.1, (ts - last) / 1000);
        last = ts;
        an.getByteTimeDomainData(buf);
        var sum = 0;
        for (var k = 0; k < buf.length; k++) { var v = (buf[k] - 128) / 128; sum += v * v; }
        var rms = Math.sqrt(sum / buf.length);
        if (baseN < 20) {                       // learn the room's background noise first
          base = (base * baseN + rms) / (baseN + 1);
          baseN++;
        } else {
          var level = Math.min(1, Math.max(0, (rms - base) / 0.25));
          if (cake3d && cake3d.lit) cake3d.blow = level;           // flames lean as she blows
          if (rms > Math.max(base * 2.5, base + 0.06)) hold += dt; else hold = Math.max(0, hold - dt * 0.5);
          if (hold > 0.4) { stop(); micStop = null; blowOut(); return; }
        }
        raf = requestAnimationFrame(loop);
      }
      raf = requestAnimationFrame(loop);
    }).catch(function () {
      if (run !== finaleRun) return;
      fMic.disabled = false;
      fStatus.textContent = "Couldn't use the mic. No worries, just tap the cake!";
    });
  }

  function blowOut() {
    if (fBlown) return;
    fBlown = true;
    if (micStop) { micStop(); micStop = null; }
    var sc = cake3d;
    if (sc) { sc.blow = 0; sc.lit = false; sc.smokeLeft = 1.6; sc.mode = "wait"; }
    fCakeBtn.disabled = true;
    fMic.hidden = true;
    fTap.hidden = true;
    sfx.unlock();
    confettiAt(fStage, 40);
    fStatus.textContent = "Wish made. Now look from above...";
    // let the smoke curl up for a moment, then the camera glides up and over
    later(reduce ? 300 : MOVE_DELAY, function () {
      if (!sc || cake3d !== sc) return;
      sc.mode = "move";
      sc.moveStart = sc.now;
    });
  }

  fMic.addEventListener("click", startMic);
  fTap.addEventListener("click", blowOut);
  fCakeBtn.addEventListener("click", blowOut);

  // keyboard and screen-reader users get a real button per slice
  function enterPick(sc) {
    Array.prototype.forEach.call(fA11y.querySelectorAll(".sr-slice"), function (n) { n.remove(); });
    for (var i = 0; i < sc.N; i++) {
      (function (idx) {
        var b = el("button", "sr-only sr-slice");
        b.type = "button";
        b.textContent = "Slice " + (idx + 1) + " of " + sc.N;
        b.addEventListener("focus", function () { sc.focus = idx; });
        b.addEventListener("blur", function () { if (sc.focus === idx) sc.focus = -1; });
        b.addEventListener("click", function () { pick(idx); });
        fA11y.appendChild(b);
      })(i);
    }
  }

  function pick(i) {
    var sc = cake3d;
    if (!sc || sc.mode !== "pick" || fPicked !== null) return;
    fPicked = i;
    sc.picked = i;
    sc.emoji = WISHES[i].emoji;
    sc.hover = -1;
    sc.focus = -1;
    fState.slice = i;
    saveFinale();
    sfx.unlock();
    Array.prototype.forEach.call(fA11y.querySelectorAll(".sr-slice"), function (n) { n.remove(); });
    fStatus.textContent = "Your wish is coming true...";
    fCanvas.style.cursor = "default";
    confettiAt(fStage, 50);
    later(reduce ? 600 : 1900, showDone);
  }

  // d: her reason and her wish
  function showDone() {
    stopScene();
    showStep(fDone);
    var w = WISHES[fState.slice === null ? 0 : fState.slice];
    if (fState.reason) {
      fReasonCard.hidden = false;
      fDoneNum.textContent = "Reason " + (totalReasons + 1) + " of " + (totalReasons + 1);
      revealWords(fDoneReason, fState.reason);
    } else {
      fReasonCard.hidden = true;
    }
    fWishEmoji.textContent = w.emoji;
    fWishTitle.textContent = w.title;
    fWishNote.textContent = w.note || "";
    fWishNote.hidden = !w.note;
    fRedeem.textContent = FINALE.redeem;
    fShare.textContent = FINALE.shareLabel;
    fPreviewNote.hidden = !finalePreview;
    fShareMsg.textContent = "";
    sfx.unlock();
    confetti(window.innerWidth / 2, window.innerHeight / 3, 70);
  }

  fBackMap.addEventListener("click", goMap);
  fShare.addEventListener("click", function () {
    var w = WISHES[fState.slice === null ? 0 : fState.slice];
    var lines = [];
    if (fState.reason) lines.push("Reason " + (totalReasons + 1) + ": " + fState.reason);
    lines.push("My wish: " + w.title);
    var msg = lines.join("\n");
    if (navigator.share) {
      navigator.share({ text: msg }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(
        function () { fShareMsg.textContent = "Copied! Paste it in a message to me."; },
        function () { fShareMsg.textContent = "Couldn't copy. Screenshot this and send it to me."; }
      );
    } else {
      fShareMsg.textContent = "Screenshot this and send it to me.";
    }
  });

  // ---- intro + reset ----
  cake.addEventListener("click", function () {
    if (cake.classList.contains("out")) return;
    cake.classList.add("out");
    $("introHint").textContent = "Wish made. Happy birthday!";
    sfx.unlock();
    confettiAt(cake, 70);
    setTimeout(goMap, 1500);
  });

  resetBtn.addEventListener("click", function () {
    if (window.confirm("Start over? This locks all the chapters again.")) {
      won = CHAPTERS.map(function () { return false; });
      save();
      try { localStorage.removeItem(FINALE_KEY); } catch (e) {}
      goMap();
    }
  });

  // ---- cheat code: unlocks every chapter and the letter ----
  function unlockAll() {
    won = CHAPTERS.map(function () { return true; });
    save();
    sfx.unlock();
    confetti(window.innerWidth / 2, window.innerHeight / 3, 60);
    goMap();
  }
  var typed = "";
  document.addEventListener("keydown", function (e) {
    if (!e.key || e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-20);
    if (typed.slice(-CHEAT.length) === CHEAT.toLowerCase()) { typed = ""; unlockAll(); return; }
    // Backdoor: type play@1 ... play@6 to try a game, or play@7 for the finale.
    // Nothing is saved and progress is not touched.
    var m = /play@([1-7])$/.exec(typed);
    if (m) {
      typed = "";
      var n = Number(m[1]);
      if (n === 7) startFinale(true); else playChapter(n - 1, true);
    }
  });

  setFloaters(DEFAULT_FLOATS);

  // Returning visitors skip the candles.
  if (won.some(Boolean)) goMap();
})();
