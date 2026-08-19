/* ============================================================
   Mudra — shared site behaviour: nav, search, modal, cards,
   accordion, tabs, sign-of-the-day. Loaded on every page after
   data.js. Vanilla JS, no build step, no external dependencies.
   ============================================================ */

const NAV_PAGES = [
  { href: "index.html", label: "Home" },
  { href: "alphabet.html", label: "Alphabet" },
  { href: "numbers.html", label: "Numbers" },
  { href: "vocabulary.html", label: "Vocabulary" },
  { href: "phrases.html", label: "Phrases" },
  { href: "awareness.html", label: "Awareness" },
  { href: "resources.html", label: "Resources" }
];

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

/* ---------------- Nav ---------------- */
function renderNav(current) {
  const mount = document.getElementById("site-nav");
  if (!mount) return;
  const links = NAV_PAGES.map(
    (p) =>
      `<li><a href="${p.href}" ${p.href === current ? 'aria-current="page"' : ""}>${p.label}</a></li>`
  ).join("");
  mount.innerHTML = `
    <div class="nav-inner">
      <a class="brand" href="index.html">
        <span class="brand-mark" aria-hidden="true">🤟</span>
        <span>Mudra</span>
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Toggle menu" aria-expanded="false">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
      <ul class="nav-links" id="nav-links">${links}</ul>
      <div class="nav-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <label for="site-search" class="visually-hidden">Search signs, letters, numbers and phrases</label>
        <input type="search" id="site-search" placeholder="Search a word or phrase…" autocomplete="off" aria-expanded="false" aria-controls="search-results" role="combobox" aria-autocomplete="list">
        <div class="search-results" id="search-results" role="listbox"></div>
      </div>
    </div>`;

  const toggle = document.getElementById("nav-toggle");
  const navList = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = navList.classList.toggle("mobile-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  initSearch();
}

/* ---------------- Footer ---------------- */
function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  mount.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <h4>Mudra</h4>
          <p style="color:var(--text-muted);max-width:36ch;">A visual, accessible introduction to Indian Sign Language — the alphabet, numbers, everyday vocabulary and phrases, sourced from official ISL references.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><a href="alphabet.html">Alphabet</a></li>
            <li><a href="numbers.html">Numbers</a></li>
            <li><a href="vocabulary.html">Vocabulary</a></li>
            <li><a href="phrases.html">Phrases</a></li>
            <li><a href="awareness.html">Awareness</a></li>
          </ul>
        </div>
        <div>
          <h4>Sources &amp; credits</h4>
          <ul>
            <li><a href="https://islrtc.nic.in/" target="_blank" rel="noopener">ISLRTC — Govt of India ↗</a></li>
            <li><a href="https://indiansignlanguage.org/" target="_blank" rel="noopener">ISL Dictionary Portal ↗</a></li>
            <li><a href="resources.html">Full resources list</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>Built to help break the silence — not affiliated with ISLRTC.</span>
        <span>Signs and videos © their respective sources; linked, not claimed.</span>
      </div>
    </div>`;
}

/* ---------------- Search ---------------- */
function buildSearchIndex() {
  const idx = [];
  ALPHABET.forEach((a) =>
    idx.push({ label: a.letter, sub: "Alphabet letter", page: "alphabet.html", id: "l-" + a.letter })
  );
  NUMBERS.forEach((n) =>
    idx.push({ label: n.number, sub: "Number", page: "numbers.html", id: "n-" + n.number })
  );
  Object.entries(VOCABULARY).forEach(([cat, list]) =>
    list.forEach((v) =>
      idx.push({ label: v.word, sub: cat, page: "vocabulary.html", id: "w-" + slugify(v.word) })
    )
  );
  Object.entries(PHRASES).forEach(([cat, list]) =>
    list.forEach((p, i) =>
      idx.push({ label: p.text, sub: cat, page: "phrases.html", id: "ph-" + slugify(cat) + "-" + i })
    )
  );
  return idx;
}

function initSearch() {
  const input = document.getElementById("site-search");
  const panel = document.getElementById("search-results");
  if (!input || !panel) return;
  const index = buildSearchIndex();

  function render(items, query) {
    if (!query) {
      panel.classList.remove("open");
      panel.innerHTML = "";
      return;
    }
    if (!items.length) {
      panel.innerHTML = `<div class="search-empty">No matches for “${query}”. Try a shorter word.</div>`;
      panel.classList.add("open");
      return;
    }
    panel.innerHTML = items
      .slice(0, 8)
      .map(
        (it) =>
          `<a href="${it.page}#${it.id}" role="option"><span>${it.label}</span><span class="tag">${it.sub}</span></a>`
      )
      .join("");
    panel.classList.add("open");
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    const matches = q ? index.filter((it) => it.label.toLowerCase().includes(q)) : [];
    render(matches, q);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      input.value = "";
      panel.classList.remove("open");
    }
    if (e.key === "Enter") {
      const first = panel.querySelector("a");
      if (first) window.location.href = first.getAttribute("href");
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-search")) panel.classList.remove("open");
  });
}

/* ---------------- Modal ---------------- */
let __lastFocused = null;

function ensureModal() {
  if (document.getElementById("modal-overlay")) return;
  const overlay = document.createElement("div");
  overlay.className = "modal-overlay";
  overlay.id = "modal-overlay";
  overlay.innerHTML = `
    <div class="modal" id="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
      <button class="modal-close" id="modal-close" aria-label="Close dialog">✕</button>
      <div id="modal-body"></div>
    </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
    if (e.key === "Tab" && overlay.classList.contains("open")) trapTabKey(e);
  });
}

