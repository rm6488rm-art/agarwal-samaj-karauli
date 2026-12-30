/* ==========================================================
   श्री अग्रवाल समाज — Interactive Application Logic
   Pure Vanilla JS • Bilingual (HI/EN) • LocalStorage Demo Persistence
   ========================================================== */

(() => {
  "use strict";

  const DATA = window.SAMAJ_DATA;
  const I18N = window.I18N;

  const STORAGE_KEYS = {
    lang: "agarwal_samaj_lang",
    census: "agarwal_samaj_census_v1",
    matri: "agarwal_samaj_matri_v1",
    rsvps: "agarwal_samaj_rsvps_v1",
    events: "agarwal_samaj_events_v1",
    news: "agarwal_samaj_news_v1",
    auth: "agarwal_samaj_auth_v1",
    theme: "agarwal_samaj_theme_v1",
    graphics: "agarwal_samaj_graphics_v1",
    gallery: "agarwal_samaj_gallery_v1",
    committee: "agarwal_samaj_committee_v1",
    text: "agarwal_samaj_text_v1"
  };

  const THEME_PRESETS = [
    {
      id: "royal-maroon",
      nameHi: "शाही मेहरून व स्वर्ण (Default)",
      nameEn: "Royal Maroon & Gold (Default)",
      p950: "#2a070d",
      p900: "#3f0b14",
      p800: "#5a0f1a",
      p700: "#751624",
      accent: "#d96200",
      accentLight: "#e87a14",
      gold: "#c99a2e",
      goldLight: "#e2b84a"
    },
    {
      id: "kesariya-saffron",
      nameHi: "केसरिया भगवा व ताम्र",
      nameEn: "Kesariya Saffron & Copper",
      p950: "#3a1204",
      p900: "#571d08",
      p800: "#7c2d12",
      p700: "#9a3412",
      accent: "#ea580c",
      accentLight: "#f97316",
      gold: "#d97706",
      goldLight: "#fbbf24"
    },
    {
      id: "peacock-teal",
      nameHi: "मयूर नील व स्वर्ण",
      nameEn: "Peacock Royal Teal & Gold",
      p950: "#062129",
      p900: "#0b323e",
      p800: "#114b5f",
      p700: "#16627a",
      accent: "#c96a00",
      accentLight: "#e68517",
      gold: "#c99a2e",
      goldLight: "#e6c35c"
    },
    {
      id: "emerald-heritage",
      nameHi: "पन्ना हरित व स्वर्ण",
      nameEn: "Emerald Heritage & Gold",
      p950: "#062419",
      p900: "#0b3827",
      p800: "#115239",
      p700: "#176b4b",
      accent: "#d97706",
      accentLight: "#f59e0b",
      gold: "#c99a2e",
      goldLight: "#e5c35e"
    }
  ];

  const DEFAULT_GRAPHICS = {
    heroBanner: "assets/hero-banner.jpg",
    portrait: "assets/maharaja-agrasen.jpg",
    builderPhoto: "assets/builder-photo.jpg",
    logo: "",
    brandTitle: "",
    brandSub: ""
  };

  const defaultCrestSvg = document.getElementById("brand-crest").innerHTML;

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || "hi",
    committeeWing: "all",
    eventStatus: "all",
    galleryCat: "all",
    matriGender: "all",
    matriGotra: "all",
    censusGotra: "all",
    lightboxIndex: 0,
    gallery: loadJSON(STORAGE_KEYS.gallery, DATA.gallery),
    visibleGallery: [],
    committee: loadJSON(STORAGE_KEYS.committee, DATA.committee),
    census: loadJSON(STORAGE_KEYS.census, DATA.census),
    matrimonial: loadJSON(STORAGE_KEYS.matri, DATA.matrimonial),
    events: loadJSON(STORAGE_KEYS.events, DATA.events),
    news: loadJSON(STORAGE_KEYS.news, DATA.news),
    rsvps: loadJSON(STORAGE_KEYS.rsvps, {}),
    currentUser: loadJSON(STORAGE_KEYS.auth, null),
    theme: loadJSON(STORAGE_KEYS.theme, THEME_PRESETS[0]),
    graphics: Object.assign({}, DEFAULT_GRAPHICS, loadJSON(STORAGE_KEYS.graphics, {})),
    textOverrides: loadJSON(STORAGE_KEYS.text, { hi: {}, en: {} }),
    textEditMode: false
  };
  state.visibleGallery = [...state.gallery];

  function isAdmin() {
    return Boolean(state.currentUser && state.currentUser.role === "admin");
  }

  function hexShade(hex, factor) {
    const clean = (hex || "#5a0f1a").replace("#", "");
    if (clean.length !== 6) return hex;
    const r = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
    const g = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
    const b = Math.max(0, Math.min(255, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  }

  function applyTheme(themeObj) {
    if (!themeObj) return;
    const root = document.documentElement.style;
    const p800 = themeObj.p800 || "#5a0f1a";
    root.setProperty("--maroon-950", themeObj.p950 || hexShade(p800, 0.52));
    root.setProperty("--maroon-900", themeObj.p900 || hexShade(p800, 0.72));
    root.setProperty("--maroon-800", p800);
    root.setProperty("--maroon-700", themeObj.p700 || hexShade(p800, 1.24));
    root.setProperty("--maroon-600", hexShade(p800, 1.42));
    const acc = themeObj.accent || "#d96200";
    root.setProperty("--saffron-700", hexShade(acc, 0.82));
    root.setProperty("--saffron-600", acc);
    root.setProperty("--saffron-500", themeObj.accentLight || hexShade(acc, 1.12));
    const gld = themeObj.gold || "#c99a2e";
    root.setProperty("--gold-700", hexShade(gld, 0.7));
    root.setProperty("--gold-600", hexShade(gld, 0.9));
    root.setProperty("--gold-500", gld);
    root.setProperty("--gold-400", themeObj.goldLight || hexShade(gld, 1.14));
  }

  function applyGraphics() {
    const heroImg = document.getElementById("hero-bg-img");
    const portraitImg = document.getElementById("heritage-portrait-img");
    const crest = document.getElementById("brand-crest");
    if (heroImg) heroImg.src = state.graphics.heroBanner || DEFAULT_GRAPHICS.heroBanner;
    if (portraitImg) portraitImg.src = state.graphics.portrait || DEFAULT_GRAPHICS.portrait;
    const builderImg = document.getElementById("builder-photo-img");
    if (builderImg) builderImg.src = state.graphics.builderPhoto || DEFAULT_GRAPHICS.builderPhoto;
    if (crest) {
      if (state.graphics.logo) {
        crest.innerHTML = `<img src="${esc(state.graphics.logo)}" alt="Samaj Logo" />`;
      } else {
        crest.innerHTML = defaultCrestSvg;
      }
    }
    const titleText = state.graphics.brandTitle || t("brandName");
    const subText = state.graphics.brandSub || t("brandSub");
    document.querySelectorAll(".brand-title").forEach(el => { el.textContent = titleText; });
    const subEl = document.querySelector(".brand-subtitle");
    if (subEl) subEl.textContent = subText;
    const footTitle = document.querySelector(".footer-brand-title");
    if (footTitle) footTitle.textContent = titleText;
  }

  function saveJSONSafe(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch {
      showToast(state.lang === "hi" ? "स्टोरेज भर गया है — कृपया छोटी फोटो अपलोड करें या URL उपयोग करें।" : "Browser storage full — please use a smaller image or URL.");
      return false;
    }
  }

  function resizeImageFile(file, maxWidth, quality) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function isLoggedIn() {
    return Boolean(state.currentUser && state.currentUser.username);
  }

  function updateAuthUI() {
    const logged = isLoggedIn();
    const navBtn = document.getElementById("nav-auth-btn");
    const navIcon = document.getElementById("nav-auth-icon");
    const navLabel = document.getElementById("nav-auth-label");
    const drawerLabel = document.getElementById("drawer-auth-label");
    const censusCard = document.getElementById("census-form-card");
    const csvBtn = document.getElementById("export-census-csv");
    const bioBtn = document.getElementById("open-biodata-btn");
    const addEventBtn = document.getElementById("add-event-btn");
    const addNewsBtn = document.getElementById("add-news-btn");
    const opBar = document.getElementById("events-operator-bar");
    const navStudioBtn = document.getElementById("nav-studio-btn");
    const drawerStudioBtn = document.getElementById("drawer-studio-btn");
    const manageGalBtn = document.getElementById("manage-gallery-btn");
    const addCmBtn = document.getElementById("add-committee-btn");
    const editBuilderBtn = document.getElementById("edit-builder-btn");
    const adminActive = isAdmin();

    navBtn.classList.toggle("logged-in", logged);
    navStudioBtn.style.display = adminActive ? "inline-flex" : "none";
    drawerStudioBtn.style.display = adminActive ? "inline-flex" : "none";
    manageGalBtn.style.display = adminActive ? "inline-flex" : "none";
    addCmBtn.style.display = adminActive ? "inline-flex" : "none";
    if (editBuilderBtn) editBuilderBtn.style.display = adminActive ? "inline-flex" : "none";

    if (logged) {
      navIcon.textContent = "👤";
      const shortName = state.currentUser.username;
      navLabel.textContent = `${shortName} • ${t("btnLogout")}`;
      drawerLabel.textContent = `👤 ${shortName} • ${t("btnLogout")}`;
      csvBtn.textContent = t("btnExportCsv");
      bioBtn.textContent = t("btnAddBiodata");
      addEventBtn.textContent = t("btnAddEvent");
      addNewsBtn.textContent = t("btnAddNews");
      opBar.style.display = "block";
    } else {
      navIcon.textContent = "🔒";
      navLabel.textContent = t("btnLogin");
      drawerLabel.textContent = `🔒 ${t("btnLogin")}`;
      csvBtn.textContent = `🔒 ${t("btnExportCsv")}`;
      bioBtn.textContent = `🔒 ${t("btnAddBiodata")}`;
      addEventBtn.textContent = `🔒 ${t("btnAddEvent")}`;
      addNewsBtn.textContent = `🔒 ${t("btnAddNews")}`;
      opBar.style.display = "none";
    }

    censusCard.classList.toggle("is-locked", !logged);
    censusCard.querySelectorAll("#census-form input, #census-form select, #census-form button").forEach(el => {
      el.disabled = !logged;
    });

    document.querySelectorAll(".auth-col-only").forEach(el => {
      el.style.display = logged ? "" : "none";
    });
  }

  function openLoginModal(onSuccess) {
    closeDrawer();
    openModal(`
      <div style="text-align:center; margin-bottom:14px;">
        <div class="auth-lock-icon" style="margin-bottom:10px;">🔐</div>
        <h3 class="modal-title" style="margin:0 0 6px;">${esc(t("loginModalTitle"))}</h3>
        <p style="margin:0; font-size:0.88rem; color:var(--ink-500);">${esc(t("loginModalDesc"))}</p>
      </div>
      <form class="form-grid" id="login-form">
        <div class="login-error" id="login-error">${esc(t("loginInvalid"))}</div>
        <div class="form-field">
          <label for="login-user">${esc(t("lblUsername"))}</label>
          <input type="text" id="login-user" class="input-control" required autocomplete="username" placeholder="admin" />
        </div>
        <div class="form-field">
          <label for="login-pass">${esc(t("lblPassword"))}</label>
          <input type="password" id="login-pass" class="input-control" required autocomplete="current-password" placeholder="••••••" />
        </div>
        <button type="submit" class="btn btn-maroon">${esc(t("btnLoginSubmit"))}</button>
      </form>
      <div class="login-creds-hint">
        <strong>${state.lang === "hi" ? "डेमो लॉगिन विवरण (टेस्टिंग हेतु):" : "Demo Login Credentials (Testing):"}</strong><br/>
        • Admin: <code>admin</code> / <code>agarwal2026</code><br/>
        • Operator: <code>operator</code> / <code>samaj123</code><br/>
        <span style="font-size:0.76rem; color:var(--ink-500);">
          ${state.lang === "hi" ? "नोट: असली मल्टी-यूज़र सुरक्षा हेतु बैकएंड (Firebase/Supabase) जोड़ें।" : "Note: For production security, connect a backend auth service."}
        </span>
      </div>
    `);

    const userInput = document.getElementById("login-user");
    setTimeout(() => userInput && userInput.focus(), 60);

    document.getElementById("login-form").addEventListener("submit", evt => {
      evt.preventDefault();
      const username = document.getElementById("login-user").value.trim().toLowerCase();
      const password = document.getElementById("login-pass").value;
      const match = (DATA.authUsers || []).find(
        u => u.username.toLowerCase() === username && u.password === password
      );
      if (!match) {
        document.getElementById("login-error").classList.add("show");
        return;
      }
      state.currentUser = {
        username: match.username,
        nameHi: match.nameHi,
        nameEn: match.nameEn,
        role: match.role
      };
      saveJSON(STORAGE_KEYS.auth, state.currentUser);
      updateAuthUI();
      renderCommittee();
      renderNews();
      renderEvents();
      renderCensus();
      closeModal();
      showToast(
        state.lang === "hi"
          ? `स्वागत है, ${match.nameHi}! अब आप डेटा एंट्री कर सकते हैं।`
          : `Welcome, ${match.nameEn}! Data entry is now unlocked.`
      );
      if (typeof onSuccess === "function") onSuccess();
    });
  }

  function handleLogout() {
    setInlineTextEditMode(false);
    state.currentUser = null;
    localStorage.removeItem(STORAGE_KEYS.auth);
    updateAuthUI();
    renderCommittee();
    renderNews();
    renderEvents();
    renderCensus();
    closeDrawer();
    showToast(state.lang === "hi" ? "आप सफलतापूर्वक लॉगआउट हो गए हैं।" : "You have been logged out.");
  }

  function requireLogin(onSuccess) {
    if (isLoggedIn()) {
      onSuccess();
      return;
    }
    showToast(t("loginRequiredToast"));
    openLoginModal(onSuccess);
  }

  document.querySelectorAll("[data-auth-trigger]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (isLoggedIn()) handleLogout();
      else openLoginModal();
    });
  });

  // Admin Theme, Graphics & Photo Studio Modal
  function openAdminStudioModal(initialTab = "theme") {
    if (!isAdmin()) {
      showToast(t("adminOnlyToast"));
      if (!isLoggedIn()) openLoginModal(() => { if (isAdmin()) openAdminStudioModal(initialTab); });
      return;
    }
    closeDrawer();
    const dialog = document.getElementById("modal-dialog");
    dialog.classList.add("wide-modal");

    let activeTab = initialTab;

    function renderStudio() {
      openModal(`
        <h3 class="modal-title">${esc(t("studioTitle"))}</h3>
        <p style="margin:0 0 14px; font-size:0.88rem; color:var(--ink-500);">${esc(t("studioSub"))}</p>
        <div class="studio-tabs">
          <button type="button" class="studio-tab ${activeTab === "theme" ? "active" : ""}" data-stab="theme">🎨 ${state.lang === "hi" ? "रंग थीम" : "Color Theme"}</button>
          <button type="button" class="studio-tab ${activeTab === "graphics" ? "active" : ""}" data-stab="graphics">🖼️ ${state.lang === "hi" ? "बैनर, लोगो व नाम" : "Banner, Logo & Brand"}</button>
          <button type="button" class="studio-tab ${activeTab === "gallery" ? "active" : ""}" data-stab="gallery">📸 ${state.lang === "hi" ? "फोटो गैलरी" : "Gallery Photos"}</button>
          <button type="button" class="studio-tab ${activeTab === "text" ? "active" : ""}" data-stab="text">✍️ ${state.lang === "hi" ? "टेक्स्ट एडिट" : "Edit Text"}</button>
        </div>
        <div id="studio-panel-body"></div>
      `);

      document.querySelectorAll(".studio-tab").forEach(tab => {
        tab.addEventListener("click", () => {
          activeTab = tab.dataset.stab;
          renderStudio();
        });
      });

      const body = document.getElementById("studio-panel-body");

      if (activeTab === "theme") {
        body.innerHTML = `
          <div class="theme-preset-grid">
            ${THEME_PRESETS.map(p => `
              <button type="button" class="theme-preset-card ${state.theme.id === p.id ? "active" : ""}" data-preset="${p.id}">
                <div class="theme-swatches">
                  <span class="theme-swatch" style="background:${p.p800};"></span>
                  <span class="theme-swatch" style="background:${p.accent};"></span>
                  <span class="theme-swatch" style="background:${p.goldLight};"></span>
                </div>
                <strong style="font-size:0.9rem; color:var(--maroon-900);">${esc(state.lang === "hi" ? p.nameHi : p.nameEn)}</strong>
              </button>
            `).join("")}
          </div>
          <div class="color-pickers-row">
            <div class="color-picker-field">
              <label>${state.lang === "hi" ? "मुख्य रंग (Primary)" : "Primary Color"}</label>
              <input type="color" id="pick-primary" value="${esc(state.theme.p800 || "#5a0f1a")}" />
            </div>
            <div class="color-picker-field">
              <label>${state.lang === "hi" ? "केसरिया / बटन रंग" : "Accent Color"}</label>
              <input type="color" id="pick-accent" value="${esc(state.theme.accent || "#d96200")}" />
            </div>
            <div class="color-picker-field">
              <label>${state.lang === "hi" ? "स्वर्ण / बॉर्डर रंग" : "Gold Border"}</label>
              <input type="color" id="pick-gold" value="${esc(state.theme.gold || "#c99a2e")}" />
            </div>
          </div>
          <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="reset-theme-btn">${state.lang === "hi" ? "डिफ़ॉल्ट थीम रीसेट करें" : "Reset Default Theme"}</button>
            <button type="button" class="btn btn-primary btn-sm" id="save-custom-theme-btn">${state.lang === "hi" ? "कस्टम रंग सहेजें" : "Save Custom Colors"}</button>
          </div>
        `;

        body.querySelectorAll("[data-preset]").forEach(btn => {
          btn.addEventListener("click", () => {
            const preset = THEME_PRESETS.find(p => p.id === btn.dataset.preset);
            if (!preset) return;
            state.theme = { ...preset };
            applyTheme(state.theme);
            saveJSONSafe(STORAGE_KEYS.theme, state.theme);
            renderStudio();
            showToast(state.lang === "hi" ? "थीम सफलतापूर्वक बदल दी गई!" : "Theme updated!");
          });
        });

        document.getElementById("pick-primary").addEventListener("input", e => {
          applyTheme({ ...state.theme, p800: e.target.value, p950: "", p900: "", p700: "" });
        });
        document.getElementById("pick-accent").addEventListener("input", e => {
          applyTheme({ ...state.theme, accent: e.target.value, accentLight: "" });
        });
        document.getElementById("pick-gold").addEventListener("input", e => {
          applyTheme({ ...state.theme, gold: e.target.value, goldLight: "" });
        });

        document.getElementById("save-custom-theme-btn").addEventListener("click", () => {
          const p800 = document.getElementById("pick-primary").value;
          const accent = document.getElementById("pick-accent").value;
          const gold = document.getElementById("pick-gold").value;
          state.theme = {
            id: "custom",
            p950: hexShade(p800, 0.52),
            p900: hexShade(p800, 0.72),
            p800,
            p700: hexShade(p800, 1.24),
            accent,
            accentLight: hexShade(accent, 1.12),
            gold,
            goldLight: hexShade(gold, 1.14)
          };
          applyTheme(state.theme);
          saveJSONSafe(STORAGE_KEYS.theme, state.theme);
          showToast(state.lang === "hi" ? "कस्टम रंग थीम सहेजी गई!" : "Custom theme saved!");
        });

        document.getElementById("reset-theme-btn").addEventListener("click", () => {
          state.theme = { ...THEME_PRESETS[0] };
          applyTheme(state.theme);
          localStorage.removeItem(STORAGE_KEYS.theme);
          renderStudio();
          showToast(state.lang === "hi" ? "डिफ़ॉल्ट शाही थीम लागू हो गई।" : "Default theme restored.");
        });
      } else if (activeTab === "graphics") {
        body.innerHTML = `
          <div class="graphic-editor-card">
            <img class="graphic-preview" src="${esc(state.graphics.heroBanner || DEFAULT_GRAPHICS.heroBanner)}" alt="Hero Banner Preview" />
            <div>
              <strong style="color:var(--maroon-900);">${state.lang === "hi" ? "मुख्य हीरो बैनर फोटो" : "Hero Banner Photo"}</strong>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin:8px 0;">
                <label class="file-upload-label">📁 ${state.lang === "hi" ? "कंप्यूटर से अपलोड" : "Upload Photo"}<input type="file" id="up-hero" accept="image/*" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="rst-hero">${state.lang === "hi" ? "रीसेट" : "Reset"}</button>
              </div>
              <input type="url" id="url-hero" class="input-control" placeholder="https://... (Image URL)" />
            </div>
          </div>

          <div class="graphic-editor-card">
            <img class="graphic-preview" style="object-position:top;" src="${esc(state.graphics.portrait || DEFAULT_GRAPHICS.portrait)}" alt="Portrait Preview" />
            <div>
              <strong style="color:var(--maroon-900);">${state.lang === "hi" ? "महाराजा अग्रसेन चित्र (Portrait)" : "Maharaja Agrasen Portrait"}</strong>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin:8px 0;">
                <label class="file-upload-label">📁 ${state.lang === "hi" ? "कंप्यूटर से अपलोड" : "Upload Photo"}<input type="file" id="up-portrait" accept="image/*" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="rst-portrait">${state.lang === "hi" ? "रीसेट" : "Reset"}</button>
              </div>
              <input type="url" id="url-portrait" class="input-control" placeholder="https://... (Image URL)" />
            </div>
          </div>

          <div class="graphic-editor-card">
            <div class="graphic-preview circle" style="display:grid; place-items:center; overflow:hidden; background:var(--maroon-900);">
              ${state.graphics.logo ? `<img src="${esc(state.graphics.logo)}" style="width:100%; height:100%; object-fit:cover;" />` : `<span style="font-size:1.8rem;">🪷</span>`}
            </div>
            <div>
              <strong style="color:var(--maroon-900);">${state.lang === "hi" ? "समाज लोगो एवं नाम (Brand)" : "Samaj Logo & Brand Title"}</strong>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin:8px 0;">
                <label class="file-upload-label">📁 ${state.lang === "hi" ? "लोगो अपलोड" : "Upload Logo"}<input type="file" id="up-logo" accept="image/*" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="rst-logo">${state.lang === "hi" ? "डिफ़ॉल्ट लोगो" : "Default Logo"}</button>
              </div>
              <div class="form-row-2">
                <input type="text" id="brand-title-in" class="input-control" value="${esc(state.graphics.brandTitle)}" placeholder="${esc(t("brandName"))}" />
                <input type="text" id="brand-sub-in" class="input-control" value="${esc(state.graphics.brandSub)}" placeholder="${esc(t("brandSub"))}" />
              </div>
            </div>
          </div>

          <div class="graphic-editor-card">
            <div class="graphic-preview circle" style="display:grid; place-items:center; overflow:hidden; background:var(--maroon-900);">
              <img src="${esc(state.graphics.builderPhoto || DEFAULT_GRAPHICS.builderPhoto)}" style="width:100%; height:100%; object-fit:cover; object-position:top center;" alt="Builder Photo" />
            </div>
            <div>
              <strong style="color:var(--maroon-900);">${state.lang === "hi" ? "वेबसाइट बिल्डर फोटो एवं नाम" : "Website Builder Photo & Name"}</strong>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin:8px 0;">
                <label class="file-upload-label">📁 ${state.lang === "hi" ? "फोटो अपलोड" : "Upload Photo"}<input type="file" id="up-builder" accept="image/*" /></label>
                <button type="button" class="btn btn-outline btn-sm" id="rst-builder">${state.lang === "hi" ? "रीसेट" : "Reset"}</button>
              </div>
              <div class="form-row-2">
                <input type="text" id="builder-name-in" class="input-control" value="${esc(t("builderName"))}" placeholder="${state.lang === "hi" ? "बिल्डर का नाम" : "Builder Name"}" />
                <input type="text" id="builder-phone-in" class="input-control" value="${esc(t("builderPhone"))}" placeholder="📞 +91 ..." />
              </div>
              <input type="text" id="builder-role-in" class="input-control" style="margin-top:8px;" value="${esc(t("builderRole"))}" placeholder="${state.lang === "hi" ? "पद / भूमिका" : "Role / Tagline"}" />
            </div>
          </div>

          <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:14px;">
            <button type="button" class="btn btn-primary btn-sm" id="save-graphics-btn">${state.lang === "hi" ? "बदलाव सहेजें" : "Save Graphics & Brand"}</button>
          </div>
        `;

        const bindUpload = (inputId, field, maxW) => {
          document.getElementById(inputId).addEventListener("change", async e => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            try {
              const dataUrl = await resizeImageFile(file, maxW, 0.78);
              state.graphics[field] = dataUrl;
              if (saveJSONSafe(STORAGE_KEYS.graphics, state.graphics)) {
                applyGraphics();
                renderStudio();
                showToast(state.lang === "hi" ? "फोटो सफलतापूर्वक बदली गई!" : "Graphic updated!");
              }
            } catch {
              showToast(state.lang === "hi" ? "फोटो लोड नहीं हो सकी।" : "Could not load image.");
            }
          });
        };
        bindUpload("up-hero", "heroBanner", 1280);
        bindUpload("up-portrait", "portrait", 800);
        bindUpload("up-logo", "logo", 256);
        bindUpload("up-builder", "builderPhoto", 480);

        document.getElementById("rst-hero").addEventListener("click", () => {
          state.graphics.heroBanner = DEFAULT_GRAPHICS.heroBanner;
          saveJSONSafe(STORAGE_KEYS.graphics, state.graphics);
          applyGraphics();
          renderStudio();
        });
        document.getElementById("rst-portrait").addEventListener("click", () => {
          state.graphics.portrait = DEFAULT_GRAPHICS.portrait;
          saveJSONSafe(STORAGE_KEYS.graphics, state.graphics);
          applyGraphics();
          renderStudio();
        });
        document.getElementById("rst-logo").addEventListener("click", () => {
          state.graphics.logo = "";
          saveJSONSafe(STORAGE_KEYS.graphics, state.graphics);
          applyGraphics();
          renderStudio();
        });
        document.getElementById("rst-builder").addEventListener("click", () => {
          state.graphics.builderPhoto = DEFAULT_GRAPHICS.builderPhoto;
          saveJSONSafe(STORAGE_KEYS.graphics, state.graphics);
          applyGraphics();
          renderStudio();
        });

        document.getElementById("save-graphics-btn").addEventListener("click", () => {
          const heroUrl = document.getElementById("url-hero").value.trim();
          const portUrl = document.getElementById("url-portrait").value.trim();
          if (heroUrl) state.graphics.heroBanner = heroUrl;
          if (portUrl) state.graphics.portrait = portUrl;
          state.graphics.brandTitle = document.getElementById("brand-title-in").value.trim();
          state.graphics.brandSub = document.getElementById("brand-sub-in").value.trim();
          saveJSONSafe(STORAGE_KEYS.graphics, state.graphics);
          const bName = document.getElementById("builder-name-in").value.trim();
          const bRole = document.getElementById("builder-role-in").value.trim();
          const bPhone = document.getElementById("builder-phone-in").value.trim();
          if (bName) { setTextOverride("builderName", bName); syncTextNodeValue("builderName", bName); }
          if (bRole) { setTextOverride("builderRole", bRole); syncTextNodeValue("builderRole", bRole); }
          if (bPhone) { setTextOverride("builderPhone", bPhone); syncTextNodeValue("builderPhone", bPhone); }
          applyGraphics();
          renderStudio();
          showToast(state.lang === "hi" ? "बैनर व ब्रांडिंग सहेजी गई!" : "Graphics & brand saved!");
        });
      } else if (activeTab === "text") {
        const curLang = state.lang;
        const langMap = state.textOverrides[curLang] || {};
        const keyLabels = {
          invocation: { hi: "शीर्ष मंगलाचरण / श्लोक", en: "Top Ribbon Invocation" },
          ribbonQuote: { hi: "शीर्ष रिबन विचार", en: "Top Ribbon Quote" },
          heroBadge: { hi: "हीरो बैज", en: "Hero Badge" },
          heroTitle1: { hi: "मुख्य शीर्षक (पंक्ति 1)", en: "Hero Title Line 1" },
          heroTitle2: { hi: "मुख्य शीर्षक (पंक्ति 2)", en: "Hero Title Line 2" },
          heroMantra: { hi: "हीरो मंत्र", en: "Hero Mantra" },
          heroSubtitle: { hi: "हीरो विवरण", en: "Hero Subtitle" },
          heritageHeading: { hi: "परिचय मुख्य शीर्षक", en: "Heritage Heading" },
          heritageP1: { hi: "परिचय पैराग्राफ 1", en: "Heritage Paragraph 1" },
          heritageP2: { hi: "परिचय पैराग्राफ 2", en: "Heritage Paragraph 2" },
          philosophyQuote: { hi: "प्रेरणादायक विचार", en: "Philosophy Quote" },
          officeAddr: { hi: "कार्यालय पता", en: "Office Address" },
          officePhoneShort: { hi: "फ़ोन नंबर (छोटा / हेडर)", en: "Phone (Header/Footer)" },
          officePhoneVal: { hi: "हेल्पलाइन नंबर (संपर्क पेज)", en: "Helpline Phones (Contact)" },
          officeEmailVal: { hi: "ईमेल पता", en: "Email Address" },
          officeTime: { hi: "कार्यालय समय", en: "Office Hours" },
          footerDesc: { hi: "फ़ुटर परिचय", en: "Footer Description" },
          footerCopy: { hi: "कॉपीराइट पंक्ति", en: "Copyright Line" },
          footerMotto: { hi: "फ़ुटर उद्घोष", en: "Footer Motto" }
        };
        const priorityKeys = Object.keys(keyLabels);
        const allKeys = [...priorityKeys, ...Object.keys(I18N[curLang]).filter(k => !priorityKeys.includes(k))];

        body.innerHTML = `
          <div class="inline-mode-banner">
            <div style="font-size:0.86rem; color:var(--ink-700);">
              <strong style="color:var(--maroon-800);">✍️ ${curLang === "hi" ? "सीधा लाइव टेक्स्ट एडिट मोड" : "Direct Live Inline Edit Mode"}</strong><br/>
              ${curLang === "hi" ? "चालू करके पेज के किसी भी टेक्स्ट पर क्लिक करें और सीधे टाइप करें।" : "Turn on to click and edit any text directly on the page."}
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="toggle-inline-edit-btn">
              ${state.textEditMode ? (curLang === "hi" ? "एडिट मोड बंद करें" : "Exit Edit Mode") : (curLang === "hi" ? "ऑन-पेज एडिट शुरू करें" : "Start On-Page Editing")}
            </button>
          </div>
          <div class="form-row-2" style="grid-template-columns:1fr auto;">
            <input type="text" class="input-control" id="studio-text-search" placeholder="${curLang === "hi" ? "कोई भी टेक्स्ट या हेडिंग खोजें..." : "Search any heading, address or label..."}" />
            <button type="button" class="btn btn-outline btn-sm" id="reset-all-text-btn">${curLang === "hi" ? "सभी टेक्स्ट रीसेट" : "Reset All"}</button>
          </div>
          <div class="text-editor-list" id="studio-text-list"></div>
        `;

        document.getElementById("toggle-inline-edit-btn").addEventListener("click", () => {
          closeModal();
          setInlineTextEditMode(!state.textEditMode);
        });

        document.getElementById("reset-all-text-btn").addEventListener("click", () => {
          if (!window.confirm(curLang === "hi" ? "क्या आप सभी कस्टम टेक्स्ट बदलाव रीसेट करना चाहते हैं?" : "Reset all custom text edits back to defaults?")) return;
          state.textOverrides = { hi: {}, en: {} };
          localStorage.removeItem(STORAGE_KEYS.text);
          applyLanguage(state.lang);
          renderStudio();
          showToast(curLang === "hi" ? "सभी टेक्स्ट डिफ़ॉल्ट पर रीसेट हो गए।" : "All texts restored to defaults.");
        });

        const renderTextItems = () => {
          const q = (document.getElementById("studio-text-search").value || "").trim().toLowerCase();
          const listEl = document.getElementById("studio-text-list");
          const filtered = allKeys.filter(k => {
            if (!q) return priorityKeys.includes(k);
            const curVal = t(k).toLowerCase();
            const lbl = (keyLabels[k] ? keyLabels[k][curLang] : "").toLowerCase();
            return k.toLowerCase().includes(q) || curVal.includes(q) || lbl.includes(q);
          }).slice(0, 40);

          if (!filtered.length) {
            listEl.innerHTML = `<div class="empty-state">${curLang === "hi" ? "कोई मिलता हुआ टेक्स्ट नहीं मिला।" : "No matching text found."}</div>`;
            return;
          }

          listEl.innerHTML = filtered.map(k => {
            const val = t(k);
            const isModified = Object.prototype.hasOwnProperty.call(state.textOverrides[curLang] || {}, k);
            const label = keyLabels[k] ? keyLabels[k][curLang] : k;
            const useTextarea = val.length > 65;
            return `
              <div class="text-editor-item">
                <div class="text-editor-item-head">
                  <span><strong>${esc(label)}</strong> ${isModified ? `<span class="text-modified-dot">• ${curLang === "hi" ? "बदला गया" : "edited"}</span>` : ""}</span>
                  ${isModified ? `<button type="button" class="edit-chip-btn" data-reset-key="${esc(k)}" style="padding:2px 8px;">↺</button>` : ""}
                </div>
                ${useTextarea
                  ? `<textarea rows="2" class="textarea-control" data-text-key="${esc(k)}">${esc(val)}</textarea>`
                  : `<input type="text" class="input-control" data-text-key="${esc(k)}" value="${esc(val)}" />`}
              </div>`;
          }).join("");

          listEl.querySelectorAll("[data-text-key]").forEach(input => {
            input.addEventListener("input", () => {
              const key = input.dataset.textKey;
              setTextOverride(key, input.value);
              syncTextNodeValue(key, input.value);
              if (key === "brandName" || key === "brandSub") applyGraphics();
            });
          });

          listEl.querySelectorAll("[data-reset-key]").forEach(btn => {
            btn.addEventListener("click", () => {
              const key = btn.dataset.resetKey;
              if (state.textOverrides[curLang]) delete state.textOverrides[curLang][key];
              saveJSONSafe(STORAGE_KEYS.text, state.textOverrides);
              syncTextNodeValue(key, t(key));
              renderTextItems();
            });
          });
        };

        document.getElementById("studio-text-search").addEventListener("input", renderTextItems);
        renderTextItems();
      } else {
        body.innerHTML = `
          <form class="form-grid" id="add-gallery-form" style="background:var(--ivory-100); border:1px solid var(--border-gold); border-radius:12px; padding:14px;">
            <div class="form-row-2">
              <div class="form-field">
                <label>${state.lang === "hi" ? "श्रेणी" : "Category"}</label>
                <select id="gal-new-cat" class="select-control">
                  <option value="utsav">${esc(t("galUtsav"))}</option>
                  <option value="seva">${esc(t("galSeva"))}</option>
                  <option value="shiksha">${esc(t("galShiksha"))}</option>
                </select>
              </div>
              <div class="form-field">
                <label>${state.lang === "hi" ? "कैप्शन *" : "Caption *"}</label>
                <input type="text" id="gal-new-cap" class="input-control" required placeholder="उदा. जयंती शोभायात्रा 2026" />
              </div>
            </div>
            <div class="form-row-2">
              <div class="form-field">
                <label>${state.lang === "hi" ? "फोटो अपलोड करें" : "Upload Photo"}</label>
                <input type="file" id="gal-new-file" class="input-control" accept="image/*" />
              </div>
              <div class="form-field">
                <label>${state.lang === "hi" ? "या Image URL दें" : "Or Image URL"}</label>
                <input type="url" id="gal-new-url" class="input-control" placeholder="https://..." />
              </div>
            </div>
            <button type="submit" class="btn btn-primary btn-sm">+ ${state.lang === "hi" ? "गैलरी में फोटो जोड़ें" : "Add Photo to Gallery"}</button>
          </form>

          <div class="gallery-admin-list">
            ${state.gallery.map((g, i) => `
              <div class="gallery-admin-item">
                <img src="${esc(g.src)}" alt="" />
                <div class="gallery-admin-meta">
                  <strong>${esc(state.lang === "hi" ? g.captionHi : g.captionEn)}</strong>
                  <span style="color:var(--ink-500);">${esc(state.lang === "hi" ? g.catHi : g.catEn)}</span>
                </div>
                <button type="button" class="delete-row-btn" data-del-gal="${i}" title="Delete">🗑️</button>
              </div>
            `).join("")}
          </div>
          <div style="display:flex; justify-content:flex-end; margin-top:12px;">
            <button type="button" class="btn btn-outline btn-sm" id="rst-gallery-btn">${state.lang === "hi" ? "डिफ़ॉल्ट गैलरी रीसेट करें" : "Reset Default Gallery"}</button>
          </div>
        `;

        const catMap = {
          utsav: { hi: "उत्सव एवं जयंती", en: "Festival & Jayanti" },
          seva: { hi: "धर्मशाला एवं सेवा", en: "Dharamshala & Seva" },
          shiksha: { hi: "शिक्षा प्रकल्प", en: "Education Wing" }
        };

        document.getElementById("add-gallery-form").addEventListener("submit", async e => {
          e.preventDefault();
          const cat = document.getElementById("gal-new-cat").value;
          const cap = document.getElementById("gal-new-cap").value.trim();
          const fileInput = document.getElementById("gal-new-file");
          const urlVal = document.getElementById("gal-new-url").value.trim();
          let src = urlVal;
          if (fileInput.files && fileInput.files[0]) {
            try {
              src = await resizeImageFile(fileInput.files[0], 900, 0.78);
            } catch {
              showToast(state.lang === "hi" ? "फोटो लोड नहीं हो सकी।" : "Could not read photo.");
              return;
            }
          }
          if (!src) {
            showToast(state.lang === "hi" ? "कृपया फोटो अपलोड करें या URL डालें।" : "Please upload a photo or enter a URL.");
            return;
          }
          state.gallery.unshift({
            src,
            cat,
            catHi: catMap[cat].hi,
            catEn: catMap[cat].en,
            captionHi: cap,
            captionEn: cap
          });
          if (saveJSONSafe(STORAGE_KEYS.gallery, state.gallery)) {
            renderGallery();
            renderStudio();
            showToast(state.lang === "hi" ? "नई फोटो गैलरी में जुड़ गई!" : "Photo added to gallery!");
          }
        });

        body.querySelectorAll("[data-del-gal]").forEach(btn => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.delGal);
            state.gallery.splice(idx, 1);
            saveJSONSafe(STORAGE_KEYS.gallery, state.gallery);
            renderGallery();
            renderStudio();
          });
        });

        document.getElementById("rst-gallery-btn").addEventListener("click", () => {
          state.gallery = JSON.parse(JSON.stringify(DATA.gallery));
          localStorage.removeItem(STORAGE_KEYS.gallery);
          renderGallery();
          renderStudio();
          showToast(state.lang === "hi" ? "डिफ़ॉल्ट गैलरी रीस्टोर की गई।" : "Default gallery restored.");
        });
      }
    }

    renderStudio();
  }

  document.getElementById("nav-studio-btn").addEventListener("click", () => openAdminStudioModal("theme"));
  document.getElementById("drawer-studio-btn").addEventListener("click", () => openAdminStudioModal("theme"));
  document.getElementById("manage-gallery-btn").addEventListener("click", () => openAdminStudioModal("gallery"));
  const editBuilderBtnEl = document.getElementById("edit-builder-btn");
  if (editBuilderBtnEl) editBuilderBtnEl.addEventListener("click", () => openAdminStudioModal("graphics"));

  document.getElementById("unlock-census-btn").addEventListener("click", () => openLoginModal());

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone ? structuredClone(fallback) : JSON.parse(JSON.stringify(fallback));
      return JSON.parse(raw);
    } catch {
      return JSON.parse(JSON.stringify(fallback));
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota issues
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    const langOverrides = state.textOverrides && state.textOverrides[state.lang];
    if (langOverrides && Object.prototype.hasOwnProperty.call(langOverrides, key)) {
      return langOverrides[key];
    }
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.hi[key] || key;
  }

  function setTextOverride(key, val) {
    if (!state.textOverrides) state.textOverrides = { hi: {}, en: {} };
    if (!state.textOverrides[state.lang]) state.textOverrides[state.lang] = {};
    const baseVal = I18N[state.lang][key];
    if (val === baseVal) {
      delete state.textOverrides[state.lang][key];
    } else {
      state.textOverrides[state.lang][key] = val;
    }
    saveJSONSafe(STORAGE_KEYS.text, state.textOverrides);
  }

  function syncTextNodeValue(key, val) {
    document.querySelectorAll(`[data-i18n="${key}"]`).forEach(el => {
      if (document.activeElement !== el) el.textContent = val;
    });
    if (key === "pageTitle") document.title = val;
  }

  function setInlineTextEditMode(enabled) {
    if (enabled && !isAdmin()) {
      showToast(t("adminOnlyToast"));
      return;
    }
    state.textEditMode = Boolean(enabled);
    document.body.classList.toggle("text-edit-mode", state.textEditMode);
    const bar = document.getElementById("inline-edit-bar");
    const msg = document.getElementById("inline-edit-bar-msg");
    const doneBtn = document.getElementById("inline-edit-done-btn");
    bar.style.display = state.textEditMode ? "flex" : "none";
    if (msg) {
      msg.textContent =
        state.lang === "hi"
          ? `टेक्स्ट एडिट मोड (${state.lang.toUpperCase()}) — किसी भी टेक्स्ट पर क्लिक कर सीधे लिखें (auto-save)`
          : `Text Edit Mode (${state.lang.toUpperCase()}) — click any highlighted text to edit directly (auto-save)`;
    }
    if (doneBtn) doneBtn.textContent = state.lang === "hi" ? "✓ हो गया" : "✓ Done";

    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (state.textEditMode) {
        el.setAttribute("contenteditable", "true");
        el.setAttribute("spellcheck", "false");
      } else {
        el.removeAttribute("contenteditable");
        el.removeAttribute("spellcheck");
      }
    });
  }

  // Prevent links/buttons inside inline edit mode from navigating while editing
  document.addEventListener("click", e => {
    if (!state.textEditMode) return;
    const editable = e.target.closest("[data-i18n]");
    if (editable && !e.target.closest("#inline-edit-bar") && !e.target.closest("#modal-backdrop")) {
      const linkOrBtn = editable.closest("a, button");
      if (linkOrBtn) e.preventDefault();
    }
  }, true);

  document.addEventListener("input", e => {
    if (!state.textEditMode) return;
    const el = e.target.closest("[data-i18n]");
    if (!el) return;
    const key = el.dataset.i18n;
    const val = el.textContent;
    setTextOverride(key, val);
    syncTextNodeValue(key, val);
  });

  document.addEventListener("keydown", e => {
    if (!state.textEditMode) return;
    const el = e.target.closest("[data-i18n]");
    if (el && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      el.blur();
    }
  });

  document.getElementById("inline-edit-done-btn").addEventListener("click", () => {
    setInlineTextEditMode(false);
    showToast(state.lang === "hi" ? "सभी टेक्स्ट बदलाव सहेजे गए!" : "All text edits saved!");
  });

  function gotraLabel(enName) {
    const g = DATA.gotras.find(item => item.en === enName || item.hi === enName);
    if (!g) return enName;
    return state.lang === "hi" ? g.hi : g.en;
  }

  // Toast Notification
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    const msgEl = document.getElementById("toast-msg");
    msgEl.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
  }

  // Modal helpers
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalContent = document.getElementById("modal-content");

  function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    document.getElementById("modal-dialog").classList.remove("wide-modal");
    document.body.style.overflow = "";
  }

  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Lightbox helpers
  const lbBackdrop = document.getElementById("lightbox-backdrop");
  const lbImg = document.getElementById("lightbox-img");
  const lbCat = document.getElementById("lightbox-cat");
  const lbCaption = document.getElementById("lightbox-caption");

  function openLightbox(idx) {
    state.lightboxIndex = idx;
    updateLightbox();
    lbBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lbBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const item = state.visibleGallery[state.lightboxIndex];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = state.lang === "hi" ? item.captionHi : item.captionEn;
    lbCat.textContent = state.lang === "hi" ? item.catHi : item.catEn;
    lbCaption.textContent = state.lang === "hi" ? item.captionHi : item.captionEn;
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lbBackdrop.addEventListener("click", e => {
    if (e.target === lbBackdrop) closeLightbox();
  });
  document.getElementById("lb-prev").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.visibleGallery.length) % state.visibleGallery.length;
    updateLightbox();
  });
  document.getElementById("lb-next").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.visibleGallery.length;
    updateLightbox();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (modalBackdrop.classList.contains("open")) closeModal();
      if (lbBackdrop.classList.contains("open")) closeLightbox();
      closeDrawer();
    } else if (lbBackdrop.classList.contains("open")) {
      if (e.key === "ArrowLeft") document.getElementById("lb-prev").click();
      if (e.key === "ArrowRight") document.getElementById("lb-next").click();
    }
  });

  // Mobile Drawer
  const drawer = document.getElementById("mobile-drawer");
  function openDrawer() {
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.getElementById("menu-toggle").addEventListener("click", openDrawer);
  document.getElementById("drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("click", e => {
    if (e.target === drawer) closeDrawer();
  });
  drawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));

  // Sticky Header + Back to Top + Scroll Spy
  const header = document.getElementById("site-header");
  const backTop = document.getElementById("back-top");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 24);
    backTop.classList.toggle("visible", y > 500);

    let current = "";
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 130) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
    });
  }, { passive: true });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Apply Language
  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    document.title = t("pageTitle");

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });

    populateGotraSelects();
    renderGotras();
    renderCommittee();
    renderNews();
    renderEvents();
    renderGallery();
    renderCensus();
    renderMatrimonial();
    applyGraphics();
    updateAuthUI();
    if (state.textEditMode) setInlineTextEditMode(true);
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Populate Gotra Dropdowns
  function populateGotraSelects() {
    const censusSelect = document.getElementById("census-gotra-filter");
    const cenFormSelect = document.getElementById("cen-gotra");
    const matriSelect = document.getElementById("matri-gotra-filter");

    const curCensus = state.censusGotra;
    const curMatri = state.matriGotra;
    const curCenForm = cenFormSelect.value;

    const optsHtml = DATA.gotras
      .map(g => `<option value="${esc(g.en)}">${esc(state.lang === "hi" ? `${g.hi} (${g.en})` : g.en)}</option>`)
      .join("");

    censusSelect.innerHTML = `<option value="all">${esc(t("allGotrasOpt"))}</option>${optsHtml}`;
    matriSelect.innerHTML = `<option value="all">${esc(t("allGotrasOpt"))}</option>${optsHtml}`;
    cenFormSelect.innerHTML = optsHtml;

    censusSelect.value = curCensus || "all";
    matriSelect.value = curMatri || "all";
    if (curCenForm) cenFormSelect.value = curCenForm;
  }

  // Render 18 Gotras
  function renderGotras() {
    const query = (document.getElementById("gotra-search").value || "").trim().toLowerCase();
    const grid = document.getElementById("gotra-grid");
    const filtered = DATA.gotras.filter(g => {
      if (!query) return true;
      return (
        g.hi.toLowerCase().includes(query) ||
        g.en.toLowerCase().includes(query) ||
        g.rishiHi.toLowerCase().includes(query) ||
        g.rishiEn.toLowerCase().includes(query)
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">${state.lang === "hi" ? "कोई गोत्र नहीं मिला।" : "No matching gotra found."}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        g => `
        <button type="button" class="gotra-tile" data-gotra-id="${g.id}">
          <span class="gotra-num">${g.id}</span>
          <span class="gotra-name">${esc(state.lang === "hi" ? g.hi : g.en)}</span>
          <span class="gotra-rishi">${esc(state.lang === "hi" ? g.rishiHi : g.rishiEn)}</span>
        </button>`
      )
      .join("");

    grid.querySelectorAll(".gotra-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        const g = DATA.gotras.find(item => item.id === Number(tile.dataset.gotraId));
        if (!g) return;
        openModal(`
          <div style="text-align:center;">
            <div style="font-size:2.4rem; margin-bottom:6px;">🪷</div>
            <div style="font-size:0.78rem; letter-spacing:0.12em; text-transform:uppercase; color:var(--saffron-700); font-weight:700;">
              ${state.lang === "hi" ? `गोत्र क्रम #${g.id}` : `Gotra #${g.id} of 18`}
            </div>
            <h3 class="modal-title" style="margin:6px 0 4px; font-size:1.75rem;">
              ${esc(state.lang === "hi" ? `${g.hi} (${g.en})` : `${g.en} (${g.hi})`)}
            </h3>
            <p style="margin:0 0 16px; color:var(--gold-700); font-weight:700;">
              ${esc(state.lang === "hi" ? `संबंधित ऋषि: ${g.rishiHi}` : `Associated Rishi: ${g.rishiEn}`)}
            </p>
            <div style="background:var(--ivory-100); border:1px solid var(--border-gold); border-radius:14px; padding:16px; text-align:left; font-size:0.95rem; color:var(--ink-700);">
              <p style="margin:0 0 10px;">${esc(state.lang === "hi" ? g.noteHi : g.noteEn)}</p>
              <p style="margin:0; font-size:0.86rem; color:var(--maroon-800); font-weight:600;">
                ${state.lang === "hi" ? "कुलदेवी: माँ आद्य महालक्ष्मी • मूल धाम: श्री अग्रोहा धाम" : "Kuldevi: Maa Aadya Mahalakshmi • Origin: Shri Agroha Dham"}
              </p>
            </div>
            <button type="button" class="btn btn-maroon btn-sm" style="margin-top:18px;" id="modal-ok-btn">${esc(t("btnClose"))}</button>
          </div>
        `);
        document.getElementById("modal-ok-btn").addEventListener("click", closeModal);
      });
    });
  }

  document.getElementById("gotra-search").addEventListener("input", renderGotras);

  // Render Committee (Admin can edit photo & data, add/delete members)
  function renderCommittee() {
    const grid = document.getElementById("committee-grid");
    const adminActive = isAdmin();
    const list = state.committee.filter(m => state.committeeWing === "all" || m.wing === state.committeeWing);
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">${state.lang === "hi" ? "इस प्रकोष्ठ में कोई पदाधिकारी नहीं है।" : "No members in this wing yet."}</div>`;
      return;
    }

    grid.innerHTML = list
      .map(m => {
        const nameTxt = state.lang === "hi" ? m.nameHi : m.nameEn;
        const avatarContent = m.photo
          ? `<img src="${esc(m.photo)}" alt="${esc(nameTxt)}" />`
          : esc(m.initials || (nameTxt[0] || "अ"));
        return `
          <article class="member-card">
            <div class="member-avatar">${avatarContent}</div>
            <div class="member-role-badge">${esc(state.lang === "hi" ? m.roleHi : m.roleEn)}</div>
            <h3 class="member-name">${esc(nameTxt)}</h3>
            <p class="member-meta">
              ${esc(state.lang === "hi" ? `गोत्र: ${m.gotraHi} • ${m.areaHi}` : `Gotra: ${m.gotraEn} • ${m.areaEn}`)}
            </p>
            <div class="member-contact-row">
              <span>📞</span><span>${esc(m.phone)}</span>
            </div>
            ${
              adminActive
                ? `<div class="card-admin-actions" style="justify-content:center; margin-top:12px;">
                    <button type="button" class="edit-chip-btn" data-edit-cm="${esc(m.id)}">✏️ ${esc(t("btnEdit"))}</button>
                    <button type="button" class="del-chip-btn" data-del-cm="${esc(m.id)}">🗑️ ${esc(t("btnDelete"))}</button>
                  </div>`
                : ""
            }
          </article>`;
      })
      .join("");

    if (adminActive) {
      grid.querySelectorAll("[data-edit-cm]").forEach(btn => {
        btn.addEventListener("click", () => {
          const member = state.committee.find(item => item.id === btn.dataset.editCm);
          if (member) openCommitteeEditorModal(member);
        });
      });
      grid.querySelectorAll("[data-del-cm]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.delCm;
          if (!window.confirm(state.lang === "hi" ? "क्या आप वाकई इस पदाधिकारी को हटाना चाहते हैं?" : "Remove this committee member?")) return;
          state.committee = state.committee.filter(item => item.id !== id);
          saveJSONSafe(STORAGE_KEYS.committee, state.committee);
          renderCommittee();
          showToast(state.lang === "hi" ? "पदाधिकारी को सूची से हटाया गया।" : "Committee member removed.");
        });
      });
    }
  }

  function openCommitteeEditorModal(existing) {
    if (!isAdmin()) {
      showToast(t("adminOnlyToast"));
      return;
    }
    const isEdit = Boolean(existing);
    let tempPhoto = existing ? (existing.photo || "") : "";

    openModal(`
      <h3 class="modal-title">${esc(isEdit ? t("cmModalEdit") : t("cmModalAdd"))}</h3>
      <form class="form-grid" id="cm-editor-form">
        <div class="graphic-editor-card" style="margin-bottom:4px;">
          <div class="graphic-preview circle" id="cm-photo-preview" style="display:grid; place-items:center; overflow:hidden; background:linear-gradient(135deg, var(--gold-300), var(--saffron-500)); font-size:1.5rem; font-weight:800; color:var(--maroon-950);">
            ${tempPhoto ? `<img src="${esc(tempPhoto)}" style="width:100%; height:100%; object-fit:cover; object-position:top center;" />` : esc(existing ? existing.initials : "🙏")}
          </div>
          <div>
            <strong style="color:var(--maroon-900); font-size:0.9rem;">${state.lang === "hi" ? "पदाधिकारी की फोटो" : "Member Photo"}</strong>
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin:8px 0;">
              <label class="file-upload-label">📁 ${state.lang === "hi" ? "फोटो अपलोड" : "Upload Photo"}<input type="file" id="cm-photo-file" accept="image/*" /></label>
              <button type="button" class="btn btn-outline btn-sm" id="cm-photo-clear">${state.lang === "hi" ? "फोटो हटाएँ" : "Clear Photo"}</button>
            </div>
            <input type="url" id="cm-photo-url" class="input-control" placeholder="https://... (Optional Image URL)" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="cm-wing">${esc(t("lblWing"))}</label>
            <select id="cm-wing" class="select-control">
              <option value="core" ${!existing || existing.wing === "core" ? "selected" : ""}>${esc(t("tabCore"))}</option>
              <option value="patron" ${existing && existing.wing === "patron" ? "selected" : ""}>${esc(t("tabPatron"))}</option>
              <option value="mahila" ${existing && existing.wing === "mahila" ? "selected" : ""}>${esc(t("tabMahila"))}</option>
              <option value="youth" ${existing && existing.wing === "youth" ? "selected" : ""}>${esc(t("tabYouth"))}</option>
            </select>
          </div>
          <div class="form-field">
            <label for="cm-phone">${esc(t("lblPhone"))}</label>
            <input type="text" id="cm-phone" class="input-control" required value="${esc(existing ? existing.phone : "+91 98XXX XX000")}" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="cm-name-hi">${state.lang === "hi" ? "पूरा नाम (हिंदी) *" : "Full Name (Hindi) *"}</label>
            <input type="text" id="cm-name-hi" class="input-control" required value="${esc(existing ? existing.nameHi : "")}" />
          </div>
          <div class="form-field">
            <label for="cm-name-en">${state.lang === "hi" ? "Name (English - वैकल्पिक)" : "Full Name (English)"}</label>
            <input type="text" id="cm-name-en" class="input-control" value="${esc(existing ? existing.nameEn : "")}" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="cm-role-hi">${esc(t("lblRoleHi"))}</label>
            <input type="text" id="cm-role-hi" class="input-control" required value="${esc(existing ? existing.roleHi : "")}" />
          </div>
          <div class="form-field">
            <label for="cm-role-en">${esc(t("lblRoleEn"))}</label>
            <input type="text" id="cm-role-en" class="input-control" value="${esc(existing ? existing.roleEn : "")}" />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label for="cm-gotra">${esc(t("lblGotraField"))}</label>
            <input type="text" id="cm-gotra" class="input-control" required value="${esc(existing ? (state.lang === "hi" ? existing.gotraHi : existing.gotraEn) : "गर्ग")}" />
          </div>
          <div class="form-field">
            <label for="cm-area">${esc(t("lblMemberArea"))}</label>
            <input type="text" id="cm-area" class="input-control" required value="${esc(existing ? (state.lang === "hi" ? existing.areaHi : existing.areaEn) : "मुख्य शाखा")}" />
          </div>
        </div>

        <button type="submit" class="btn btn-primary">${esc(t("btnSaveChanges"))}</button>
      </form>
    `);

    const refreshPreview = () => {
      const box = document.getElementById("cm-photo-preview");
      box.innerHTML = tempPhoto
        ? `<img src="${esc(tempPhoto)}" style="width:100%; height:100%; object-fit:cover; object-position:top center;" />`
        : esc(existing ? existing.initials : "🙏");
    };

    document.getElementById("cm-photo-file").addEventListener("change", async e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        tempPhoto = await resizeImageFile(file, 420, 0.8);
        refreshPreview();
      } catch {
        showToast(state.lang === "hi" ? "फोटो लोड नहीं हो सकी।" : "Could not load photo.");
      }
    });

    document.getElementById("cm-photo-clear").addEventListener("click", () => {
      tempPhoto = "";
      document.getElementById("cm-photo-url").value = "";
      refreshPreview();
    });

    document.getElementById("cm-editor-form").addEventListener("submit", evt => {
      evt.preventDefault();
      if (!isAdmin()) return;
      const urlOverride = document.getElementById("cm-photo-url").value.trim();
      const finalPhoto = urlOverride || tempPhoto;
      const nameHi = document.getElementById("cm-name-hi").value.trim();
      const nameEn = document.getElementById("cm-name-en").value.trim() || nameHi;
      const roleHi = document.getElementById("cm-role-hi").value.trim();
      const roleEn = document.getElementById("cm-role-en").value.trim() || roleHi;
      const gotraVal = document.getElementById("cm-gotra").value.trim();
      const areaVal = document.getElementById("cm-area").value.trim();
      const cleanName = nameHi.replace(/^(श्री|श्रीमती|डॉ\.|सीए|Shri|Smt\.|Dr\.|CA)\s*/i, "");
      const initials = existing ? existing.initials : (cleanName.slice(0, 2) || "अ");

      const payload = {
        id: existing ? existing.id : `cm-${Date.now()}`,
        photo: finalPhoto,
        wing: document.getElementById("cm-wing").value,
        initials,
        nameHi,
        nameEn,
        roleHi,
        roleEn,
        gotraHi: gotraVal,
        gotraEn: existing && state.lang === "hi" && gotraVal === existing.gotraHi ? existing.gotraEn : gotraVal,
        areaHi: areaVal,
        areaEn: existing && state.lang === "hi" && areaVal === existing.areaHi ? existing.areaEn : areaVal,
        phone: document.getElementById("cm-phone").value.trim()
      };

      if (isEdit) {
        state.committee = state.committee.map(item => (item.id === existing.id ? payload : item));
      } else {
        state.committee.push(payload);
      }

      if (saveJSONSafe(STORAGE_KEYS.committee, state.committee)) {
        renderCommittee();
        closeModal();
        showToast(
          state.lang === "hi"
            ? isEdit ? "कार्यकारिणी सदस्य अपडेट हो गया!" : "नया पदाधिकारी जोड़ा गया!"
            : isEdit ? "Committee member updated!" : "New committee member added!"
        );
      }
    });
  }

  document.getElementById("add-committee-btn").addEventListener("click", () => {
    if (!isAdmin()) {
      showToast(t("adminOnlyToast"));
      return;
    }
    openCommitteeEditorModal(null);
  });

  document.getElementById("committee-tabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#committee-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.committeeWing = btn.dataset.wing;
    renderCommittee();
  });

  // Sync Hero Featured Event Card with latest upcoming event
  function syncHeroFeaturedEvent() {
    const featured = state.events.find(ev => ev.status === "upcoming") || state.events[0];
    if (!featured) return;
    const titleEl = document.getElementById("hero-ev-title");
    const descEl = document.getElementById("hero-ev-desc");
    const dateEl = document.getElementById("hero-ev-date");
    const venueEl = document.getElementById("hero-ev-venue");
    const rsvpBtn = document.getElementById("hero-ev-rsvp-btn");
    if (!titleEl) return;

    titleEl.textContent = state.lang === "hi" ? featured.titleHi : featured.titleEn;
    descEl.textContent = state.lang === "hi" ? featured.descHi : featured.descEn;
    dateEl.textContent = `${featured.day} ${state.lang === "hi" ? featured.monthHi : featured.monthEn} ${featured.year} • ${state.lang === "hi" ? featured.timeHi : featured.timeEn}`;
    venueEl.textContent = state.lang === "hi" ? featured.venueHi : featured.venueEn;
    rsvpBtn.dataset.openRsvp = featured.id;
  }

  // Render News & Announcements Board
  function renderNews() {
    const grid = document.getElementById("news-grid");
    const logged = isLoggedIn();
    if (!state.news.length) {
      grid.innerHTML = `<div class="empty-state" style="background:rgba(255,252,245,0.12); color:var(--ivory-50);">${
        state.lang === "hi" ? "अभी कोई सूचना उपलब्ध नहीं है।" : "No news notices available yet."
      }</div>`;
      return;
    }

    grid.innerHTML = state.news
      .map(n => {
        const displayDate = n.date
          ? new Date(n.date + "T00:00:00").toLocaleDateString(state.lang === "hi" ? "hi-IN" : "en-IN", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            })
          : "";
        return `
          <article class="news-card">
            <div class="news-meta">
              <span class="gotra-pill">${esc(state.lang === "hi" ? n.catHi : n.catEn)}</span>
              <span class="news-date">🗓️ ${esc(displayDate)}</span>
            </div>
            <h4>${esc(state.lang === "hi" ? n.titleHi : n.titleEn)}</h4>
            <p>${esc(state.lang === "hi" ? n.descHi : n.descEn)}</p>
            ${
              logged
                ? `<div class="card-admin-actions">
                    <button type="button" class="edit-chip-btn" data-edit-news="${esc(n.id)}">✏️ ${esc(t("btnEdit"))}</button>
                    <button type="button" class="del-chip-btn" data-del-news="${esc(n.id)}">🗑️ ${esc(t("btnDelete"))}</button>
                  </div>`
                : ""
            }
          </article>`;
      })
      .join("");

    if (logged) {
      grid.querySelectorAll("[data-edit-news]").forEach(btn => {
        btn.addEventListener("click", () => {
          const item = state.news.find(n => n.id === btn.dataset.editNews);
          if (item) openNewsEditorModal(item);
        });
      });
      grid.querySelectorAll("[data-del-news]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.delNews;
          if (!window.confirm(state.lang === "hi" ? "क्या आप वाकई यह सूचना हटाना चाहते हैं?" : "Delete this news notice?")) return;
          state.news = state.news.filter(n => n.id !== id);
          saveJSON(STORAGE_KEYS.news, state.news);
          renderNews();
          showToast(state.lang === "hi" ? "सूचना हटा दी गई।" : "News notice deleted.");
        });
      });
    }
  }

  function openNewsEditorModal(existing) {
    const isEdit = Boolean(existing);
    const today = new Date().toISOString().slice(0, 10);
    openModal(`
      <h3 class="modal-title">${esc(isEdit ? t("newsModalEdit") : t("newsModalAdd"))}</h3>
      <form class="form-grid" id="news-editor-form">
        <div class="form-row-2">
          <div class="form-field">
            <label for="nw-date">${esc(t("lblDate"))} *</label>
            <input type="date" id="nw-date" class="input-control" required value="${esc(existing ? existing.date : today)}" />
          </div>
          <div class="form-field">
            <label for="nw-cat-hi">${esc(t("lblCategory"))} *</label>
            <input type="text" id="nw-cat-hi" class="input-control" required value="${esc(existing ? existing.catHi : "मुख्य सूचना")}" />
          </div>
        </div>
        <div class="form-field">
          <label for="nw-title-hi">${esc(t("lblTitleHi"))}</label>
          <input type="text" id="nw-title-hi" class="input-control" required value="${esc(existing ? existing.titleHi : "")}" />
        </div>
        <div class="form-field">
          <label for="nw-title-en">${esc(t("lblTitleEn"))}</label>
          <input type="text" id="nw-title-en" class="input-control" value="${esc(existing ? existing.titleEn : "")}" />
        </div>
        <div class="form-field">
          <label for="nw-desc-hi">${esc(t("lblDescHi"))}</label>
          <textarea id="nw-desc-hi" rows="3" class="textarea-control" required>${esc(existing ? existing.descHi : "")}</textarea>
        </div>
        <div class="form-field">
          <label for="nw-desc-en">${esc(t("lblDescEn"))}</label>
          <textarea id="nw-desc-en" rows="2" class="textarea-control">${esc(existing ? existing.descEn : "")}</textarea>
        </div>
        <button type="submit" class="btn btn-primary">${esc(t("btnSaveChanges"))}</button>
      </form>
    `);

    document.getElementById("news-editor-form").addEventListener("submit", evt => {
      evt.preventDefault();
      if (!isLoggedIn()) return openLoginModal();
      const titleHi = document.getElementById("nw-title-hi").value.trim();
      const titleEn = document.getElementById("nw-title-en").value.trim() || titleHi;
      const descHi = document.getElementById("nw-desc-hi").value.trim();
      const descEn = document.getElementById("nw-desc-en").value.trim() || descHi;
      const catHi = document.getElementById("nw-cat-hi").value.trim() || "सूचना";
      const payload = {
        id: existing ? existing.id : `nw-${Date.now()}`,
        date: document.getElementById("nw-date").value,
        catHi,
        catEn: existing && existing.catHi === catHi ? existing.catEn : catHi,
        titleHi,
        titleEn,
        descHi,
        descEn
      };
      if (isEdit) {
        state.news = state.news.map(n => (n.id === existing.id ? payload : n));
      } else {
        state.news.unshift(payload);
      }
      saveJSON(STORAGE_KEYS.news, state.news);
      renderNews();
      closeModal();
      showToast(
        state.lang === "hi"
          ? isEdit ? "सूचना सफलतापूर्वक अपडेट हो गई!" : "नई सूचना प्रकाशित हो गई!"
          : isEdit ? "Notice updated successfully!" : "New notice published!"
      );
    });
  }

  document.getElementById("add-news-btn").addEventListener("click", () => {
    requireLogin(() => openNewsEditorModal(null));
  });

  // Render Events
  function renderEvents() {
    syncHeroFeaturedEvent();
    const grid = document.getElementById("events-grid");
    const logged = isLoggedIn();
    const list = state.events.filter(ev => state.eventStatus === "all" || ev.status === state.eventStatus);
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">${state.lang === "hi" ? "कोई कार्यक्रम नहीं मिला।" : "No events found."}</div>`;
      return;
    }

    grid.innerHTML = list
      .map(ev => {
        const reserved = Number(state.rsvps[ev.id] || 0);
        const seatsLeft = Math.max(0, Number(ev.seats || 0) - reserved);
        const isUpcoming = ev.status === "upcoming";
        return `
          <article class="event-card">
            <div class="event-date-col">
              <div class="event-day">${esc(ev.day)}</div>
              <div class="event-month">${esc(state.lang === "hi" ? ev.monthHi : ev.monthEn)}</div>
              <div class="event-year">${esc(ev.year)}</div>
            </div>
            <div class="event-body">
              <div class="event-tags">
                <span class="tag ${isUpcoming ? "tag-upcoming" : "tag-past"}">
                  ${isUpcoming ? (state.lang === "hi" ? "आगामी" : "Upcoming") : (state.lang === "hi" ? "सम्पन्न" : "Past")}
                </span>
                ${reserved > 0 ? `<span class="tag" style="background:var(--success-bg); color:var(--success);">✓ ${state.lang === "hi" ? `${reserved} सीट सुरक्षित` : `${reserved} reserved`}</span>` : ""}
              </div>
              <h3>${esc(state.lang === "hi" ? ev.titleHi : ev.titleEn)}</h3>
              <p>${esc(state.lang === "hi" ? ev.descHi : ev.descEn)}</p>
              <div class="event-info-list">
                <span>🕒 ${esc(state.lang === "hi" ? ev.timeHi : ev.timeEn)}</span>
                <span>📍 ${esc(state.lang === "hi" ? ev.venueHi : ev.venueEn)}</span>
              </div>
              <div class="event-footer">
                ${
                  isUpcoming
                    ? `<span class="seat-count">${esc(t("seatsLeftPrefix"))} ${seatsLeft}</span>
                       <button type="button" class="btn btn-primary btn-sm" data-open-rsvp="${esc(ev.id)}">${esc(t("btnRsvp"))}</button>`
                    : `<span class="gotra-pill">${esc(t("btnCompleted"))}</span>`
                }
              </div>
              ${
                logged
                  ? `<div class="card-admin-actions">
                      <button type="button" class="edit-chip-btn" data-edit-event="${esc(ev.id)}">✏️ ${esc(t("btnEdit"))}</button>
                      <button type="button" class="del-chip-btn" data-del-event="${esc(ev.id)}">🗑️ ${esc(t("btnDelete"))}</button>
                    </div>`
                  : ""
              }
            </div>
          </article>`;
      })
      .join("");

    if (logged) {
      grid.querySelectorAll("[data-edit-event]").forEach(btn => {
        btn.addEventListener("click", () => {
          const ev = state.events.find(item => item.id === btn.dataset.editEvent);
          if (ev) openEventEditorModal(ev);
        });
      });
      grid.querySelectorAll("[data-del-event]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.delEvent;
          if (!window.confirm(state.lang === "hi" ? "क्या आप वाकई यह कार्यक्रम हटाना चाहते हैं?" : "Delete this event?")) return;
          state.events = state.events.filter(item => item.id !== id);
          saveJSON(STORAGE_KEYS.events, state.events);
          renderEvents();
          showToast(state.lang === "hi" ? "कार्यक्रम हटा दिया गया।" : "Event deleted.");
        });
      });
    }
  }

  function openEventEditorModal(existing) {
    const isEdit = Boolean(existing);
    openModal(`
      <h3 class="modal-title">${esc(isEdit ? t("eventModalEdit") : t("eventModalAdd"))}</h3>
      <form class="form-grid" id="event-editor-form">
        <div class="form-row-2">
          <div class="form-field">
            <label for="ev-status">${esc(t("lblStatus"))}</label>
            <select id="ev-status" class="select-control">
              <option value="upcoming" ${!existing || existing.status === "upcoming" ? "selected" : ""}>${state.lang === "hi" ? "आगामी (Upcoming)" : "Upcoming"}</option>
              <option value="past" ${existing && existing.status === "past" ? "selected" : ""}>${state.lang === "hi" ? "सम्पन्न (Past)" : "Past"}</option>
            </select>
          </div>
          <div class="form-field">
            <label for="ev-seats">${esc(t("lblSeats"))}</label>
            <input type="number" id="ev-seats" class="input-control" min="0" value="${esc(existing ? existing.seats : 150)}" required />
          </div>
        </div>
        <div class="form-row-4" style="grid-template-columns:1fr 1fr 1fr 1fr;">
          <div class="form-field">
            <label for="ev-day">${esc(t("lblDay"))} *</label>
            <input type="text" id="ev-day" class="input-control" required maxlength="2" value="${esc(existing ? existing.day : "15")}" />
          </div>
          <div class="form-field">
            <label for="ev-month-hi">${esc(t("lblMonthHi"))} *</label>
            <input type="text" id="ev-month-hi" class="input-control" required value="${esc(existing ? existing.monthHi : "नवंबर")}" />
          </div>
          <div class="form-field">
            <label for="ev-month-en">${esc(t("lblMonthEn"))}</label>
            <input type="text" id="ev-month-en" class="input-control" value="${esc(existing ? existing.monthEn : "NOV")}" />
          </div>
          <div class="form-field">
            <label for="ev-year">${esc(t("lblYear"))} *</label>
            <input type="text" id="ev-year" class="input-control" required maxlength="4" value="${esc(existing ? existing.year : "2026")}" />
          </div>
        </div>
        <div class="form-field">
          <label for="ev-title-hi">${esc(t("lblTitleHi"))}</label>
          <input type="text" id="ev-title-hi" class="input-control" required value="${esc(existing ? existing.titleHi : "")}" />
        </div>
        <div class="form-field">
          <label for="ev-title-en">${esc(t("lblTitleEn"))}</label>
          <input type="text" id="ev-title-en" class="input-control" value="${esc(existing ? existing.titleEn : "")}" />
        </div>
        <div class="form-field">
          <label for="ev-desc-hi">${esc(t("lblDescHi"))}</label>
          <textarea id="ev-desc-hi" rows="2" class="textarea-control" required>${esc(existing ? existing.descHi : "")}</textarea>
        </div>
        <div class="form-field">
          <label for="ev-desc-en">${esc(t("lblDescEn"))}</label>
          <textarea id="ev-desc-en" rows="2" class="textarea-control">${esc(existing ? existing.descEn : "")}</textarea>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="ev-time">${esc(t("lblTime"))} *</label>
            <input type="text" id="ev-time" class="input-control" required value="${esc(existing ? (state.lang === "hi" ? existing.timeHi : existing.timeEn) : "प्रातः 10:00 बजे")}" />
          </div>
          <div class="form-field">
            <label for="ev-venue">${esc(t("lblVenue"))} *</label>
            <input type="text" id="ev-venue" class="input-control" required value="${esc(existing ? (state.lang === "hi" ? existing.venueHi : existing.venueEn) : "श्री अग्रसेन भवन")}" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">${esc(t("btnSaveChanges"))}</button>
      </form>
    `);

    document.getElementById("event-editor-form").addEventListener("submit", evt => {
      evt.preventDefault();
      if (!isLoggedIn()) return openLoginModal();
      const titleHi = document.getElementById("ev-title-hi").value.trim();
      const titleEn = document.getElementById("ev-title-en").value.trim() || titleHi;
      const descHi = document.getElementById("ev-desc-hi").value.trim();
      const descEn = document.getElementById("ev-desc-en").value.trim() || descHi;
      const monthHi = document.getElementById("ev-month-hi").value.trim();
      const monthEn = document.getElementById("ev-month-en").value.trim() || monthHi;
      const timeVal = document.getElementById("ev-time").value.trim();
      const venueVal = document.getElementById("ev-venue").value.trim();

      const payload = {
        id: existing ? existing.id : `ev-${Date.now()}`,
        status: document.getElementById("ev-status").value,
        day: document.getElementById("ev-day").value.trim().padStart(2, "0"),
        monthHi,
        monthEn,
        year: document.getElementById("ev-year").value.trim(),
        titleHi,
        titleEn,
        descHi,
        descEn,
        timeHi: timeVal,
        timeEn: existing && state.lang === "hi" && timeVal === existing.timeHi ? existing.timeEn : timeVal,
        venueHi: venueVal,
        venueEn: existing && state.lang === "hi" && venueVal === existing.venueHi ? existing.venueEn : venueVal,
        seats: Math.max(0, Number(document.getElementById("ev-seats").value || 0))
      };

      if (isEdit) {
        state.events = state.events.map(item => (item.id === existing.id ? payload : item));
      } else {
        state.events.unshift(payload);
      }
      saveJSON(STORAGE_KEYS.events, state.events);
      renderEvents();
      closeModal();
      showToast(
        state.lang === "hi"
          ? isEdit ? "कार्यक्रम सफलतापूर्वक अपडेट हो गया!" : "नया कार्यक्रम जोड़ा गया!"
          : isEdit ? "Event updated successfully!" : "New event added!"
      );
    });
  }

  document.getElementById("add-event-btn").addEventListener("click", () => {
    requireLogin(() => openEventEditorModal(null));
  });

  document.getElementById("event-tabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#event-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.eventStatus = btn.dataset.status;
    renderEvents();
  });

  // Delegate RSVP button clicks (both hero card and event cards)
  document.addEventListener("click", e => {
    const btn = e.target.closest("[data-open-rsvp]");
    if (!btn) return;
    const ev = state.events.find(item => item.id === btn.dataset.openRsvp);
    if (!ev) return;

    openModal(`
      <h3 class="modal-title">${esc(t("rsvpModalTitle"))}</h3>
      <p style="margin:0 0 16px; color:var(--ink-500); font-size:0.92rem;">
        <strong>${esc(state.lang === "hi" ? ev.titleHi : ev.titleEn)}</strong><br/>
        📅 ${esc(ev.day)} ${esc(state.lang === "hi" ? ev.monthHi : ev.monthEn)} ${esc(ev.year)} • ${esc(state.lang === "hi" ? ev.venueHi : ev.venueEn)}
      </p>
      <form class="form-grid" id="rsvp-form">
        <div class="form-field">
          <label>${esc(t("lblFullName"))}</label>
          <input type="text" id="rsvp-name" class="input-control" required placeholder="श्री / श्रीमती ..." />
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label>${esc(t("lblPhone"))}</label>
            <input type="tel" id="rsvp-phone" class="input-control" required placeholder="98XXXXXXXX" />
          </div>
          <div class="form-field">
            <label>${esc(t("lblFamilyCount"))}</label>
            <input type="number" id="rsvp-seats" class="input-control" min="1" max="15" value="2" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary">${esc(t("btnConfirmRsvp"))}</button>
      </form>
    `);

    document.getElementById("rsvp-form").addEventListener("submit", evt => {
      evt.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const seats = Math.max(1, Number(document.getElementById("rsvp-seats").value || 1));
      state.rsvps[ev.id] = (state.rsvps[ev.id] || 0) + seats;
      saveJSON(STORAGE_KEYS.rsvps, state.rsvps);
      renderEvents();
      closeModal();
      showToast(
        state.lang === "hi"
          ? `धन्यवाद ${name}! ${seats} सीट सफलतापूर्वक सुरक्षित की गईं।`
          : `Thank you ${name}! ${seats} seat(s) reserved successfully.`
      );
    });
  });

  // Render Gallery
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    state.visibleGallery = state.gallery.filter(g => state.galleryCat === "all" || g.cat === state.galleryCat);
    grid.innerHTML = state.visibleGallery
      .map(
        (g, idx) => `
        <div class="gallery-item" data-gal-idx="${idx}" tabindex="0" role="button" aria-label="${esc(state.lang === "hi" ? g.captionHi : g.captionEn)}">
          <img src="${esc(g.src)}" alt="${esc(state.lang === "hi" ? g.captionHi : g.captionEn)}" loading="lazy" />
          <div class="gallery-overlay">
            <div class="gallery-cat">${esc(state.lang === "hi" ? g.catHi : g.catEn)}</div>
            <div class="gallery-caption">${esc(state.lang === "hi" ? g.captionHi : g.captionEn)}</div>
          </div>
        </div>`
      )
      .join("");

    grid.querySelectorAll(".gallery-item").forEach(item => {
      const open = () => openLightbox(Number(item.dataset.galIdx));
      item.addEventListener("click", open);
      item.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.getElementById("gallery-tabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#gallery-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.galleryCat = btn.dataset.cat;
    renderGallery();
  });

  // Helper: Household total count
  function censusTotal(rec) {
    return (Number(rec.male) || 0) + (Number(rec.female) || 0) + (Number(rec.children) || 0);
  }

  function updateFormLiveTotal() {
    const m = Math.max(0, Number(document.getElementById("cen-male").value || 0));
    const f = Math.max(0, Number(document.getElementById("cen-female").value || 0));
    const c = Math.max(0, Number(document.getElementById("cen-children").value || 0));
    const total = m + f + c;
    document.getElementById("census-live-total").textContent =
      state.lang === "hi" ? `कुल सदस्य: ${total}` : `Total: ${total}`;
  }

  ["cen-male", "cen-female", "cen-children"].forEach(id => {
    document.getElementById(id).addEventListener("input", updateFormLiveTotal);
  });

  // Render Samaj Janganana (Census) Section
  function renderCensus() {
    // 1. Live Overall KPIs
    let totalPop = 0;
    let totalMale = 0;
    let totalFemale = 0;
    const gotraPop = {};
    state.census.forEach(r => {
      const m = Number(r.male) || 0;
      const f = Number(r.female) || 0;
      const c = Number(r.children) || 0;
      const tot = m + f + c;
      totalPop += tot;
      totalMale += m;
      totalFemale += f;
      gotraPop[r.gotra] = (gotraPop[r.gotra] || 0) + tot;
    });

    document.getElementById("kpi-families").textContent = state.census.length.toLocaleString("en-IN");
    document.getElementById("kpi-total-pop").textContent = totalPop.toLocaleString("en-IN");
    document.getElementById("kpi-gender").textContent = `${totalMale} / ${totalFemale}`;
    document.getElementById("kpi-gotras").textContent = Object.keys(gotraPop).length;
    updateFormLiveTotal();

    // 2. Filtered Records Table
    const query = (document.getElementById("census-search").value || "").trim().toLowerCase();
    const gotra = state.censusGotra;
    const list = state.census.filter(r => {
      const matchGotra = gotra === "all" || r.gotra === gotra;
      const matchQ =
        !query ||
        r.head.toLowerCase().includes(query) ||
        r.area.toLowerCase().includes(query) ||
        (r.address || "").toLowerCase().includes(query) ||
        r.profession.toLowerCase().includes(query) ||
        r.gotra.toLowerCase().includes(query) ||
        r.id.toLowerCase().includes(query);
      return matchGotra && matchQ;
    });

    document.getElementById("census-count").textContent =
      state.lang === "hi" ? `${list.length} परिवार` : `${list.length} families`;

    const logged = isLoggedIn();
    const tbody = document.getElementById("census-tbody");
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="${logged ? 6 : 5}" style="text-align:center; padding:28px; color:var(--ink-500);">${
        state.lang === "hi" ? "कोई जनगणना रिकॉर्ड नहीं मिला।" : "No census records match your filter."
      }</td></tr>`;
    } else {
      tbody.innerHTML = list
        .map(r => {
          const tot = censusTotal(r);
          return `
            <tr>
              <td><span class="census-id-badge">${esc(r.id)}</span></td>
              <td>
                <div class="census-head-name">${esc(r.head)}</div>
                <div class="census-head-meta">${esc(r.area)} • ${esc(r.profession)}</div>
              </td>
              <td><span class="gotra-pill">${esc(gotraLabel(r.gotra))}</span></td>
              <td class="census-split">${Number(r.male) || 0} / ${Number(r.female) || 0} / ${Number(r.children) || 0}</td>
              <td><span class="census-total-pill">${tot}</span></td>
              ${logged ? `<td><button type="button" class="delete-row-btn" data-del-census="${esc(r.id)}" title="${state.lang === "hi" ? "हटाएँ" : "Delete"}">🗑️</button></td>` : ""}
            </tr>`;
        })
        .join("");

      if (logged) {
        tbody.querySelectorAll("[data-del-census]").forEach(btn => {
          btn.addEventListener("click", () => {
            const targetId = btn.dataset.delCensus;
            state.census = state.census.filter(item => item.id !== targetId);
            saveJSON(STORAGE_KEYS.census, state.census);
            renderCensus();
            showToast(state.lang === "hi" ? `रिकॉर्ड ${targetId} हटाया गया।` : `Record ${targetId} deleted.`);
          });
        });
      }
    }

    // 3. Top Gotra-wise Population Breakdown Bars
    const sorted = Object.entries(gotraPop)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
    const maxVal = sorted.length ? sorted[0][1] : 1;
    document.getElementById("census-breakdown-bars").innerHTML = sorted
      .map(([g, count]) => {
        const pct = Math.max(8, Math.round((count / maxVal) * 100));
        return `
          <div class="breakdown-row">
            <span class="breakdown-label">${esc(gotraLabel(g))}</span>
            <div class="breakdown-track"><div class="breakdown-fill" style="width:${pct}%;"></div></div>
            <span class="breakdown-val">${count}</span>
          </div>`;
      })
      .join("");
  }

  document.getElementById("census-search").addEventListener("input", renderCensus);
  document.getElementById("census-gotra-filter").addEventListener("change", e => {
    state.censusGotra = e.target.value;
    renderCensus();
  });

  // Export Census CSV (Login Required)
  document.getElementById("export-census-csv").addEventListener("click", () => {
    requireLogin(() => {
      const header = ["Census ID", "Head of Family", "Gotra", "Area", "Address", "Profession", "Mobile", "Male", "Female", "Children", "Seniors 60+", "Total Members"];
      const rows = state.census.map(r => [
        r.id,
        r.head,
        r.gotra,
        r.area,
        r.address || "",
        r.profession,
        r.phone,
        Number(r.male) || 0,
        Number(r.female) || 0,
        Number(r.children) || 0,
        Number(r.seniors) || 0,
        censusTotal(r)
      ]);
      const csv = [header, ...rows]
        .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
        .join("\r\n");
      const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "agarwal-samaj-janganana.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(state.lang === "hi" ? "जनगणना CSV फ़ाइल डाउनलोड हो गई!" : "Census CSV file downloaded!");
    });
  });

  // Census Form Submission (Login Required)
  document.getElementById("census-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!isLoggedIn()) {
      showToast(t("loginRequiredToast"));
      openLoginModal();
      return;
    }
    const head = document.getElementById("cen-head").value.trim();
    const gotra = document.getElementById("cen-gotra").value;
    const phone = document.getElementById("cen-phone").value.trim();
    const area = document.getElementById("cen-area").value.trim();
    const prof = document.getElementById("cen-prof").value.trim();
    const address = document.getElementById("cen-address").value.trim() || area;
    const male = Math.max(0, Number(document.getElementById("cen-male").value || 0));
    const female = Math.max(0, Number(document.getElementById("cen-female").value || 0));
    const children = Math.max(0, Number(document.getElementById("cen-children").value || 0));
    const seniors = Math.max(0, Number(document.getElementById("cen-seniors").value || 0));
    const total = male + female + children;

    if (total < 1) {
      showToast(state.lang === "hi" ? "कृपया कम से कम 1 सदस्य संख्या दर्ज करें।" : "Please enter at least 1 family member.");
      return;
    }

    const id = `JG-${1001 + state.census.length}`;
    const maskedPhone = phone.length >= 4 ? phone.slice(0, 2) + "XXX-XX" + phone.slice(-3) : phone;
    const rec = { id, head, gotra, area, address, profession: prof, phone: maskedPhone, male, female, children, seniors };

    state.census.unshift(rec);
    saveJSON(STORAGE_KEYS.census, state.census);
    renderCensus();
    e.target.reset();
    document.getElementById("cen-male").value = "2";
    document.getElementById("cen-female").value = "2";
    document.getElementById("cen-children").value = "0";
    document.getElementById("cen-seniors").value = "0";
    updateFormLiveTotal();

    openModal(`
      <h3 class="modal-title">${state.lang === "hi" ? "जनगणना प्रविष्टि सफल! 🙏" : "Census Entry Saved! 🙏"}</h3>
      <p style="margin:0 0 10px; font-size:0.9rem; color:var(--ink-500);">
        ${state.lang === "hi" ? "आपका परिवार जनगणना कॉलम में जुड़ गया है। आपकी पंजीकरण पावती:" : "Your household has been recorded in the census. Here is your acknowledgement slip:"}
      </p>
      <div class="digital-card">
        <div style="font-size:0.74rem; letter-spacing:0.12em; color:var(--saffron-400); text-transform:uppercase; font-weight:700;">
          ${esc(t("brandName"))} • JANGANANA SLIP
        </div>
        <h4>${esc(head)}</h4>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; font-size:0.88rem;">
          <div><span style="opacity:0.7;">${esc(t("thId"))}:</span> <strong>${esc(id)}</strong></div>
          <div><span style="opacity:0.7;">${esc(t("lblGotraField"))}:</span> <strong>${esc(gotraLabel(gotra))}</strong></div>
          <div><span style="opacity:0.7;">${state.lang === "hi" ? "क्षेत्र" : "Area"}:</span> <strong>${esc(area)}</strong></div>
          <div><span style="opacity:0.7;">${state.lang === "hi" ? "कुल सदस्य" : "Total"}:</span> <strong>${total} (${male}M / ${female}F / ${children}C)</strong></div>
          <div><span style="opacity:0.7;">${esc(t("lblSeniors"))}:</span> <strong>${seniors}</strong></div>
          <div><span style="opacity:0.7;">${state.lang === "hi" ? "व्यवसाय" : "Occupation"}:</span> <strong>${esc(prof)}</strong></div>
        </div>
        <div style="margin-top:12px; padding-top:10px; border-top:1px solid rgba(226,184,74,0.3); font-size:0.8rem; color:var(--gold-300);">
          ${esc(t("footerMotto"))}
        </div>
      </div>
      <div class="no-print" style="display:flex; gap:10px; justify-content:flex-end;">
        <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">${esc(t("btnPrint"))}</button>
        <button type="button" class="btn btn-maroon btn-sm" id="card-done-btn">${esc(t("btnClose"))}</button>
      </div>
    `);
    document.getElementById("card-done-btn").addEventListener("click", closeModal);
  });

  // Render Matrimonial Profiles
  function renderMatrimonial() {
    const grid = document.getElementById("matri-grid");
    const list = state.matrimonial.filter(p => {
      const okGender = state.matriGender === "all" || p.gender === state.matriGender;
      const okGotra = state.matriGotra === "all" || p.gotra === state.matriGotra;
      return okGender && okGotra;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state" style="background:rgba(255,252,245,0.12); color:var(--ivory-50);">${state.lang === "hi" ? "इस फ़िल्टर में कोई प्रोफाइल नहीं मिली।" : "No profiles found for this filter."}</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        p => `
        <article class="matri-card">
          <div class="matri-top">
            <div class="matri-avatar ${p.gender}">${p.gender === "bride" ? "👰" : "🤵"}</div>
            <div>
              <div class="matri-id">${esc(p.id)} • ${p.gender === "bride" ? (state.lang === "hi" ? "वधू" : "Bride") : (state.lang === "hi" ? "वर" : "Groom")}</div>
              <h3 class="matri-name">${esc(state.lang === "hi" ? p.nameHi : p.nameEn)}</h3>
            </div>
          </div>
          <div class="matri-specs">
            <div><span>${esc(t("lblAge"))} / ${esc(t("lblHeight"))}</span><strong>${p.age} yrs • ${esc(p.height)}</strong></div>
            <div><span>${esc(t("lblGotraField"))}</span><strong>${esc(gotraLabel(p.gotra))}</strong></div>
            <div><span>${esc(t("lblEdu"))}</span><strong>${esc(p.education)}</strong></div>
            <div><span>${esc(t("lblCity"))}</span><strong>${esc(state.lang === "hi" ? p.cityHi : p.cityEn)}</strong></div>
          </div>
          <p style="margin:0; font-size:0.86rem; color:var(--ink-700);">
            ${esc(state.lang === "hi" ? p.occupationHi : p.occupationEn)}
          </p>
          <button type="button" class="btn btn-maroon btn-sm" style="margin-top:auto;" data-view-profile="${esc(p.id)}">
            ${esc(t("btnViewBiodata"))}
          </button>
        </article>`
      )
      .join("");

    grid.querySelectorAll("[data-view-profile]").forEach(btn => {
      btn.addEventListener("click", () => {
        const p = state.matrimonial.find(item => item.id === btn.dataset.viewProfile);
        if (!p) return;
        openModal(`
          <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px;">
            <div class="matri-avatar ${p.gender}" style="width:62px; height:62px;">${p.gender === "bride" ? "👰" : "🤵"}</div>
            <div>
              <div class="matri-id">${esc(p.id)}</div>
              <h3 class="modal-title" style="margin:0;">${esc(state.lang === "hi" ? p.nameHi : p.nameEn)}</h3>
            </div>
          </div>
          <div class="receipt-sheet" style="margin-top:6px;">
            <div class="receipt-row"><span>${esc(t("lblAge"))} / ${esc(t("lblHeight"))}</span><strong>${p.age} yrs • ${esc(p.height)}</strong></div>
            <div class="receipt-row"><span>${esc(t("lblGotraField"))}</span><strong>${esc(gotraLabel(p.gotra))}</strong></div>
            <div class="receipt-row"><span>${esc(t("lblMamaGotra"))}</span><strong>${esc(gotraLabel(p.mamaGotra))}</strong></div>
            <div class="receipt-row"><span>${esc(t("lblEdu"))}</span><strong>${esc(p.education)}</strong></div>
            <div class="receipt-row"><span>${state.lang === "hi" ? "व्यवसाय" : "Occupation"}</span><strong>${esc(state.lang === "hi" ? p.occupationHi : p.occupationEn)}</strong></div>
            <div class="receipt-row" style="border-bottom:none;"><span>${esc(t("lblCity"))}</span><strong>${esc(state.lang === "hi" ? p.cityHi : p.cityEn)}</strong></div>
          </div>
          <p style="font-size:0.9rem; color:var(--ink-700); background:var(--ivory-100); padding:12px; border-radius:10px;">
            <strong>${state.lang === "hi" ? "पारिवारिक विवरण:" : "Family Background:"}</strong><br/>
            ${esc(state.lang === "hi" ? p.familyHi : p.familyEn)}
          </p>
          <button type="button" class="btn btn-primary" style="width:100%;" id="send-interest-btn">${esc(t("btnInterest"))}</button>
        `);
        document.getElementById("send-interest-btn").addEventListener("click", () => {
          closeModal();
          showToast(
            state.lang === "hi"
              ? `प्रोफाइल ${p.id} हेतु आपका संपर्क अनुरोध विवाह प्रकोष्ठ को भेजा गया।`
              : `Contact request for profile ${p.id} sent to the Matrimonial Wing.`
          );
        });
      });
    });
  }

  document.getElementById("matri-tabs").addEventListener("click", e => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    document.querySelectorAll("#matri-tabs .tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.matriGender = btn.dataset.gender;
    renderMatrimonial();
  });

  document.getElementById("matri-gotra-filter").addEventListener("change", e => {
    state.matriGotra = e.target.value;
    renderMatrimonial();
  });

  // Add Matrimonial Biodata Modal (Login Required)
  document.getElementById("open-biodata-btn").addEventListener("click", () => {
    requireLogin(openBiodataModal);
  });

  function openBiodataModal() {
    const gotraOpts = DATA.gotras
      .map(g => `<option value="${esc(g.en)}">${esc(state.lang === "hi" ? `${g.hi} (${g.en})` : g.en)}</option>`)
      .join("");

    openModal(`
      <h3 class="modal-title">${esc(t("biodataModalTitle"))}</h3>
      <form class="form-grid" id="biodata-form">
        <div class="form-row-2">
          <div class="form-field">
            <label>${state.lang === "hi" ? "वर / वधू चुनें *" : "Category *"}</label>
            <select id="bd-gender" class="select-control">
              <option value="bride">${esc(t("matriBride"))}</option>
              <option value="groom">${esc(t("matriGroom"))}</option>
            </select>
          </div>
          <div class="form-field">
            <label>${esc(t("lblFullName"))}</label>
            <input type="text" id="bd-name" class="input-control" required />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label>${esc(t("lblAge"))} *</label>
            <input type="number" id="bd-age" class="input-control" min="21" max="55" value="26" required />
          </div>
          <div class="form-field">
            <label>${esc(t("lblHeight"))} *</label>
            <input type="text" id="bd-height" class="input-control" value="5'6&quot;" required />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label>${esc(t("lblGotraField"))} *</label>
            <select id="bd-gotra" class="select-control">${gotraOpts}</select>
          </div>
          <div class="form-field">
            <label>${esc(t("lblMamaGotra"))} *</label>
            <select id="bd-mama" class="select-control">${gotraOpts}</select>
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label>${esc(t("lblEdu"))} *</label>
            <input type="text" id="bd-edu" class="input-control" required placeholder="B.Tech / MBA / CA" />
          </div>
          <div class="form-field">
            <label>${esc(t("lblCity"))} *</label>
            <input type="text" id="bd-city" class="input-control" required placeholder="जयपुर / दिल्ली" />
          </div>
        </div>
        <div class="form-field">
          <label>${state.lang === "hi" ? "व्यवसाय *" : "Occupation *"}</label>
          <input type="text" id="bd-occ" class="input-control" required />
        </div>
        <div class="form-field">
          <label>${state.lang === "hi" ? "संक्षिप्त पारिवारिक विवरण" : "Family Background"}</label>
          <textarea id="bd-family" rows="2" class="textarea-control"></textarea>
        </div>
        <button type="submit" class="btn btn-primary">${esc(t("btnSubmitBiodata"))}</button>
      </form>
    `);

    document.getElementById("biodata-form").addEventListener("submit", evt => {
      evt.preventDefault();
      const name = document.getElementById("bd-name").value.trim();
      const occ = document.getElementById("bd-occ").value.trim();
      const city = document.getElementById("bd-city").value.trim();
      const fam = document.getElementById("bd-family").value.trim() || "संस्कारी एवं प्रतिष्ठित अग्रवाल परिवार।";
      const newProfile = {
        id: `VP-${201 + state.matrimonial.length}`,
        gender: document.getElementById("bd-gender").value,
        nameHi: name,
        nameEn: name,
        age: Number(document.getElementById("bd-age").value),
        height: document.getElementById("bd-height").value.trim(),
        gotra: document.getElementById("bd-gotra").value,
        mamaGotra: document.getElementById("bd-mama").value,
        education: document.getElementById("bd-edu").value.trim(),
        occupationHi: occ,
        occupationEn: occ,
        cityHi: city,
        cityEn: city,
        familyHi: fam,
        familyEn: fam
      };
      state.matrimonial.unshift(newProfile);
      saveJSON(STORAGE_KEYS.matri, state.matrimonial);
      renderMatrimonial();
      closeModal();
      showToast(state.lang === "hi" ? "नया बायोडाटा सफलतापूर्वक जोड़ा गया!" : "New biodata published successfully!");
    });
  }

  // Contact Form
  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    e.target.reset();
    showToast(
      state.lang === "hi"
        ? `धन्यवाद ${name}! आपका संदेश कार्यालय को प्राप्त हुआ।`
        : `Thank you ${name}! Your message has been received.`
    );
  });

  // Animated Stat Counters + Scroll Reveal
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");

        entry.target.querySelectorAll(".stat-value[data-target]").forEach(el => {
          if (el.dataset.animated) return;
          el.dataset.animated = "1";
          const target = Number(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          const duration = 1200;
          const start = performance.now();
          function step(now) {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(eased * target).toLocaleString("en-IN") + suffix;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // Initial Render
  applyTheme(state.theme);
  applyLanguage(state.lang);
  applyGraphics();
})();
