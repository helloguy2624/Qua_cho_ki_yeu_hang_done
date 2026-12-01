/**
 * Interactive drag-and-drop & click-to-upload photo slots for Four Box 4U.
 * Resizes images client-side and persists them in localStorage per container callback.
 */

window.PhotoSlots = (function () {
  const STORAGE_KEY = "four_box_4u_photos_v1";
  let fileInput = null;
  let activeRequest = null;

  function loadMap() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveMap(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
      return true;
    } catch {
      return false;
    }
  }

  function getPhoto(slotId) {
    return loadMap()[slotId] || null;
  }

  function setPhoto(slotId, dataUrl) {
    const map = loadMap();
    map[slotId] = dataUrl;
    return saveMap(map);
  }

  function removePhoto(slotId) {
    const map = loadMap();
    delete map[slotId];
    saveMap(map);
  }

  function readAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("File read failed"));
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Image decode failed"));
      img.onload = () => resolve(img);
      img.src = src;
    });
  }

  function resizeToJpeg(img, maxDim, quality) {
    let { width, height } = img;
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", quality);
  }

  async function handleFile(slotId, file, onUpdate) {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const rawUrl = await readAsDataUrl(file);
      const img = await loadImage(rawUrl);

      let saved = setPhoto(slotId, resizeToJpeg(img, 900, 0.84));
      if (!saved) {
        // Retry with stronger compression if localStorage quota is tight
        saved = setPhoto(slotId, resizeToJpeg(img, 560, 0.7));
      }

      if (saved && typeof onUpdate === "function") {
        onUpdate(slotId);
      }
    } catch {
      // Ignore unreadable or non-image files
    }
  }

  function ensureFileInput() {
    if (fileInput) return fileInput;
    fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.hidden = true;
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (file && activeRequest) {
        handleFile(activeRequest.slotId, file, activeRequest.onUpdate);
      }
      activeRequest = null;
      fileInput.value = "";
    });
    document.body.appendChild(fileInput);
    return fileInput;
  }

  function openPicker(slotId, onUpdate) {
    ensureFileInput();
    activeRequest = { slotId, onUpdate };
    fileInput.click();
  }

  /**
   * Binds click, keyboard, drag-and-drop, and remove handlers to [data-photo-slot]
   * elements inside a container without overwriting other containers' callbacks.
   */
  function attach(container, onUpdate) {
    if (!container) return;

    container.querySelectorAll("[data-photo-slot]").forEach((slotEl) => {
      const slotId = slotEl.getAttribute("data-photo-slot");

      slotEl.addEventListener("click", (e) => {
        if (e.target.closest("[data-remove-photo]")) return;
        openPicker(slotId, onUpdate);
      });

      slotEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPicker(slotId, onUpdate);
        }
      });

      slotEl.addEventListener("dragover", (e) => {
        e.preventDefault();
        slotEl.classList.add("is-dragover");
      });

      slotEl.addEventListener("dragleave", () => {
        slotEl.classList.remove("is-dragover");
      });

      slotEl.addEventListener("drop", (e) => {
        e.preventDefault();
        slotEl.classList.remove("is-dragover");
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) {
          handleFile(slotId, file, onUpdate);
        }
      });

      const removeBtn = slotEl.querySelector("[data-remove-photo]");
      if (removeBtn) {
        removeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          removePhoto(slotId);
          if (typeof onUpdate === "function") {
            onUpdate(slotId);
          }
        });
      }
    });
  }

  return {
    getPhoto,
    attach
  };
})();
