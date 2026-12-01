/**
 * Main application logic for Four Box 4U — Món Quà Nhỏ Tặng Hằng.
 * Renders reusable scrapbook components from window.GIFT_CONTENT & window.ILLUSTRATIONS.
 */

(function () {
  const content = window.GIFT_CONTENT;
  const art = window.ILLUSTRATIONS;
  const nav = window.Navigation;
  const photos = window.PhotoSlots;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSavedPhoto(slotId) {
    return photos ? photos.getPhoto(slotId) : null;
  }

  function hydrateStaticIllustrations() {
    document.querySelectorAll("[data-illustration]").forEach((slot) => {
      const key = slot.getAttribute("data-illustration");
      if (art[key]) {
        slot.innerHTML = art[key];
      }
    });
  }

  function hydrateContentFields() {
    document.querySelectorAll("[data-content]").forEach((el) => {
      const path = el.getAttribute("data-content").split(".");
      const value = path.reduce((acc, key) => (acc ? acc[key] : undefined), content);
      if (typeof value === "string") {
        el.textContent = value;
      }
    });
  }

  /**
   * Shared photo drop-zone renderer used by both the Polaroid strip and Box #04 (Memories).
   */
  function renderPhotoSlot({ slotId, caption, image, fallbackHtml, frameClass }) {
    const savedUrl = getSavedPhoto(slotId);
    const safeCaption = escapeHtml(caption);

    let mediaHtml = fallbackHtml;
    if (savedUrl) {
      mediaHtml = `
        <img class="polaroid-img" src="${savedUrl}" alt="${safeCaption}" />
        <button type="button" class="photo-remove-btn" data-remove-photo aria-label="Xóa ảnh" title="Xóa ảnh">×</button>
      `;
    } else if (image) {
      mediaHtml = `
        <img class="polaroid-img" src="${escapeHtml(image)}" alt="${safeCaption}" loading="lazy" onerror="this.hidden=true; this.nextElementSibling.hidden=false;" />
        ${fallbackHtml.replace(/^<([a-z]+)/i, "<$1 hidden")}
      `;
    }

    return `
      <div
        class="${frameClass} photo-drop-zone"
        data-photo-slot="${escapeHtml(slotId)}"
        role="button"
        tabindex="0"
        aria-label="Kéo thả hoặc bấm để chọn ảnh cho ${safeCaption}"
        title="Kéo thả ảnh vào đây hoặc bấm để tải ảnh lên"
      >
        ${mediaHtml}
      </div>
    `;
  }

  function renderGiftGrid() {
    const grid = document.getElementById("gift-grid");
    if (!grid) return;

    grid.innerHTML = content.boxes
      .map(
        (box) => `
        <button
          type="button"
          class="gift-card"
          data-box-id="${escapeHtml(box.id)}"
          data-accent="${escapeHtml(box.accent)}"
          style="--card-tilt: ${escapeHtml(box.rotation)};"
          aria-label="Mở ${escapeHtml(box.title)}: ${escapeHtml(box.description)}"
        >
          <div class="gift-card-top">
            <span class="gift-card-num">#${escapeHtml(box.number)}</span>
            <span class="gift-card-tag">${escapeHtml(box.tag)}</span>
          </div>
          <div class="gift-card-art" aria-hidden="true">
            ${art[box.id] || ""}
          </div>
          <h2 class="gift-card-title">${escapeHtml(box.title)}</h2>
          <p class="gift-card-desc">${escapeHtml(box.description)}</p>
          <span class="gift-card-cta">mở hộp →</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".gift-card").forEach((card) => {
      card.addEventListener("click", () => openBox(card.getAttribute("data-box-id")));
    });
  }

  function renderPolaroidStrip() {
    const strip = document.getElementById("polaroid-strip");
    const stripHint = document.getElementById("strip-checkin-hint");
    if (!strip) return;

    const hasStripPhoto = content.polaroidStrip.some((item) => getSavedPhoto(`strip-${item.id}`));
    if (stripHint) {
      stripHint.hidden = hasStripPhoto;
    }

    strip.innerHTML = content.polaroidStrip
      .map((item) => {
        const fallbackSvg = art[`mini-${item.icon}`] || "";
        const slotHtml = renderPhotoSlot({
          slotId: `strip-${item.id}`,
          caption: item.caption,
          image: item.image,
          fallbackHtml: `<span class="polaroid-fallback" aria-hidden="true">${fallbackSvg}</span>`,
          frameClass: "polaroid-photo"
        });

        return `
          <figure class="polaroid-card" style="--polaroid-tilt: ${escapeHtml(item.rotation)};">
            ${slotHtml}
            <figcaption class="polaroid-caption">${escapeHtml(item.caption)}</figcaption>
          </figure>
        `;
      })
      .join("");

    if (photos) {
      photos.attach(strip, renderPolaroidStrip);
    }
  }

  const DETAIL_RENDERERS = {
    flowers(box) {
      if (!box.items) return "";
      return `
        <div class="detail-cards">
          ${box.items
            .map(
              (item) => `
              <div class="wish-card">
                <h3>✿ ${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.note)}</p>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    },

    letters(box) {
      if (!box.letterParagraphs) return "";
      const bunnyHtml = box.letterBunny
        ? `<pre class="letter-bunny">${escapeHtml(box.letterBunny)}</pre>`
        : "";
      const closingHtml = box.letterClosing
        ? box.letterClosing.map((p) => `<p>${escapeHtml(p)}</p>`).join("")
        : "";

      return `
        <div class="letter-sheet">
          ${box.letterParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
          ${bunnyHtml}
          ${closingHtml}
          <p class="letter-signoff">${escapeHtml(box.letterSignoff || "")}</p>
        </div>
      `;
    },

    moments(box) {
      if (!box.prompts) return "";
      return `
        <div class="moment-list">
          ${box.prompts
            .map(
              (prompt) => `
              <div class="moment-item">
                <span class="moment-bullet" aria-hidden="true">✦</span>
                <span>${escapeHtml(prompt)}</span>
              </div>
            `
            )
            .join("")}
        </div>
      `;
    },

    memories(box) {
      if (!box.frames) return "";
      const hasMemoryPhoto = box.frames.some((_, idx) => getSavedPhoto(`memory-${idx}`));
      const hintHtml = hasMemoryPhoto
        ? ""
        : `<p class="checkin-hint checkin-hint--detail">${escapeHtml(content.dashboard.checkinHint)}</p>`;

      return `
        ${hintHtml}
        <div class="detail-polaroids">
          ${box.frames
            .map((frame, idx) => {
              const slotHtml = renderPhotoSlot({
                slotId: `memory-${idx}`,
                caption: frame.caption,
                image: frame.image,
                fallbackHtml: `<span class="photo-empty-label">${escapeHtml(content.dashboard.emptyPhotoLabel)}</span>`,
                frameClass: "detail-polaroid-frame"
              });

              return `
                <div class="detail-polaroid">
                  ${slotHtml}
                  <p class="detail-polaroid-caption">${escapeHtml(frame.caption)}</p>
                  <span class="detail-polaroid-date">${escapeHtml(frame.date)}</span>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }
  };

  function renderDetailPills(activeId) {
    const pillsContainer = document.getElementById("detail-nav-pills");
    if (!pillsContainer) return;

    pillsContainer.innerHTML = content.boxes
      .map(
        (box) => `
        <button
          type="button"
          class="nav-pill ${box.id === activeId ? "nav-pill--active" : ""}"
          data-box-id="${escapeHtml(box.id)}"
        >
          ${escapeHtml(box.title)}
        </button>
      `
      )
      .join("");

    pillsContainer.querySelectorAll(".nav-pill").forEach((pill) => {
      pill.addEventListener("click", () => openBox(pill.getAttribute("data-box-id")));
    });
  }

  function openBox(boxId) {
    const box = content.boxes.find((b) => b.id === boxId);
    const paper = document.getElementById("detail-paper");
    if (!box || !paper) return;

    const renderBody = DETAIL_RENDERERS[box.id];
    paper.innerHTML = `
      <header class="detail-header">
        <div class="detail-art" aria-hidden="true">${art[box.id] || ""}</div>
        <div>
          <span class="detail-kicker">Hộp #${escapeHtml(box.number)} — ${escapeHtml(box.title)}</span>
          <h1 id="detail-title" class="detail-title">${escapeHtml(box.sectionTitle)}</h1>
          <p class="detail-intro">${escapeHtml(box.sectionIntro)}</p>
        </div>
      </header>
      <div class="detail-body">
        ${renderBody ? renderBody(box) : ""}
      </div>
    `;

    renderDetailPills(box.id);
    if (photos) {
      photos.attach(paper, () => openBox(box.id));
    }
    nav.showBoxDetail();
  }

  function bindControls() {
    const actionsRow = document.getElementById("welcome-actions");
    const noThanksPanel = document.getElementById("no-thanks-panel");

    function setNoThanksVisible(visible) {
      if (actionsRow) actionsRow.hidden = visible;
      if (noThanksPanel) noThanksPanel.hidden = !visible;
    }

    const bindings = [
      ["btn-yes", () => nav.showDashboard()],
      ["btn-no", () => setNoThanksVisible(true)],
      ["btn-retry-yes", () => {
        setNoThanksVisible(false);
        nav.showDashboard();
      }],
      ["btn-back-welcome", () => setNoThanksVisible(false)],
      ["btn-return-welcome", () => nav.showWelcome()],
      ["btn-back-dashboard", () => nav.showDashboard()]
    ];

    bindings.forEach(([id, handler]) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", handler);
    });
  }

  function init() {
    hydrateStaticIllustrations();
    hydrateContentFields();
    renderGiftGrid();
    renderPolaroidStrip();
    bindControls();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