function trapTabKey(e) {
  const box = document.getElementById("modal-box");
  const focusables = box.querySelectorAll('a[href], button, input, [tabindex]:not([tabindex="-1"])');
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openModal(html) {
  ensureModal();
  const overlay = document.getElementById("modal-overlay");
  document.getElementById("modal-body").innerHTML = html;
  overlay.classList.add("open");
  __lastFocused = document.activeElement;
  document.getElementById("modal-box").focus();
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.getElementById("modal-body").innerHTML = "";
  if (__lastFocused && __lastFocused.focus) __lastFocused.focus();
}

/* ---------------- Modal content builders ---------------- */
function wordModalHTML(entry) {
  const pageUrl = entry.slug ? ISL_BASE + entry.slug + "/" : null;
  let media;
  if (entry.videoId) {
    media = `<div class="modal-video"><iframe src="${YT_EMBED}${entry.videoId}" title="ISL sign for ${entry.word}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
  } else if (entry.slug) {
    media = `<a class="modal-video" href="${pageUrl}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;background:var(--accent-light);color:var(--accent-dark);text-decoration:none;">
      <span style="text-align:center;padding:20px;">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--accent)"/><path d="M10 8l6 4-6 4V8z" fill="#fff"/></svg>
        <span style="display:block;margin-top:10px;font-weight:700;">Watch the official sign on indiansignlanguage.org ↗</span>
      </span>
    </a>`;
  } else if (entry.components) {
    media = `<div class="unavailable-note">This isn't signed as one single word — it's a compound of two separate signs. See both below.</div>`;
  } else {
    media = `<div class="unavailable-note">This exact word isn't in the source dictionary yet, so we're not showing a guessed sign. Try fingerspelling it using the <a href="alphabet.html">ISL alphabet</a> instead.</div>`;
  }

  let componentsHtml = "";
  if (entry.components) {
    componentsHtml = `<p style="margin-top:14px;font-weight:600;">Often signed as two words:</p><div class="chip-row">${entry.components
      .map((c) => `<a class="chip" href="${ISL_BASE}${c.slug}/" target="_blank" rel="noopener">${c.label} ↗</a>`)
      .join("")}</div>`;
  }

  const noteHtml = entry.note ? `<p class="note" style="margin-top:10px;">${entry.note}</p>` : "";
  const sourceLink = pageUrl
    ? `<a class="btn btn-ghost btn-sm" href="${pageUrl}" target="_blank" rel="noopener">View source page ↗</a>`
    : "";

  return `
    <div class="modal-head">
      <div class="tile" aria-hidden="true">🤟</div>
      <div><h3 id="modal-title" style="margin:0;">${entry.word}</h3></div>
    </div>
    ${media}
    ${noteHtml}
    ${componentsHtml}
    <div class="modal-actions">${sourceLink}</div>
    <p class="modal-caption">Source: <strong>indiansignlanguage.org</strong>, an ISL video dictionary maintained by the Ramakrishna Mission Vidyalaya (RKMVERI), Coimbatore. Turn on YouTube captions where available for a text description of the video.</p>
  `;
}

function letterModalHTML(letter) {
  return `
    <div class="modal-head">
      <div class="tile" aria-hidden="true">${letter}</div>
      <div><h3 id="modal-title" style="margin:0;">Letter ${letter}</h3></div>
    </div>
    <div class="modal-video"><iframe src="${YT_EMBED}${ALPHABET_SOURCE.videoId}" title="ISL two-handed manual alphabet" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
    <p class="note">This is the official two-handed ISL alphabet reference video — watch for where “${letter}” appears in the sequence.</p>
    <div class="modal-actions"><a class="btn btn-ghost btn-sm" href="${ALPHABET_SOURCE.pageUrl}" target="_blank" rel="noopener">View source page ↗</a></div>
    <p class="modal-caption">Source: <strong>indiansignlanguage.org</strong> — “ISL Manual Alphabet (Double Handed)”. Unlike ASL, ISL fingerspelling uses both hands.</p>
  `;
}

function numberModalHTML(number) {
  return `
    <div class="modal-head">
      <div class="tile" aria-hidden="true">${number}</div>
      <div><h3 id="modal-title" style="margin:0;">Number ${number}</h3></div>
    </div>
    <a class="modal-video" href="${NUMBERS_SOURCE.pageUrl}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;background:var(--accent-light);color:var(--accent-dark);text-decoration:none;">
      <span style="text-align:center;padding:20px;">
        <svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--accent)"/><path d="M10 8l6 4-6 4V8z" fill="#fff"/></svg>
        <span style="display:block;margin-top:10px;font-weight:700;">Watch counting in ISL on indiansignlanguage.org ↗</span>
      </span>
    </a>
    <p class="note">Numbers are demonstrated together as one counting sequence on the source site — watch for “${number}” in the video.</p>
    <p class="modal-caption">Source: <strong>indiansignlanguage.org</strong> — “Numbers in Indian Sign Language”.</p>
  `;
}

/* ---------------- Card builders ---------------- */
function makeLetterCard(letter) {
  const el = document.createElement("button");
  el.className = "card";
  el.id = "l-" + letter;
  el.innerHTML = `<div class="tile" aria-hidden="true">${letter}</div><span class="label">${letter}</span>`;
  el.setAttribute("aria-label", `Letter ${letter}, view ISL fingerspelling`);
  el.addEventListener("click", () => openModal(letterModalHTML(letter)));
  return el;
}

function makeNumberCard(number) {
  const el = document.createElement("button");
  el.className = "card";
  el.id = "n-" + number;
  el.innerHTML = `<div class="tile" aria-hidden="true">${number}</div><span class="label">${number}</span>`;
  el.setAttribute("aria-label", `Number ${number}, view ISL sign`);
  el.addEventListener("click", () => openModal(numberModalHTML(number)));
  return el;
}

function makeWordCard(entry) {
  const el = document.createElement("button");
  const unavailable = !entry.slug && !entry.components;
  el.className = "word-card" + (unavailable ? " unavailable" : "");
  el.id = "w-" + slugify(entry.word);
  const thumbInner = entry.videoId
    ? `<span aria-hidden="true">🤟</span><span class="play"><svg width="34" height="34" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="rgba(15,122,108,.85)"/><path d="M10 8l6 4-6 4V8z" fill="#fff"/></svg></span>`
    : unavailable
    ? `<span aria-hidden="true">✥</span>`
    : `<span aria-hidden="true">🤟</span>`;
  el.innerHTML = `
    <div class="thumb">${thumbInner}</div>
    <h4>${entry.word}</h4>
    ${
      unavailable
        ? `<span class="badge badge-muted">Not in dictionary yet</span>`
        : entry.videoId
        ? `<span class="badge badge-video">▶ Video</span>`
        : `<span class="badge badge-source">Source link</span>`
    }
  `;
  el.setAttribute("aria-label", `${entry.word}, view ISL sign`);
  el.addEventListener("click", () => openModal(wordModalHTML(entry)));
  return el;
}

/* ---------------- Accordion (myths vs facts) ---------------- */
function initAccordion(container) {
  container.querySelectorAll(".accordion-item").forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", String(!isOpen));
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

/* ---------------- Tabs (vocabulary categories) ---------------- */
function initTabs(tabsContainer, panels) {
  const buttons = Array.from(tabsContainer.querySelectorAll(".tab-btn"));
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-selected", "false"));
      btn.setAttribute("aria-selected", "true");
      const target = btn.getAttribute("data-target");
      Object.entries(panels).forEach(([key, panel]) => {
        panel.style.display = key === target ? "" : "none";
      });
    });
  });
}

/* ---------------- Sign of the day ---------------- */
function renderSignOfDay(mountId) {
  const mount = document.getElementById(mountId);
  if (!mount) return;
  const pool = Object.entries(VERIFIED_VIDEOS).filter(([slug]) => slug !== "double-handed");
  const dayIndex = Math.floor(Date.now() / 86400000) % pool.length;
  const [slug, videoId] = pool[dayIndex];
  let word = slug.replace(/-\d+$/, "");
  word = word.charAt(0).toUpperCase() + word.slice(1);
  mount.innerHTML = `
    <div class="sotd-video">
      <iframe src="${YT_EMBED}${videoId}" title="Sign of the day: ${word}" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div>
      <span class="eyebrow">✨ Sign of the day</span>
      <h2>The sign for <span class="word">${word}</span></h2>
      <p>A new sign, every day. Practice along with the official video, then explore the full vocabulary list to keep building.</p>
      <a class="btn btn-primary" href="vocabulary.html#w-${slugify(word)}">Explore vocabulary</a>
    </div>`;
}

/* ---------------- Deep-link handling ---------------- */
function handleDeepLink() {
  if (!location.hash) return;
  const id = decodeURIComponent(location.hash.slice(1));
  const el = document.getElementById(id);
  if (!el) return;
  setTimeout(() => {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    if (el.tagName === "BUTTON") {
      setTimeout(() => el.click(), 350);
    } else {
      el.classList.add("highlight");
    }
  }, 150);
}
