/* ==========================================================================
   js/quotes.js — Quotes, Dimensions, and Episode Recommendations
   ========================================================================== */

(function () {
  'use strict';

  const QUOTES = [
    {
      text: "Wubba Lubba Dub Dub!",
      author: "Rick Sanchez",
      episode: "S01E05"
    },
    {
      text: "Nobody exists on purpose. Nobody belongs anywhere. Everybody's gonna die. Come watch TV.",
      author: "Morty Smith",
      episode: "S01E08"
    },
    {
      text: "Sometimes science is more art than science, Morty. A lot of people don't get that.",
      author: "Rick Sanchez",
      episode: "S01E06"
    },
    {
      text: "To live is to risk it all; otherwise you're just an inert chunk of randomly assembled molecules drifting wherever the universe blows you.",
      author: "Rick Sanchez",
      episode: "S03E02"
    },
    {
      text: "Get your stuff together. Get it all together and put it in a backpack. All your stuff, so it's together.",
      author: "Morty Smith",
      episode: "S02E07"
    },
    {
      text: "I'm sorry, but your opinion means very little to me.",
      author: "Rick Sanchez",
      episode: "S01E01"
    },
    {
      text: "Existence is pain to a Meeseeks, Jerry! And we will do anything to alleviate that pain.",
      author: "Mr. Meeseeks",
      episode: "S01E05"
    },
    {
      text: "Weddings are basically funerals with cake.",
      author: "Rick Sanchez",
      episode: "S02E10"
    },
    {
      text: "Listen, Morty, I hate to break it to you, but what people call 'love' is just a chemical reaction that compels animals to breed.",
      author: "Rick Sanchez",
      episode: "S01E06"
    },
    {
      text: "Show me what you got!",
      author: "Cromulons",
      episode: "S02E05"
    },
    {
      text: "What, so everyone's supposed to sleep every single night now? You realize that nighttime makes up half of all time?",
      author: "Rick Sanchez",
      episode: "S01E01"
    },
    {
      text: "You pass butter.",
      author: "Rick Sanchez",
      episode: "S01E09"
    },
    {
      text: "Having a family doesn't mean that you stop being an individual. You know the best thing you can do for the people that depend on you? Be honest with them, even if it means setting them free.",
      author: "Mr. Meeseeks",
      episode: "S01E05"
    },
    {
      text: "Boom! Big reveal! I turned myself into a pickle! I'm Pickle Rick!",
      author: "Rick Sanchez",
      episode: "S03E03"
    },
    {
      text: "Don't break an arm jerking yourself off, Morty.",
      author: "Rick Sanchez",
      episode: "S02E01"
    },
    {
      text: "In bird culture, this is considered a dick move.",
      author: "Birdperson",
      episode: "S02E10"
    },
    {
      text: "Wait for the ramp, Morty. They love the slow ramp. It really gets their dicks hard.",
      author: "Rick Sanchez",
      episode: "S02E06"
    },
    {
      text: "Planning for failure is even dumber than regular planning.",
      author: "Rick Sanchez",
      episode: "S04E03"
    },
    {
      text: "Every breath I take without your permission raises my self-esteem.",
      author: "Rick Sanchez",
      episode: "S04E09"
    },
    {
      text: "Your boos mean nothing, I've seen what makes you cheer.",
      author: "Rick Sanchez",
      episode: "S04E03"
    },
    {
      text: "The universe is basically an animal. It grazes on the ordinary. It creates infinite idiots just to eat them.",
      author: "Rick Sanchez",
      episode: "S03E09"
    },
    {
      text: "Oh geez, Rick, I don't know if that's a good idea...",
      author: "Morty Smith",
      episode: "S01E02"
    }
  ];

  const DIMENSIONS = [
    {
      code: "C-137",
      name: "Prime Origin Reality",
      note: "Central Finite Curve anchor point. Standard physics and portal gun calibration active.",
      hazard: "Low",
      nebula:
        "radial-gradient(circle at 78% 24%, rgba(57, 255, 20, 0.17), transparent 46%), radial-gradient(circle at 14% 78%, rgba(22, 163, 74, 0.18), transparent 52%)"
    },
    {
      code: "35-C",
      name: "Mega Tree Dimension",
      note: "Lush alien biosphere home to Mega Trees and unstable dimensional customs checkpoints.",
      hazard: "Moderate",
      nebula:
        "radial-gradient(circle at 22% 28%, rgba(163, 230, 53, 0.2), transparent 48%), radial-gradient(circle at 82% 76%, rgba(16, 185, 129, 0.18), transparent 50%)"
    },
    {
      code: "C-500A",
      name: "Interdimensional Cable Prime",
      note: "Timeline where Jerry is a Hollywood superstar and television channels span infinity.",
      hazard: "Low",
      nebula:
        "radial-gradient(circle at 72% 22%, rgba(56, 189, 248, 0.18), transparent 48%), radial-gradient(circle at 20% 80%, rgba(151, 255, 74, 0.15), transparent 50%)"
    },
    {
      code: "J19\u03B67",
      name: "Doofus Rick's Reality",
      note: "Surprisingly wholesome sector known for instant ovenless brownies and friendly locals.",
      hazard: "Low",
      nebula:
        "radial-gradient(circle at 80% 30%, rgba(250, 204, 21, 0.16), transparent 46%), radial-gradient(circle at 18% 72%, rgba(22, 163, 74, 0.16), transparent 50%)"
    },
    {
      code: "C-131",
      name: "Replacement Earth",
      note: "Nearly identical to C-137. Just ignore the fresh graves in the backyard.",
      hazard: "Moderate",
      nebula:
        "radial-gradient(circle at 68% 26%, rgba(74, 222, 128, 0.2), transparent 46%), radial-gradient(circle at 24% 82%, rgba(20, 184, 166, 0.18), transparent 52%)"
    },
    {
      code: "D-99",
      name: "Citadel Border Sector",
      note: "High concentration of alternate Ricks, rogue Mortys, and bureaucratic portal scans.",
      hazard: "High",
      nebula:
        "radial-gradient(circle at 76% 24%, rgba(34, 211, 238, 0.2), transparent 46%), radial-gradient(circle at 12% 76%, rgba(99, 102, 241, 0.2), transparent 52%)"
    },
    {
      code: "K-83",
      name: "Cronenberg Wasteland",
      note: "Flu-season genetic catastrophe zone. Portal jump recommended immediately.",
      hazard: "Extreme",
      nebula:
        "radial-gradient(circle at 78% 24%, rgba(244, 63, 94, 0.22), transparent 46%), radial-gradient(circle at 18% 78%, rgba(168, 85, 247, 0.18), transparent 52%)"
    },
    {
      code: "46'\\",
      name: "Pizza & Phone Universe",
      note: "Sentient pizzas order humans on rotary chairs. Surprisingly decent Wi-Fi.",
      hazard: "Low",
      nebula:
        "radial-gradient(circle at 74% 28%, rgba(251, 146, 60, 0.2), transparent 46%), radial-gradient(circle at 16% 74%, rgba(151, 255, 74, 0.14), transparent 52%)"
    },
    {
      code: "716-B",
      name: "Citadel Broadcast Hub",
      note: "24/7 Citadel News telemetry, election debates, and Simple Rick wafer ads.",
      hazard: "Moderate",
      nebula:
        "radial-gradient(circle at 25% 24%, rgba(45, 212, 191, 0.2), transparent 46%), radial-gradient(circle at 80% 78%, rgba(59, 130, 246, 0.18), transparent 52%)"
    },
    {
      code: "M-602",
      name: "Microverse Battery",
      note: "Nested sub-universe powering the ship's headlights through Gooble Boxes.",
      hazard: "Moderate",
      nebula:
        "radial-gradient(circle at 76% 24%, rgba(132, 204, 22, 0.22), transparent 46%), radial-gradient(circle at 16% 78%, rgba(6, 182, 212, 0.18), transparent 52%)"
    },
    {
      code: "P-420",
      name: "Parmesian Dimension",
      note: "Everything is completely normal, except everyone pronounces parmesan weirdly.",
      hazard: "Low",
      nebula:
        "radial-gradient(circle at 76% 24%, rgba(253, 224, 71, 0.16), transparent 46%), radial-gradient(circle at 20% 78%, rgba(34, 197, 94, 0.18), transparent 52%)"
    },
    {
      code: "B-007",
      name: "Blender Dimension",
      note: "Literally just a giant cosmic blender. Do not step through the portal.",
      hazard: "Extreme",
      nebula:
        "radial-gradient(circle at 76% 24%, rgba(239, 68, 68, 0.24), transparent 46%), radial-gradient(circle at 18% 78%, rgba(234, 179, 8, 0.18), transparent 52%)"
    },
    {
      code: "W-808",
      name: "Wasp Reality",
      note: "Friendly wasp version of the Smith family. Avoid mentioning caterpillars.",
      hazard: "High",
      nebula:
        "radial-gradient(circle at 74% 26%, rgba(245, 158, 11, 0.22), transparent 46%), radial-gradient(circle at 16% 76%, rgba(22, 163, 74, 0.16), transparent 52%)"
    },
    {
      code: "F-999",
      name: "Forbodulon Prime",
      note: "Crystal-crusted death planet harboring ultra-rare Death Crystals.",
      hazard: "High",
      nebula:
        "radial-gradient(circle at 78% 22%, rgba(192, 132, 252, 0.22), transparent 46%), radial-gradient(circle at 15% 80%, rgba(57, 255, 20, 0.16), transparent 52%)"
    }
  ];

  const EPISODES = [
    {
      code: "S03E03",
      title: "Pickle Rick",
      summary: "Rick turns himself into a pickle to dodge family therapy, sparking an unhinged sewer-to-embassy survival run."
    },
    {
      code: "S02E04",
      title: "Total Rickall",
      summary: "Memory-altering alien parasites flood the Smith house with absurdly lovable fake friends."
    },
    {
      code: "S03E07",
      title: "The Ricklantis Mixup",
      summary: "While Rick and Morty visit Atlantis, a gripping political thriller unfolds across the Citadel of Ricks."
    },
    {
      code: "S01E08",
      title: "Rixty Minutes",
      summary: "Rick upgrades the living room TV to broadcast infinite realities while the family uses alternate-life goggles."
    },
    {
      code: "S02E06",
      title: "The Ricks Must Be Crazy",
      summary: "A dead car battery sends Rick and Morty cascading down layers of nested micro-universes."
    },
    {
      code: "S04E08",
      title: "The Vat of Acid Episode",
      summary: "Morty demands a real-life save-point remote, leading to a brilliantly cruel sci-fi twist."
    },
    {
      code: "S01E05",
      title: "Meeseeks and Destroy",
      summary: "Mr. Meeseeks tries to take two strokes off Jerry's golf game while Morty leads his own fantasy adventure."
    },
    {
      code: "S01E06",
      title: "Rick Potion #9",
      summary: "A love potion spirals out of control, forcing Rick and Morty to abandon their home dimension."
    },
    {
      code: "S02E01",
      title: "A Rickle in Time",
      summary: "After unfreezing time, Rick, Morty, and Summer fracture reality into overlapping probability timelines."
    },
    {
      code: "S03E01",
      title: "The Rickshank Rickdemption",
      summary: "Rick orchestrates a legendary prison break from Galactic Federation custody while hunting Szechuan sauce."
    },
    {
      code: "S03E06",
      title: "Rest and Ricklaxation",
      summary: "An alien spa removes Rick and Morty's toxic traits, accidentally giving their toxic selves physical form."
    },
    {
      code: "S05E01",
      title: "Mort Dinner Rick Andre",
      summary: "Rick's oceanic nemesis Mr. Nimbus arrives for dinner while Morty ages an entire wine-dimension civilization."
    },
    {
      code: "S05E10",
      title: "Rickmurai Jack",
      summary: "Evil Morty executes his master plan to shatter the Central Finite Curve once and for all."
    },
    {
      code: "S06E01",
      title: "Solaricks",
      summary: "A portal-traveler reset flings Rick, Morty, and Jerry back to their original dimensions."
    },
    {
      code: "S07E04",
      title: "That's Amorte",
      summary: "The family discovers the bizarre cosmic secret behind Rick's outrageously delicious spaghetti nights."
    },
    {
      code: "S07E05",
      title: "Unmortricken",
      summary: "Rick C-137, Morty, and Evil Morty collide with Rick Prime inside a deadly Omega Device trap."
    }
  ];

  const PROCEDURAL_PREFIXES = ["A", "B", "C", "D", "E", "G", "J", "K", "M", "Q", "R", "V", "X", "Z"];
  const PROCEDURAL_SUFFIXES = ["", "", "", "A", "B", "\u03B6", "\u03A9", "-Prime"];
  const PROCEDURAL_TRAITS = [
    { name: "Neon Nebula Sector", note: "High dark-matter luminosity. Ideal for deep focus and midnight coding.", hazard: "Low" },
    { name: "Quantum Echo Fold", note: "Minor temporal echoes detected. Coffee stays warm indefinitely here.", hazard: "Low" },
    { name: "Rogue Satellite Drift", note: "Abandoned Federation relays broadcast lo-fi synth transmissions.", hazard: "Moderate" },
    { name: "Plasma Reef Anomaly", note: "Swirling portal eddies distort local gravity by 12%.", hazard: "Moderate" },
    { name: "Uncharted Rim Reality", note: "Outside standard Citadel charts. Keep portal fluid reserve above 40%.", hazard: "High" }
  ];

  let currentQuoteIdx = -1;
  let currentEpisodeIdx = -1;
  let currentDimension = DIMENSIONS[0];
  let jumpCount = 0;

  function randomIndex(length, excludeIdx) {
    if (length <= 1) return 0;
    let idx = Math.floor(Math.random() * length);
    while (idx === excludeIdx) {
      idx = Math.floor(Math.random() * length);
    }
    return idx;
  }

  function createProceduralDimension() {
    const prefix = PROCEDURAL_PREFIXES[Math.floor(Math.random() * PROCEDURAL_PREFIXES.length)];
    const num = Math.floor(100 + Math.random() * 899);
    const suffix = PROCEDURAL_SUFFIXES[Math.floor(Math.random() * PROCEDURAL_SUFFIXES.length)];
    const trait = PROCEDURAL_TRAITS[Math.floor(Math.random() * PROCEDURAL_TRAITS.length)];
    const hueA = Math.floor(Math.random() * 360);
    const hueB = (hueA + 95) % 360;
    return {
      code: `${prefix}-${num}${suffix}`,
      name: trait.name,
      note: trait.note,
      hazard: trait.hazard,
      nebula: `radial-gradient(circle at 76% 24%, hsla(${hueA}, 90%, 58%, 0.19), transparent 46%), radial-gradient(circle at 16% 78%, hsla(${hueB}, 85%, 48%, 0.18), transparent 52%)`
    };
  }

  function renderQuote(index) {
    const quote = QUOTES[index];
    if (!quote) return;
    currentQuoteIdx = index;

    const textEl = document.getElementById('quote-text');
    const authorEl = document.getElementById('quote-author');
    const sourceEl = document.getElementById('quote-source');

    if (textEl) textEl.textContent = `"${quote.text}"`;
    if (authorEl) authorEl.textContent = `\u2014 ${quote.author}`;
    if (sourceEl) sourceEl.textContent = quote.episode;
  }

  function renderEpisode(index) {
    const ep = EPISODES[index];
    if (!ep) return;
    currentEpisodeIdx = index;

    const codeEl = document.getElementById('episode-code');
    const titleEl = document.getElementById('episode-title');
    const summaryEl = document.getElementById('episode-summary');
    const linkEl = document.getElementById('episode-search-link');

    if (codeEl) codeEl.textContent = ep.code;
    if (titleEl) titleEl.textContent = ep.title;
    if (summaryEl) summaryEl.textContent = ep.summary;
    if (linkEl) {
      const q = encodeURIComponent(`Rick and Morty ${ep.code} ${ep.title}`);
      linkEl.href = `https://www.google.com/search?q=${q}`;
    }
  }

  function triggerWarpEffect() {
    const flash = document.getElementById('warp-flash');
    const stage = document.getElementById('portal-stage');
    [flash, stage].forEach((el) => {
      if (!el) return;
      el.classList.remove('is-warping');
      // Force reflow so rapid dimension jumps replay the animation cleanly
      void el.offsetWidth;
      el.classList.add('is-warping');
    });
  }

  function applyDimension(dim, options) {
    const opts = options || {};
    currentDimension = dim;

    const navPill = document.getElementById('nav-dimension-pill');
    const heroCode = document.getElementById('hero-dimension-code');
    const heroNote = document.getElementById('hero-dimension-note');
    const widgetCode = document.getElementById('widget-dimension-code');
    const widgetName = document.getElementById('widget-dimension-name');
    const widgetDesc = document.getElementById('widget-dimension-desc');
    const hazardEl = document.getElementById('dimension-hazard');

    if (navPill) navPill.textContent = dim.code;
    if (heroCode) heroCode.textContent = dim.code;
    if (heroNote) heroNote.textContent = dim.note;
    if (widgetCode) widgetCode.textContent = dim.code;
    if (widgetName) widgetName.textContent = dim.name;
    if (widgetDesc) widgetDesc.textContent = dim.note;

    if (hazardEl) {
      hazardEl.textContent = `HAZARD: ${dim.hazard.toUpperCase()}`;
      hazardEl.dataset.level = dim.hazard.toLowerCase();
    }

    document.documentElement.style.setProperty('--dimension-nebula', dim.nebula);
    document.title = `Dimension ${dim.code} \u2014 Rick & Morty Portal Dashboard`;

    if (opts.animate) {
      triggerWarpEffect();
    }
    if (opts.refreshQuote) {
      renderQuote(randomIndex(QUOTES.length, currentQuoteIdx));
    }
    if (opts.notify && window.PortalApp && window.PortalApp.showToast) {
      window.PortalApp.showToast(`Warped to Dimension ${dim.code} (${dim.name})`);
    }
  }

  function jumpToRandomDimension(options) {
    jumpCount += 1;
    // Mix curated canon dimensions with fresh procedural coordinates every 4th jump
    let nextDim;
    if (jumpCount % 4 === 0) {
      nextDim = createProceduralDimension();
    } else {
      const currentIdx = DIMENSIONS.findIndex((d) => d.code === currentDimension.code);
      const nextIdx = randomIndex(DIMENSIONS.length, currentIdx);
      nextDim = DIMENSIONS[nextIdx];
    }
    applyDimension(nextDim, options);
    return nextDim;
  }

  function returnToC137(options) {
    applyDimension(DIMENSIONS[0], options);
  }

  async function copyCurrentQuote() {
    const quote = QUOTES[currentQuoteIdx];
    if (!quote) return;
    const formatted = `"${quote.text}" \u2014 ${quote.author} (${quote.episode})`;
    try {
      await navigator.clipboard.writeText(formatted);
      if (window.PortalApp && window.PortalApp.showToast) {
        window.PortalApp.showToast('Quote copied to clipboard');
      }
    } catch (_err) {
      if (window.PortalApp && window.PortalApp.showToast) {
        window.PortalApp.showToast('Clipboard access unavailable');
      }
    }
  }

  function init(config) {
    const opts = config || {};

    renderQuote(randomIndex(QUOTES.length, -1));
    renderEpisode(randomIndex(EPISODES.length, -1));

    if (opts.startRandomDimension) {
      // Pick a non-C-137 or any dimension for interdimensional new-tab travel
      jumpToRandomDimension({ animate: false, refreshQuote: false, notify: false });
    } else {
      returnToC137({ animate: false, refreshQuote: false, notify: false });
    }

    const nextQuoteBtn = document.getElementById('btn-next-quote');
    const copyQuoteBtn = document.getElementById('btn-copy-quote');
    const rollEpisodeBtn = document.getElementById('btn-roll-episode');
    const genDimBtn = document.getElementById('btn-generate-dimension');
    const navDimBtn = document.getElementById('btn-random-dimension');
    const resetC137Btn = document.getElementById('btn-reset-c137');

    if (nextQuoteBtn) {
      nextQuoteBtn.addEventListener('click', () => {
        renderQuote(randomIndex(QUOTES.length, currentQuoteIdx));
      });
    }

    if (copyQuoteBtn) {
      copyQuoteBtn.addEventListener('click', copyCurrentQuote);
    }

    if (rollEpisodeBtn) {
      rollEpisodeBtn.addEventListener('click', () => {
        renderEpisode(randomIndex(EPISODES.length, currentEpisodeIdx));
      });
    }

    if (genDimBtn) {
      genDimBtn.addEventListener('click', () => {
        jumpToRandomDimension({ animate: true, refreshQuote: true, notify: true });
      });
    }

    if (navDimBtn) {
      navDimBtn.addEventListener('click', () => {
        jumpToRandomDimension({ animate: true, refreshQuote: true, notify: true });
      });
    }

    if (resetC137Btn) {
      resetC137Btn.addEventListener('click', () => {
        returnToC137({ animate: true, refreshQuote: false, notify: true });
      });
    }
  }

  window.PortalQuotes = {
    init,
    jumpToRandomDimension,
    returnToC137,
    nextQuote: () => renderQuote(randomIndex(QUOTES.length, currentQuoteIdx)),
    nextEpisode: () => renderEpisode(randomIndex(EPISODES.length, currentEpisodeIdx)),
    getCurrentDimension: () => currentDimension
  };
})();
