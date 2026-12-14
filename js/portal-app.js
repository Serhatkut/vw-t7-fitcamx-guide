// ============================================================================
// VW Multivan T7 Customization Portal — Main Application Controller
// Connects Scenario Registry + Shared 3D T7 Engine + Step Guide + BOM Manager
// ============================================================================
(function () {
  const STORAGE_KEY = 'vw_t7_customization_portal_v1';
  const LEGACY_FCX_KEY = 'vw_t7_fitcamx_done_v1';

  const state = {
    scenarioId: 'fitcamx',
    workspaceTab: 'guide', // 'guide' | 'bom'
    mobileMode: 'split',   // 'split' | '3d' | 'diagram'
    currentStep: 1,
    activeLedId: 'iq_blue',
    bomCategory: 'all',
    editingBomId: null,
    addingCustomBom: false,
    completedSteps: {},    // { [scenarioId]: number[] }
    bomOverrides: {},      // { [itemId]: { owned, customUrl, customPrice, note } }
    customBomItems: {}     // { [scenarioId]: Array<BomItem> }
  };

  const PRELOADED_URLS = new Set();
  let lbZoomed = false;
  let lbMode = 'route';

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (parsed.scenarioId) state.scenarioId = parsed.scenarioId;
          if (parsed.completedSteps) state.completedSteps = parsed.completedSteps;
          if (parsed.bomOverrides) state.bomOverrides = parsed.bomOverrides;
          if (parsed.customBomItems) state.customBomItems = parsed.customBomItems;
        }
      } else {
        // Migrate legacy Fitcamx completed steps if present
        const leg = JSON.parse(localStorage.getItem(LEGACY_FCX_KEY) || '[]');
        if (Array.isArray(leg) && leg.length) {
          state.completedSteps.fitcamx = leg;
        }
      }
    } catch (_) {}

    // Support URL hash deep-linking (#fitcamx, #ambient-light, #camper-bed)
    const hashId = (location.hash || '').replace(/^#/, '').trim();
    if (hashId && getScenarioById(hashId)) {
      state.scenarioId = hashId;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        scenarioId: state.scenarioId,
        completedSteps: state.completedSteps,
        bomOverrides: state.bomOverrides,
        customBomItems: state.customBomItems
      }));
    } catch (_) {}
  }

  function getScenarios() {
    return window.PORTAL_SCENARIOS || [];
  }
  function getScenarioById(id) {
    return getScenarios().find(s => s.id === id) || getScenarios()[0];
  }
  function getActiveScenario() {
    return getScenarioById(state.scenarioId);
  }
  function getStepCount(scen) {
    return Object.keys((scen && scen.steps) || {}).length;
  }
  function getDoneSet(scenId) {
    const arr = state.completedSteps[scenId] || [];
    return new Set(arr);
  }
  function getAllBomItems(scen) {
    const base = (scen && scen.bom) ? scen.bom : [];
    const extra = state.customBomItems[scen.id] || [];
    return base.concat(extra);
  }

  // ==========================================================================
  // 1. HEADER & SCENARIO SELECTOR RAIL
  // ==========================================================================
  function renderHeaderMetrics() {
    const scenarios = getScenarios();
    let totalSteps = 0, doneSteps = 0, totalParts = 0, ownedParts = 0;
    for (const sc of scenarios) {
      totalSteps += getStepCount(sc);
      doneSteps += getDoneSet(sc.id).size;
      const items = getAllBomItems(sc);
      totalParts += items.length;
      for (const it of items) {
        if (state.bomOverrides[it.id] && state.bomOverrides[it.id].owned) ownedParts++;
      }
    }
    const pillSteps = document.getElementById('global-steps-pill');
    if (pillSteps) pillSteps.textContent = `✓ ${doneSteps} / ${totalSteps} Adım`;
    const pillBom = document.getElementById('global-bom-pill');
    if (pillBom) pillBom.textContent = `🛒 ${ownedParts} / ${totalParts} Malzeme`;
  }

  function renderScenarioRail() {
    const rail = document.getElementById('scenario-rail');
    if (!rail) return;
    const scenarios = getScenarios();
    rail.innerHTML = scenarios.map(sc => {
      const isAct = sc.id === state.scenarioId;
      const stepCnt = getStepCount(sc);
      const doneCnt = getDoneSet(sc.id).size;
      const items = getAllBomItems(sc);
      const ownedCnt = items.filter(it => state.bomOverrides[it.id] && state.bomOverrides[it.id].owned).length;
      return `
        <button type="button" id="scen-card-${escapeHtml(sc.id)}" onclick="selectScenario('${escapeHtml(sc.id)}')" class="scenario-card ${isAct ? 'active' : ''}">
          <div class="scenario-card-top">
            <span class="scenario-cat">${escapeHtml(sc.icon)} ${escapeHtml(sc.badge)}</span>
            <span class="scenario-meta-chip">⏱ ${escapeHtml(sc.duration)} • ${escapeHtml(sc.difficulty)}</span>
          </div>
          <div class="scenario-card-title">${escapeHtml(sc.shortTitle)} — ${escapeHtml(sc.title)}</div>
          <div class="scenario-card-desc">${escapeHtml(sc.description)}</div>
          <div class="scenario-card-foot">
            <span>🔧 ${doneCnt}/${stepCnt} Adım Tamam</span>
            <span>🛒 ${ownedCnt}/${items.length} Araç-Gereç Hazır</span>
          </div>
        </button>
      `;
    }).join('');
  }

  // ==========================================================================
  // 2. SHARED 3D STAGE LEGEND & SCENARIO-SPECIFIC 3D CONTROLS
  // ==========================================================================
  function renderStageToolbars() {
    const scen = getActiveScenario();
    if (!scen) return;

    // Legend
    const legEl = document.getElementById('stage-legend');
    if (legEl && Array.isArray(scen.legend)) {
      legEl.innerHTML = scen.legend.map(l => `
        <span class="legend-item">
          <span class="${l.type === 'line' ? 'legend-line' : 'legend-dot'}" style="background:${escapeHtml(l.color)};"></span>
          <span>${escapeHtml(l.label)}</span>
        </span>
      `).join('');
    }

    // Scenario-Specific Interactive 3D Controls
    const scCtrl = document.getElementById('scenario-specific-controls');
    if (scCtrl) {
      if (scen.id === 'fitcamx') {
        scCtrl.innerHTML = `
          <label class="toggle-chip">
            <input id="chk-pry" type="checkbox" checked onchange="togglePryAnim()" style="accent-color:#0891b2;" />
            <span>Trimi Aç</span>
          </label>
          <label class="toggle-chip">
            <input id="chk-clips" type="checkbox" checked onchange="onToggleLayer()" style="accent-color:#d97706;" />
            <span>Klips &amp; Levye</span>
          </label>
          <label class="toggle-chip">
            <input id="chk-airbag" type="checkbox" checked onchange="onToggleLayer()" style="accent-color:#ef4444;" />
            <span>Perde Airbag</span>
          </label>
        `;
      } else if (scen.id === 'ambient-light') {
        const swatches = (scen.ledPalettes || []).map(p => `
          <button type="button" class="led-swatch ${state.activeLedId === p.id ? 'active' : ''}"
            style="background:${escapeHtml(p.hex)};"
            title="${escapeHtml(p.label)}"
            onclick="selectAmbientColor('${escapeHtml(p.id)}')"></button>
        `).join('');
        const isNight = window.T7Engine ? window.T7Engine.getNightMode() : true;
        scCtrl.innerHTML = `
          <div style="display:inline-flex;align-items:center;gap:0.32rem;padding:0.12rem 0.45rem;border-radius:9999px;background:var(--bg-subtle);border:1px solid var(--border-hairline);">
            <span style="font-weight:700;color:var(--ink-body);">LED Renk:</span>
            ${swatches}
          </div>
          <button type="button" onclick="togglePortalNightMode()" class="toggle-chip ${isNight ? 'active' : ''}">
            🌙 ${isNight ? 'Gece Sahnesi: Açık' : 'Gündüz Sahnesi'}
          </button>
          <label class="toggle-chip">
            <input id="chk-clips" type="checkbox" checked onchange="onToggleLayer()" style="accent-color:#d97706;" />
            <span>Detay Halkaları</span>
          </label>
          <input id="chk-pry" type="checkbox" checked style="display:none;" />
          <input id="chk-airbag" type="checkbox" style="display:none;" />
        `;
      } else if (scen.id === 'camper-bed') {
        const isBed = window.T7Engine ? window.T7Engine.getBedUnfold() : true;
        const fMode = window.T7Engine ? window.T7Engine.getBedFrameMode() : 'alu_slat';
        const isMat = window.T7Engine ? window.T7Engine.getMattressOn() : true;
        const isDrw = window.T7Engine ? window.T7Engine.getDrawerPull() : false;
        const isShd = window.T7Engine ? window.T7Engine.getShadesOn() : false;
        scCtrl.innerHTML = `
          <button type="button" onclick="toggleBedFrameMode()" class="toggle-chip ${fMode === 'alu_slat' ? 'active' : ''}" title="Orijinal VW T7 4-Parçalı Katlanır Alüminyum Lata İskelet ile Multiflex Ahşap Platform arasında geçiş yap">
            ${fMode === 'alu_slat' ? '🪜 İskelet: Alüminyum Lata' : '🪵 İskelet: Multiflex Tabla'}
          </button>
          <button type="button" onclick="toggleCamperBed()" class="toggle-chip ${isBed ? 'active' : ''}" title="Katlanır alüminyum merdiven yatağı aç veya bagaja katla">
            ${isBed ? '🛏️ Yatak: Açık (Kapat)' : '🪜 Yatak: Katlı (Öne Aç)'}
          </button>
          <button type="button" onclick="toggleCamperMattress()" class="toggle-chip ${!isMat ? 'active' : ''}" title="Alttaki 20 basamaklı katlanır alüminyum merdiven iskeletini çıplak görmek için şilteyi gizle/göster">
            ${isMat ? '🦴 Çıplak Lata İskeleti Gör' : '🛏️ Visco Şilteyi Ser'}
          </button>
          <button type="button" onclick="toggleCamperDrawer()" class="toggle-chip ${isDrw ? 'active' : ''}">
            🍳 ${isDrw ? 'Mutfak: Açık' : 'Mutfak Çekmecesi'}
          </button>
          <button type="button" onclick="toggleCamperShades()" class="toggle-chip ${isShd ? 'active' : ''}">
            🌑 ${isShd ? 'Termal Perde: Takılı' : 'Termal Perdeler'}
          </button>
          <input id="chk-clips" type="checkbox" checked style="display:none;" />
          <input id="chk-pry" type="checkbox" checked style="display:none;" />
          <input id="chk-airbag" type="checkbox" style="display:none;" />
        `;
      } else if (scen.id === 'rear-carrier') {
        const isOpen = window.T7Engine ? window.T7Engine.getRackFold() : false;
        const rLoad  = window.T7Engine ? window.T7Engine.getRackLoad() : 'none';
        const isShw  = window.T7Engine ? window.T7Engine.getShowerTentOn() : false;
        scCtrl.innerHTML = `
          <button type="button" onclick="toggleRackFoldState()" class="toggle-chip ${isOpen ? 'active' : ''}" title="Bagaj kapağındaki alüminyum merdiven rafı 90° aşağı aç veya yukarı katla">
            ${isOpen ? '⬇️ Raf: Aşağı Açık (90° Katla)' : '📐 Raf: Yukarı Katlı (90° Aç)'}
          </button>
          <button type="button" onclick="setPortalRackMode('empty')" class="toggle-chip ${!isShw && rLoad === 'none' ? 'active' : ''}">
            🪜 Boş Raf
          </button>
          <button type="button" onclick="setPortalRackMode('bikes')" class="toggle-chip ${rLoad === 'bikes' ? 'active' : ''}">
            🚲 2× Bisiklet
          </button>
          <button type="button" onclick="setPortalRackMode('cargo')" class="toggle-chip ${rLoad === 'cargo' ? 'active' : ''}">
            🧰 140L Alubox &amp; Sandalye
          </button>
          <button type="button" onclick="setPortalRackMode('shower')" class="toggle-chip ${isShw ? 'active' : ''}">
            🚿 Açık Bagaj Duş Kabini
          </button>
          <input id="chk-clips" type="checkbox" checked style="display:none;" />
          <input id="chk-pry" type="checkbox" checked style="display:none;" />
          <input id="chk-airbag" type="checkbox" style="display:none;" />
        `;
      }
    }

    const sumEl = document.getElementById('stage-summary-bar');
    if (sumEl) sumEl.innerHTML = scen.summaryHtml || '';
  }

  // ==========================================================================
  // 3. STICKY NAV, STEP STRIP & WORKSPACE SECTION SWITCHING
  // ==========================================================================
  function renderWorkspaceNav() {
    const scen = getActiveScenario();
    if (!scen) return;

    const btnGuide = document.getElementById('tab-ws-guide');
    const btnBom   = document.getElementById('tab-ws-bom');
    if (btnGuide) btnGuide.classList.toggle('active', state.workspaceTab === 'guide');
    if (btnBom)   btnBom.classList.toggle('active', state.workspaceTab === 'bom');

    const stepCount = getStepCount(scen);
    const bomItems = getAllBomItems(scen);
    const guideCntEl = document.getElementById('ws-guide-count');
    const bomCntEl   = document.getElementById('ws-bom-count');
    if (guideCntEl) guideCntEl.textContent = `${stepCount} Adım`;
    if (bomCntEl)   bomCntEl.textContent   = `${bomItems.length} Kalem`;

    const strip = document.getElementById('step-strip');
    if (strip) {
      const doneSet = getDoneSet(scen.id);
      const keys = Object.keys(scen.steps).map(Number).sort((a, b) => a - b);
      strip.innerHTML = keys.map(k => {
        const st = scen.steps[k];
        const isAct = (state.workspaceTab === 'guide' && k === state.currentStep);
        const isDone = doneSet.has(k);
        return `
          <button type="button" id="step-pill-${k}" onclick="selectStep(${k})"
            class="step-pill ${isAct ? 'active' : ''} ${isDone ? 'done' : ''}">
            ${isDone ? '✓ ' : ''}${escapeHtml(st.tab)}
          </button>
        `;
      }).join('');
    }

    // Toggle Diagram button visibility on mobile if scenario has no raster gallery
    const btnMobDiag = document.getElementById('mode-diagram');
    if (btnMobDiag) {
      btnMobDiag.style.display = scen.hasGalleryDiagrams ? '' : 'none';
      if (!scen.hasGalleryDiagrams && state.mobileMode === 'diagram') {
        setMobileMode('split');
      }
    }
    sync3DFullscreenHeader();
  }

  // ==========================================================================
  // 4. STEP-BY-STEP INSTALLATION GUIDE PANEL + REALISTIC HD STEP VISUALS
  // ==========================================================================
  function getStepImagePaths(scen, stepNum) {
    if (!scen || !scen.steps || !scen.steps[stepNum]) return null;
    const s = scen.steps[stepNum];
    const base = `img/scenarios/${scen.id}/step-${stepNum}`;
    return {
      routeSrc: s.routeImg || `${base}-route.jpg`,
      prySrc:   s.pryImg   || `${base}-pry.jpg`,
      routeCap: s.routeCaption || `${scen.shortTitle} • Adım ${stepNum}: Genel Yerleşim & Rota Görseli`,
      pryCap:   s.pryCaption   || `${scen.shortTitle} • Adım ${stepNum}: Yakın Çekim Montaj & Bağlantı Detayı`
    };
  }

  function preloadImageUrl(url) {
    if (!url || PRELOADED_URLS.has(url)) return;
    PRELOADED_URLS.add(url);
    const im = new Image();
    im.decoding = 'async';
    im.src = url;
  }

  function renderGallerySection() {
    const scen = getActiveScenario();
    const gal = document.getElementById('diagram-wrap');
    if (!gal) return;
    if (!scen || !scen.hasGalleryDiagrams) {
      gal.style.display = 'none';
      return;
    }
    const media = getStepImagePaths(scen, state.currentStep);
    if (!media) {
      gal.style.display = 'none';
      return;
    }
    gal.style.display = '';

    const lbl1 = document.getElementById('route-card-label');
    const lbl2 = document.getElementById('pry-card-label');
    if (lbl1) lbl1.textContent = `📍 Adım ${state.currentStep}/1 — Genel Yerleşim & Rota`;
    if (lbl2) lbl2.textContent = `🔧 Adım ${state.currentStep}/2 — Yakın Çekim Montaj Detayı`;

    const img1 = document.getElementById('step-pic-img');
    const img2 = document.getElementById('pry-pic-img');
    if (img1) {
      if (img1.getAttribute('src') !== media.routeSrc) img1.src = media.routeSrc;
      img1.alt = media.routeCap;
    }
    if (img2) {
      if (img2.getAttribute('src') !== media.prySrc) img2.src = media.prySrc;
      img2.alt = media.pryCap;
    }

    const cap1 = document.getElementById('step-img-caption');
    const cap2 = document.getElementById('pry-img-caption');
    if (cap1) cap1.textContent = media.routeCap;
    if (cap2) cap2.textContent = media.pryCap;

    // Preload next step's dual visuals for zero-latency step navigation
    const total = getStepCount(scen);
    const nextN = state.currentStep < total ? state.currentStep + 1 : 1;
    const nextMedia = getStepImagePaths(scen, nextN);
    if (nextMedia) {
      preloadImageUrl(nextMedia.routeSrc);
      preloadImageUrl(nextMedia.prySrc);
    }

    // Keep Lightbox synced if user steps with ArrowLeft/ArrowRight while Lightbox is open
    const lb = document.getElementById('lightbox');
    if (lb && lb.classList.contains('open')) {
      syncLightboxContent();
    }
  }

  function renderGuideWorkspace() {
    const scen = getActiveScenario();
    const guideWrap = document.getElementById('workspace-guide');
    const bomWrap   = document.getElementById('workspace-bom');
    if (!scen || !guideWrap || !bomWrap) return;

    if (state.workspaceTab !== 'guide') {
      guideWrap.style.display = 'none';
      bomWrap.style.display = 'flex';
      renderBomWorkspace();
      return;
    }

    guideWrap.style.display = 'flex';
    bomWrap.style.display = 'none';

    const stepCount = getStepCount(scen);
    const s = scen.steps[state.currentStep] || scen.steps[1];
    const doneSet = getDoneSet(scen.id);
    const isDone = doneSet.has(state.currentStep);

    document.getElementById('hud-view-badge').textContent = s.viewBadge || '';
    document.getElementById('hud-pry-badge').textContent  = s.pryBadge || '';

    document.getElementById('step-tag').textContent = `${scen.shortTitle} • Adım ${state.currentStep} / ${stepCount}`;
    document.getElementById('step-title').textContent = s.title;
    document.getElementById('step-done-chk').checked = isDone;

    const mobDoneBtn = document.getElementById('mobile-done-btn');
    if (mobDoneBtn) {
      mobDoneBtn.textContent = isDone ? '✓ Adım Tamamlandı' : '○ Tamam İşaretle';
      mobDoneBtn.classList.toggle('btn-soft', isDone);
    }

    const alertEl = document.getElementById('step-alert');
    alertEl.className = 'alert-banner alert-' + (s.alertType || 'info');
    alertEl.textContent = s.alert || '';

    // Prying / Mounting Detail Card
    const pryWrap = document.getElementById('pry-card-wrap');
    if (s.pryDetail) {
      pryWrap.style.display = 'flex';
      document.getElementById('pry-clip-type').textContent = s.pryDetail.clipType || '';
      document.getElementById('pry-tool-angle').textContent = s.pryDetail.toolAngle || '';
      const vidLink = document.getElementById('pry-vid-link');
      if (s.pryDetail.videoUrl) {
        vidLink.style.display = 'inline-flex';
        vidLink.href = s.pryDetail.videoUrl;
        vidLink.textContent = s.pryDetail.videoLabel || '▶ İlgili Video ↗';
      } else {
        vidLink.style.display = 'none';
      }
      document.getElementById('pry-steps-list').innerHTML = (s.pryDetail.prySteps || [])
        .map(item => `<li>${escapeHtml(item)}</li>`).join('');
      document.getElementById('pry-dont-box').textContent = s.pryDetail.dontDo || '';
    } else {
      pryWrap.style.display = 'none';
    }

    // Action Checklist + Quick Link to Scenario BOM
    const relatedBomCount = getAllBomItems(scen).filter(it => it.stepRef === state.currentStep).length;
    document.getElementById('step-actions').innerHTML = (s.actions || []).map((act, idx) => `
      <li class="action-item">
        <span class="action-num">${idx + 1}</span>
        <span>${escapeHtml(act)}</span>
      </li>
    `).join('');

    const stepBomHint = document.getElementById('step-bom-jump');
    if (stepBomHint) {
      stepBomHint.innerHTML = relatedBomCount > 0
        ? `<button type="button" onclick="switchWorkspaceTab('bom')" class="btn btn-soft btn-sm">🛒 Bu Adımdaki ${relatedBomCount} Malzeme &amp; Sipariş Linkini Gör →</button>`
        : `<button type="button" onclick="switchWorkspaceTab('bom')" class="btn btn-sm">🛒 Tüm Araç-Gereç &amp; Sipariş Listesi (${getAllBomItems(scen).length}) →</button>`;
    }

    renderReferencesDrawer(scen);
    renderGallerySection();
  }

  // ==========================================================================
  // 5. INTERACTIVE TOOLS, PARTS & ORDER LINKS (BOM) WORKSPACE
  // ==========================================================================
  function parseNumericPrice(customPriceStr, fallbackNum) {
    if (customPriceStr && String(customPriceStr).trim()) {
      const m = String(customPriceStr).replace(',', '.').match(/[\d.]+/);
      if (m && !isNaN(parseFloat(m[0]))) return parseFloat(m[0]);
    }
    return Number(fallbackNum) || 0;
  }

  function renderBomWorkspace() {
    const scen = getActiveScenario();
    const bomWrap = document.getElementById('workspace-bom');
    if (!scen || !bomWrap) return;

    const allItems = getAllBomItems(scen);
    const categories = ['all', ...Array.from(new Set(allItems.map(i => i.category)))];
    if (!categories.includes(state.bomCategory)) state.bomCategory = 'all';

    let ownedCount = 0, totalEst = 0, remainingEst = 0;
    for (const it of allItems) {
      const ov = state.bomOverrides[it.id] || {};
      const p = parseNumericPrice(ov.customPrice, it.estPrice);
      totalEst += p;
      if (ov.owned) ownedCount++;
      else remainingEst += p;
    }
    const pct = allItems.length ? Math.round((ownedCount / allItems.length) * 100) : 0;

    const filtered = state.bomCategory === 'all'
      ? allItems
      : allItems.filter(i => i.category === state.bomCategory);

    const catButtonsHtml = categories.map(c => `
      <button type="button" onclick="setBomCategory('${escapeHtml(c)}')"
        class="toggle-chip ${state.bomCategory === c ? 'active' : ''}">
        ${c === 'all' ? `Tümü (${allItems.length})` : escapeHtml(c)}
      </button>
    `).join('');

    const addDrawerHtml = state.addingCustomBom ? `
      <div class="surface-card" style="padding:0.9rem 1rem; border-color:var(--brand);">
        <div style="font-size:13.5px; font-weight:800; color:var(--ink-strong); margin-bottom:0.55rem;">
          ➕ ${escapeHtml(scen.shortTitle)} İçin Özel Malzeme / Sipariş Linki Ekle
        </div>
        <div class="form-grid two-col">
          <div class="form-field">
            <label for="new-bom-name">Parça / Aksesuar Adı *</label>
            <input id="new-bom-name" class="form-input" type="text" placeholder="Örn: Spigen Kablo Klipsi Seti" />
          </div>
          <div class="form-field">
            <label for="new-bom-price">Fiyat (EUR / TL)</label>
            <input id="new-bom-price" class="form-input" type="text" placeholder="Örn: 14 € veya 480 ₺" />
          </div>
          <div class="form-field">
            <label for="new-bom-spec">Model / Teknik Kod / Adet</label>
            <input id="new-bom-spec" class="form-input" type="text" placeholder="Örn: 1 Paket • Siyah 3M" />
          </div>
          <div class="form-field">
            <label for="new-bom-cat">Kategori</label>
            <select id="new-bom-cat" class="form-input">
              <option value="Ana Donanım">Ana Donanım</option>
              <option value="Kablo & Elektrik">Kablo &amp; Elektrik</option>
              <option value="El Aleti & Sarf">El Aleti &amp; Sarf</option>
              <option value="Kamp & Konfor">Kamp &amp; Konfor</option>
            </select>
          </div>
        </div>
        <div class="form-field" style="margin-top:0.45rem;">
          <label for="new-bom-url">Sipariş Linki (Amazon, Trendyol, Hepsiburada, AliExpress vb.)</label>
          <input id="new-bom-url" class="form-input" type="url" placeholder="https://..." />
        </div>
        <div class="form-field" style="margin-top:0.45rem;">
          <label for="new-bom-desc">Kısa Açıklama / Montaj Notu</label>
          <input id="new-bom-desc" class="form-input" type="text" placeholder="Nerede kullanılacağı veya satıcı notu..." />
        </div>
        <div style="display:flex; gap:0.5rem; margin-top:0.65rem;">
          <button type="button" onclick="saveNewCustomBomItem()" class="btn btn-primary btn-sm">✓ Listeye Kaydet</button>
          <button type="button" onclick="toggleAddCustomBom(false)" class="btn btn-sm">Vazgeç</button>
        </div>
      </div>
    ` : '';

    const itemsHtml = filtered.map(it => {
      const ov = state.bomOverrides[it.id] || {};
      const isOwned = !!ov.owned;
      const isEditing = state.editingBomId === it.id;
      const displayPrice = (ov.customPrice && ov.customPrice.trim())
        ? ov.customPrice.trim()
        : `~${it.estPrice} ${it.currency || '€'}`;

      const hostOf = u => {
        try { return new URL(u).hostname.replace(/^www\./, ''); } catch (_) { return ''; }
      };

      const defaultLinksHtml = (it.links || []).map(lk => {
        const host = hostOf(lk.url);
        return `
          <span style="display:inline-flex; align-items:stretch; gap:0.15rem;">
            <a href="${escapeHtml(lk.url)}" target="_blank" rel="noopener noreferrer" class="order-link" title="${escapeHtml(lk.url)}">
              <span>🛒 ${escapeHtml(lk.label)}</span>
              ${host ? `<span style="font-size:10.5px; opacity:0.72; font-family:var(--font-mono);">(${escapeHtml(host)})</span>` : ''}
              <span>↗</span>
            </a>
            <button type="button" onclick="copyOrderUrl('${escapeHtml(lk.url)}')" class="btn btn-sm" style="padding:0.24rem 0.42rem; font-size:11px;" title="Sipariş linkini panoya kopyala: ${escapeHtml(lk.url)}">📋</button>
          </span>
        `;
      }).join('');

      const savedCustomLinkHtml = (ov.customUrl && ov.customUrl.trim()) ? `
        <span style="display:inline-flex; align-items:stretch; gap:0.15rem;">
          <a href="${escapeHtml(ov.customUrl.trim())}" target="_blank" rel="noopener noreferrer" class="order-link custom-saved" title="${escapeHtml(ov.customUrl.trim())}">
            🔗 Sipariş Linkim (${escapeHtml(hostOf(ov.customUrl.trim()) || 'özel')}) ↗
          </a>
          <button type="button" onclick="copyOrderUrl('${escapeHtml(ov.customUrl.trim())}')" class="btn btn-sm" style="padding:0.24rem 0.42rem; font-size:11px;" title="Özel linki kopyala">📋</button>
        </span>
      ` : '';

      const customNoteHtml = (ov.note && ov.note.trim()) ? `
        <div style="font-size:12px; padding:0.35rem 0.55rem; border-radius:0.4rem; background:var(--amber-soft); border:1px solid var(--amber-border); color:var(--amber); font-weight:600;">
          📝 Not: ${escapeHtml(ov.note.trim())}
        </div>
      ` : '';

      const deleteCustomBtn = it.isCustom ? `
        <button type="button" onclick="deleteCustomBomItem('${escapeHtml(it.id)}')" class="btn btn-sm" style="color:var(--danger); border-color:var(--danger-border);">
          Sil
        </button>
      ` : '';

      return `
        <div class="surface-card bom-item-card ${isOwned ? 'owned' : ''}" id="bom-card-${escapeHtml(it.id)}">
          <div class="bom-item-top">
            <label class="bom-check-wrap">
              <input type="checkbox" ${isOwned ? 'checked' : ''} onchange="toggleBomOwned('${escapeHtml(it.id)}', this.checked)" />
              <div style="min-width:0;">
                <div class="bom-item-name">${isOwned ? '✓ ' : ''}${escapeHtml(it.name)}</div>
                <div class="bom-item-spec">${escapeHtml(it.category)} • ${escapeHtml(it.qty || '1 Adet')} • ${escapeHtml(it.spec || '')}</div>
              </div>
            </label>
            <span class="bom-price-tag">${escapeHtml(displayPrice)}</span>
          </div>

          <div class="bom-item-desc">${escapeHtml(it.desc || '')}</div>
          ${customNoteHtml}

          <div class="bom-links-row">
            <div style="display:flex; flex-wrap:wrap; gap:0.38rem;">
              ${savedCustomLinkHtml}
              ${defaultLinksHtml}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.35rem; margin-left:auto;">
              ${it.stepRef ? `<button type="button" onclick="focusBomItemIn3D(${Number(it.stepRef)})" class="btn btn-sm" title="3B araç modelinde montaj yerini göster">🎯 3D’de Göster</button>` : ''}
              <button type="button" onclick="toggleEditBomItem('${escapeHtml(it.id)}')" class="btn btn-sm">
                ✏️ ${isEditing ? 'Kapat' : 'Link / Fiyat'}
              </button>
              ${deleteCustomBtn}
            </div>
          </div>

          <div class="bom-edit-drawer ${isEditing ? 'open' : ''}">
            <div class="form-grid two-col">
              <div class="form-field">
                <label>Özel Sipariş Linkiniz (URL)</label>
                <input id="edit-url-${escapeHtml(it.id)}" class="form-input" type="url" value="${escapeHtml(ov.customUrl || '')}" placeholder="https://www.trendyol.com/... veya Amazon linki" />
              </div>
              <div class="form-field">
                <label>Alış Fiyatınız</label>
                <input id="edit-price-${escapeHtml(it.id)}" class="form-input" type="text" value="${escapeHtml(ov.customPrice || '')}" placeholder="Örn: ${it.estPrice} € veya ₺" />
              </div>
            </div>
            <div class="form-field">
              <label>Kişisel Sipariş / Montaj Notu</label>
              <input id="edit-note-${escapeHtml(it.id)}" class="form-input" type="text" value="${escapeHtml(ov.note || '')}" placeholder="Satıcı, kargo durumu, ölçü detayı..." />
            </div>
            <div style="display:flex; gap:0.45rem; justify-content:flex-end;">
              <button type="button" onclick="clearBomOverride('${escapeHtml(it.id)}')" class="btn btn-sm">Sıfırla</button>
              <button type="button" onclick="saveBomOverride('${escapeHtml(it.id)}')" class="btn btn-primary btn-sm">✓ Kaydet</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    bomWrap.innerHTML = `
      <div class="surface-card bom-summary-card">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem;">
          <div>
            <h2 style="margin:0; font-size:16px; font-weight:800; color:var(--ink-strong);">
              🛒 ${escapeHtml(scen.shortTitle)} — Araç-Gereç &amp; Sipariş Listesi
            </h2>
            <div style="font-size:12px; color:var(--ink-muted); margin-top:0.12rem;">
              Aldığınız parçaları işaretleyin, kendi sipariş linklerinizi ve fiyatlarınızı kaydedin (cihazınızda saklanır).
            </div>
          </div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button type="button" onclick="toggleAddCustomBom(true)" class="btn btn-primary btn-sm">➕ Malzeme Ekle</button>
            <button type="button" onclick="exportScenarioBomCsv()" class="btn btn-sm">📥 CSV İndir</button>
          </div>
        </div>

        <div class="bom-stats-row">
          <div class="bom-stat-box">
            <div class="bom-stat-label">Tedarik Durumu</div>
            <div class="bom-stat-val" style="color:var(--emerald);">${ownedCount} / ${allItems.length} Alındı (%${pct})</div>
          </div>
          <div class="bom-stat-box">
            <div class="bom-stat-label">Tahmini Proje Toplamı</div>
            <div class="bom-stat-val">~${Math.round(totalEst)} €</div>
          </div>
          <div class="bom-stat-box">
            <div class="bom-stat-label">Kalan Tedarik</div>
            <div class="bom-stat-val">~${Math.round(remainingEst)} €</div>
          </div>
        </div>

        <div class="progress-track" aria-label="Tedarik ilerlemesi">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.35rem; align-items:center;">
          ${catButtonsHtml}
        </div>
      </div>

      ${addDrawerHtml}

      <div class="bom-list">
        ${itemsHtml}
      </div>
    `;
  }

  function renderReferencesDrawer(scen) {
    const refBody = document.getElementById('ref-drawer-body');
    if (!refBody || !scen) return;
    const groups = scen.references || [];
    refBody.innerHTML = groups.map(g => `
      <div>
        <div style="font-weight:800; color:var(--ink-strong); margin-bottom:0.32rem;">${escapeHtml(g.group)}</div>
        <ul style="margin:0; padding-left:1.1rem; line-height:1.75; color:var(--brand);">
          ${(g.items || []).map(it => `
            <li><a href="${escapeHtml(it.url)}" target="_blank" rel="noopener noreferrer" style="color:inherit; font-weight:600;">${escapeHtml(it.label)} ↗</a></li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  // ==========================================================================
  // 6. USER INTERACTION HANDLERS
  // ==========================================================================
  function selectScenario(scenId, keepHash = true) {
    const scen = getScenarioById(scenId);
    if (!scen) return;
    state.scenarioId = scen.id;
    state.currentStep = 1;
    state.bomCategory = 'all';
    state.editingBomId = null;
    state.addingCustomBom = false;
    if (keepHash) {
      try { history.replaceState(null, '', '#' + scen.id); } catch (_) {}
    }
    saveState();

    renderStageToolbars();
    if (window.T7Engine) {
      window.T7Engine.applyScenarioState(scen);
      window.T7Engine.applyStepState(1, scen.steps[1], false);
    }
    renderStageToolbars();

    renderHeaderMetrics();
    renderScenarioRail();
    renderWorkspaceNav();
    renderGuideWorkspace();
  }

  function selectStep(n) {
    const scen = getActiveScenario();
    if (!scen || !scen.steps[n]) return;
    state.currentStep = n;
    if (state.workspaceTab !== 'guide') {
      state.workspaceTab = 'guide';
    }
    if (window.T7Engine) {
      window.T7Engine.applyStepState(n, scen.steps[n], false);
      renderStageToolbars(); // refresh Camper Bed / Ambient button states if sceneHooks changed them
    }
    renderWorkspaceNav();
    renderGuideWorkspace();
  }

  function prevStep() {
    const cnt = getStepCount(getActiveScenario());
    selectStep(state.currentStep > 1 ? state.currentStep - 1 : cnt);
  }
  function nextStep() {
    const cnt = getStepCount(getActiveScenario());
    selectStep(state.currentStep < cnt ? state.currentStep + 1 : 1);
  }

  function switchWorkspaceTab(tab) {
    state.workspaceTab = tab;
    renderWorkspaceNav();
    renderGuideWorkspace();
  }

  function toggleStepDone() {
    const scen = getActiveScenario();
    const set = getDoneSet(scen.id);
    if (document.getElementById('step-done-chk').checked) set.add(state.currentStep);
    else set.delete(state.currentStep);
    state.completedSteps[scen.id] = Array.from(set);
    saveState();
    renderHeaderMetrics();
    renderScenarioRail();
    renderWorkspaceNav();
    renderGuideWorkspace();
  }

  function toggleMobileDone() {
    const chk = document.getElementById('step-done-chk');
    if (chk) {
      chk.checked = !chk.checked;
      toggleStepDone();
    }
  }

  // Scenario 2 & 3 Interactive 3D Controls
  function selectAmbientColor(palId) {
    const scen = getScenarioById('ambient-light');
    const pal = (scen && scen.ledPalettes || []).find(p => p.id === palId);
    if (!pal) return;
    state.activeLedId = pal.id;
    if (window.T7Engine) window.T7Engine.setAmbientColor(pal.rgb);
    renderStageToolbars();
  }

  function togglePortalNightMode() {
    if (!window.T7Engine) return;
    window.T7Engine.setNightMode(!window.T7Engine.getNightMode());
    renderStageToolbars();
  }

  function toggleCamperBed() {
    if (!window.T7Engine) return;
    window.T7Engine.setBedUnfold(!window.T7Engine.getBedUnfold());
    renderStageToolbars();
  }

  function toggleBedFrameMode() {
    if (!window.T7Engine) return;
    const next = window.T7Engine.getBedFrameMode() === 'alu_slat' ? 'multiflex' : 'alu_slat';
    window.T7Engine.setBedFrameMode(next);
    renderStageToolbars();
  }

  function toggleCamperMattress() {
    if (!window.T7Engine) return;
    window.T7Engine.setMattressOn(!window.T7Engine.getMattressOn());
    renderStageToolbars();
  }

  function toggleCamperDrawer() {
    if (!window.T7Engine) return;
    window.T7Engine.setDrawerPull(!window.T7Engine.getDrawerPull());
    renderStageToolbars();
  }

  function toggleCamperShades() {
    if (!window.T7Engine) return;
    window.T7Engine.setShadesOn(!window.T7Engine.getShadesOn());
    renderStageToolbars();
  }

  function toggleRackFoldState() {
    if (!window.T7Engine) return;
    const nextOpen = !window.T7Engine.getRackFold();
    window.T7Engine.setShowerTentOn(false);
    window.T7Engine.setRackFold(nextOpen ? 1 : 0);
    renderStageToolbars();
  }

  function setPortalRackMode(mode) {
    if (!window.T7Engine) return;
    if (mode === 'shower') {
      window.T7Engine.setRackLoad('none');
      window.T7Engine.setRackFold(0);
      window.T7Engine.setShowerTentOn(!window.T7Engine.getShowerTentOn());
    } else if (mode === 'bikes') {
      window.T7Engine.setShowerTentOn(false);
      window.T7Engine.setRackLoad('bikes');
    } else if (mode === 'cargo') {
      window.T7Engine.setShowerTentOn(false);
      window.T7Engine.setRackLoad('cargo');
    } else {
      window.T7Engine.setShowerTentOn(false);
      window.T7Engine.setRackLoad('none');
    }
    renderStageToolbars();
  }

  // BOM Actions
  function setBomCategory(cat) {
    state.bomCategory = cat;
    renderBomWorkspace();
  }

  function toggleBomOwned(itemId, checked) {
    if (!state.bomOverrides[itemId]) state.bomOverrides[itemId] = {};
    state.bomOverrides[itemId].owned = !!checked;
    saveState();
    renderHeaderMetrics();
    renderScenarioRail();
    renderBomWorkspace();
  }

  function toggleEditBomItem(itemId) {
    state.editingBomId = (state.editingBomId === itemId) ? null : itemId;
    renderBomWorkspace();
  }

  function saveBomOverride(itemId) {
    const urlEl   = document.getElementById('edit-url-' + itemId);
    const priceEl = document.getElementById('edit-price-' + itemId);
    const noteEl  = document.getElementById('edit-note-' + itemId);
    if (!state.bomOverrides[itemId]) state.bomOverrides[itemId] = {};
    state.bomOverrides[itemId].customUrl   = urlEl ? urlEl.value.trim() : '';
    state.bomOverrides[itemId].customPrice = priceEl ? priceEl.value.trim() : '';
    state.bomOverrides[itemId].note        = noteEl ? noteEl.value.trim() : '';
    state.editingBomId = null;
    saveState();
    renderBomWorkspace();
  }

  function clearBomOverride(itemId) {
    const wasOwned = state.bomOverrides[itemId] && state.bomOverrides[itemId].owned;
    state.bomOverrides[itemId] = { owned: !!wasOwned };
    state.editingBomId = null;
    saveState();
    renderBomWorkspace();
  }

  function focusBomItemIn3D(stepNum) {
    const scen = getActiveScenario();
    if (!scen || !scen.steps[stepNum]) return;
    state.currentStep = stepNum;
    if (window.T7Engine) {
      window.T7Engine.applyStepState(stepNum, scen.steps[stepNum], false);
      renderStageToolbars();
    }
    const s = scen.steps[stepNum];
    document.getElementById('hud-view-badge').textContent = s.viewBadge || '';
    document.getElementById('hud-pry-badge').textContent  = `🎯 Parça Konumu: ${s.tab}`;
    if (window.innerWidth < 1080) {
      document.querySelector('.webgl-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function toggleAddCustomBom(open) {
    state.addingCustomBom = !!open;
    renderBomWorkspace();
  }

  function saveNewCustomBomItem() {
    const scen = getActiveScenario();
    const name = (document.getElementById('new-bom-name')?.value || '').trim();
    if (!name) {
      document.getElementById('new-bom-name')?.focus();
      return;
    }
    const priceStr = (document.getElementById('new-bom-price')?.value || '').trim();
    const spec     = (document.getElementById('new-bom-spec')?.value || '').trim() || 'Özel Eklenen Kalem';
    const cat      = document.getElementById('new-bom-cat')?.value || 'Ana Donanım';
    const url      = (document.getElementById('new-bom-url')?.value || '').trim();
    const desc     = (document.getElementById('new-bom-desc')?.value || '').trim();

    const id = 'cust-' + scen.id + '-' + Date.now();
    const numP = parseNumericPrice(priceStr, 0);
    const newItem = {
      id,
      isCustom: true,
      name,
      spec,
      category: cat,
      qty: '1 Adet',
      estPrice: numP,
      currency: '€',
      stepRef: state.currentStep,
      desc: desc || 'Kullanıcı tarafından eklenen özel proje malzemesi.',
      links: []
    };
    if (!state.customBomItems[scen.id]) state.customBomItems[scen.id] = [];
    state.customBomItems[scen.id].push(newItem);
    if (url || priceStr) {
      state.bomOverrides[id] = { owned: false, customUrl: url, customPrice: priceStr, note: '' };
    }
    state.addingCustomBom = false;
    saveState();
    renderHeaderMetrics();
    renderScenarioRail();
    renderWorkspaceNav();
    renderBomWorkspace();
  }

  function deleteCustomBomItem(itemId) {
    const scen = getActiveScenario();
    state.customBomItems[scen.id] = (state.customBomItems[scen.id] || []).filter(i => i.id !== itemId);
    delete state.bomOverrides[itemId];
    saveState();
    renderHeaderMetrics();
    renderScenarioRail();
    renderWorkspaceNav();
    renderBomWorkspace();
  }

  function exportScenarioBomCsv() {
    const scen = getActiveScenario();
    const items = getAllBomItems(scen);
    const rows = [['Durum', 'Senaryo', 'Kategori', 'Malzeme Adi', 'Teknik Kod', 'Adet', 'Fiyat', 'Siparis Linki', 'Not']];
    for (const it of items) {
      const ov = state.bomOverrides[it.id] || {};
      const status = ov.owned ? 'Alindi' : 'Bekliyor';
      const price = (ov.customPrice && ov.customPrice.trim()) ? ov.customPrice.trim() : `${it.estPrice} ${it.currency || 'EUR'}`;
      const link = (ov.customUrl && ov.customUrl.trim()) ? ov.customUrl.trim() : ((it.links && it.links[0] && it.links[0].url) || '');
      rows.push([status, scen.title, it.category, it.name, it.spec || '', it.qty || '1', price, link, ov.note || '']);
    }
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `VW-T7-${scen.id}-Arac-Gerec-Listesi.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  // Mobile Mode & Modals
  function setMobileMode(mode) {
    state.mobileMode = mode;
    const grid = document.getElementById('studio-grid');
    if (grid) {
      grid.classList.remove('mode-split', 'mode-diagram', 'mode-3d');
      grid.classList.add('mode-' + mode);
    }
    for (const m of ['split', 'diagram', '3d']) {
      const btn = document.getElementById('mode-' + m);
      if (btn) btn.classList.toggle('active', m === mode);
    }
    if (mode !== 'diagram' && window.T7Engine) {
      requestAnimationFrame(() => window.T7Engine.render3D());
    }
  }

  function applyLbZoom() {
    const img = document.getElementById('lb-img');
    const btn = document.getElementById('lb-zoom-btn');
    if (!img || !btn) return;
    if (lbZoomed) {
      img.style.width = '215%';
      img.style.maxWidth = 'none';
      btn.textContent = '🔍 1× Sığdır';
    } else {
      img.style.width = '100%';
      img.style.maxWidth = '100%';
      btn.textContent = '🔍 2× Büyüt';
    }
  }
  function toggleLbZoom() { lbZoomed = !lbZoomed; applyLbZoom(); }

  function syncLightboxContent() {
    const scen = getActiveScenario();
    const media = getStepImagePaths(scen, state.currentStep);
    if (!media) return;
    const isPry = (lbMode === 'pry');
    const img = document.getElementById('lb-img');
    const cap = document.getElementById('lb-caption');
    const swBtn = document.getElementById('lb-switch-btn');
    if (img) {
      img.src = isPry ? media.prySrc : media.routeSrc;
      img.alt = isPry ? media.pryCap : media.routeCap;
    }
    if (cap) cap.textContent = isPry ? media.pryCap : media.routeCap;
    if (swBtn) {
      swBtn.textContent = isPry ? '🔄 Genel Rota (1/2)' : '🔄 Yakın Çekim (2/2)';
    }
  }

  function openLightbox(mode) {
    const scen = getActiveScenario();
    const media = getStepImagePaths(scen, state.currentStep);
    if (!media) return;
    lbMode = (mode === 'pry') ? 'pry' : 'route';
    lbZoomed = false;
    applyLbZoom();
    syncLightboxContent();
    const scroller = document.getElementById('lb-scroll');
    if (scroller) { scroller.scrollTop = 0; scroller.scrollLeft = 0; }
    document.getElementById('lightbox')?.classList.add('open');
  }

  function switchLightboxImage() {
    lbMode = (lbMode === 'pry') ? 'route' : 'pry';
    lbZoomed = false;
    applyLbZoom();
    syncLightboxContent();
    const scroller = document.getElementById('lb-scroll');
    if (scroller) { scroller.scrollTop = 0; scroller.scrollLeft = 0; }
  }

  let is3DFullscreen = false;

  function getNativeFsElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function sync3DFullscreenHeader() {
    const scen = getActiveScenario();
    if (!scen) return;
    const pillsEl = document.getElementById('fs-scenario-pills');
    if (pillsEl) {
      pillsEl.innerHTML = getScenarios().map(sc => {
        const act = sc.id === scen.id;
        return `<button type="button" onclick="selectScenario('${escapeHtml(sc.id)}')" class="btn btn-sm" style="background:${act ? '#2563eb' : 'rgba(255,255,255,0.10)'}; color:#fff; border-color:${act ? '#60a5fa' : 'rgba(255,255,255,0.22)'};">${escapeHtml(sc.icon)} ${escapeHtml(sc.shortTitle)}</button>`;
      }).join('');
    }
    const stepLbl = document.getElementById('fs-step-label');
    if (stepLbl) {
      const cnt = getStepCount(scen);
      const st = scen.steps[state.currentStep] || scen.steps[1];
      stepLbl.textContent = `Adım ${state.currentStep}/${cnt}: ${st ? st.tab : ''}`;
    }
  }

  function apply3DFullscreenUI(active) {
    is3DFullscreen = !!active;
    const card = document.getElementById('webgl-card');
    if (card) card.classList.toggle('is-fullscreen', is3DFullscreen);
    document.body.classList.toggle('body-3d-fs', is3DFullscreen);

    const fabBtn = document.getElementById('btn-3d-fullscreen');
    if (fabBtn) {
      fabBtn.classList.toggle('active', is3DFullscreen);
      fabBtn.textContent = is3DFullscreen ? '✕ Çıkış' : '⛶ Tam Ekran';
    }
    const tbBtn = document.getElementById('btn-toolbar-fs');
    if (tbBtn) {
      tbBtn.classList.toggle('active', is3DFullscreen);
      tbBtn.textContent = is3DFullscreen ? '✕ Tam Ekrandan Çık' : '⛶ Tam Ekran';
    }
    if (is3DFullscreen) {
      // Ensure 3D stage is visible even if mobile mode was previously set to 'diagram'
      if (state.mobileMode === 'diagram') setMobileMode('split');
      sync3DFullscreenHeader();
    }
    if (window.T7Engine) {
      requestAnimationFrame(() => {
        window.T7Engine.render3D();
        setTimeout(() => window.T7Engine.render3D(), 90);
      });
    }
  }

  function exit3DFullscreen() {
    const fsEl = getNativeFsElement();
    if (fsEl) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen;
      if (exitFn) {
        try { Promise.resolve(exitFn.call(document)).catch(() => {}); } catch (_) {}
      }
    }
    apply3DFullscreenUI(false);
  }

  let nativeFsEntered = false;

  function toggle3DFullscreen() {
    if (is3DFullscreen || getNativeFsElement()) {
      exit3DFullscreen();
      return;
    }
    const card = document.getElementById('webgl-card');
    nativeFsEntered = false;
    apply3DFullscreenUI(true);
    if (card) {
      const reqFn = card.requestFullscreen || card.webkitRequestFullscreen;
      if (reqFn) {
        try {
          Promise.resolve(reqFn.call(card)).then(() => {
            if (getNativeFsElement() === card) nativeFsEntered = true;
          }).catch(() => {
            // Sandboxed iframes or iOS Safari keep clean CSS 100vw x 100dvh fullscreen fallback
          });
        } catch (_) {}
      }
    }
  }

  const onNativeFsChange = () => {
    const card = document.getElementById('webgl-card');
    const fsEl = getNativeFsElement();
    if (fsEl === card) {
      nativeFsEntered = true;
      apply3DFullscreenUI(true);
    } else if (!fsEl && nativeFsEntered && is3DFullscreen) {
      nativeFsEntered = false;
      apply3DFullscreenUI(false);
    }
  };
  document.addEventListener('fullscreenchange', onNativeFsChange);
  document.addEventListener('webkitfullscreenchange', onNativeFsChange);

  function closeLightbox() { document.getElementById('lightbox')?.classList.remove('open'); }
  function openPhoneModal() { document.getElementById('phone-modal')?.classList.add('open'); }
  function closePhoneModal() { document.getElementById('phone-modal')?.classList.remove('open'); }

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('lightbox')?.classList.contains('open')) { closeLightbox(); return; }
      if (document.getElementById('phone-modal')?.classList.contains('open')) { closePhoneModal(); return; }
      if (is3DFullscreen) { exit3DFullscreen(); return; }
      return;
    }
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (!document.getElementById('lightbox')?.classList.contains('open')) {
        e.preventDefault();
        toggle3DFullscreen();
        return;
      }
    }
    if (state.workspaceTab === 'guide' || is3DFullscreen) {
      if (e.key === 'ArrowLeft') prevStep();
      if (e.key === 'ArrowRight') nextStep();
    }
  });

  let toastTimer = null;
  function showExtLinkToast(msg, url) {
    const box = document.getElementById('ext-link-toast');
    const txt = document.getElementById('ext-link-toast-msg');
    const btn = document.getElementById('ext-link-toast-open');
    if (!box || !txt || !btn) return;
    txt.textContent = msg;
    btn.href = url;
    box.style.display = 'flex';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { box.style.display = 'none'; }, 7000);
  }
  function closeExtLinkToast() {
    const box = document.getElementById('ext-link-toast');
    if (box) box.style.display = 'none';
  }
  function copyOrderUrl(url) {
    if (!url) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(() => {
        showExtLinkToast(`📋 Link kopyalandı: ${url}`, url);
      }).catch(() => {
        showExtLinkToast(`🔗 Sipariş adresi: ${url}`, url);
      });
    } else {
      showExtLinkToast(`🔗 Sipariş adresi: ${url}`, url);
    }
  }

  // Ensure external links work smoothly even inside sandboxed IDE preview iframes
  document.addEventListener('click', e => {
    const a = e.target && e.target.closest ? e.target.closest('a[target="_blank"]') : null;
    if (!a || a.id === 'ext-link-toast-open') return;
    const href = a.getAttribute('href');
    if (!href || href === '#' || href.startsWith('javascript:')) return;
    let inIframe = false;
    try { inIframe = (window.self !== window.top); } catch (_) { inIframe = true; }
    if (inIframe) {
      e.preventDefault();
      let win = null;
      try { win = window.open(href, '_blank', 'noopener,noreferrer'); } catch (_) {}
      if (!win) {
        copyOrderUrl(href);
      } else {
        showExtLinkToast(`↗ Açılıyor: ${href}`, href);
      }
    }
  });

  // Expose public handlers for HTML attributes
  Object.assign(window, {
    selectScenario,
    selectStep,
    prevStep,
    nextStep,
    switchWorkspaceTab,
    toggleStepDone,
    toggleMobileDone,
    selectAmbientColor,
    togglePortalNightMode,
    toggleCamperBed,
    toggleBedFrameMode,
    toggleCamperMattress,
    toggleCamperDrawer,
    toggleCamperShades,
    toggleRackFoldState,
    setPortalRackMode,
    setBomCategory,
    toggleBomOwned,
    toggleEditBomItem,
    saveBomOverride,
    clearBomOverride,
    focusBomItemIn3D,
    toggleAddCustomBom,
    saveNewCustomBomItem,
    deleteCustomBomItem,
    exportScenarioBomCsv,
    copyOrderUrl,
    closeExtLinkToast,
    setMobileMode,
    toggle3DFullscreen,
    exit3DFullscreen,
    openLightbox,
    switchLightboxImage,
    closeLightbox,
    toggleLbZoom,
    openPhoneModal,
    closePhoneModal
  });

  // Boot Portal
  function initPortal() {
    loadState();
    const initial = getActiveScenario();
    renderStageToolbars();
    if (window.T7Engine && initial) {
      window.T7Engine.applyScenarioState(initial);
      window.T7Engine.applyStepState(1, initial.steps[1], true);
    }
    renderStageToolbars();
    renderHeaderMetrics();
    renderScenarioRail();
    renderWorkspaceNav();
    renderGuideWorkspace();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPortal);
  } else {
    initPortal();
  }
})();
