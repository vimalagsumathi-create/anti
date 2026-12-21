/**
 * Matrix Studio — Artistic High-Contrast Black & White QR Code Portrait Generator
 * Pure HTML5 Canvas + Vector SVG export (100% client-side).
 */

const DEFAULTS = {
  style: "binary", // "binary" | "halftone" | "dots"
  gridSize: 57,
  contrast: 1.45,
  threshold: 0,
  edgeStrength: 0.65,
  ditherAmount: 0.45,
  showFinders: true,
  showTiming: true,
  autoLevels: true,
  invertColors: false,
};

const QUIET_ZONE = 4; // Standard QR white border in modules
const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

const MODE_LABELS = {
  binary: "Binary QR",
  halftone: "Square Matrix",
  dots: "Dot Matrix",
};

document.addEventListener("DOMContentLoaded", () => {
  const outputCanvas = document.getElementById("outputCanvas");
  const ctx = outputCanvas.getContext("2d");

  const dropzone = document.getElementById("dropzone");
  const photoInput = document.getElementById("photoInput");
  const uploadBtn = document.getElementById("uploadBtn");
  const useSampleBtn = document.getElementById("useSampleBtn");
  const resetControlsBtn = document.getElementById("resetControlsBtn");
  const downloadSvgBtn = document.getElementById("downloadSvgBtn");
  const downloadPngBtn = document.getElementById("downloadPngBtn");

  const styleButtons = document.querySelectorAll(".seg-btn");
  const gridSizeInput = document.getElementById("gridSize");
  const contrastInput = document.getElementById("contrast");
  const thresholdInput = document.getElementById("threshold");
  const edgeStrengthInput = document.getElementById("edgeStrength");
  const ditherAmountInput = document.getElementById("ditherAmount");

  const showFindersInput = document.getElementById("showFinders");
  const showTimingInput = document.getElementById("showTiming");
  const autoLevelsInput = document.getElementById("autoLevels");
  const invertColorsInput = document.getElementById("invertColors");

  const gridSizeOut = document.getElementById("gridSizeOut");
  const contrastOut = document.getElementById("contrastOut");
  const thresholdOut = document.getElementById("thresholdOut");
  const edgeStrengthOut = document.getElementById("edgeStrengthOut");
  const ditherAmountOut = document.getElementById("ditherAmountOut");

  const sourceLabel = document.getElementById("sourceLabel");
  const matrixLabel = document.getElementById("matrixLabel");
  const moduleCountLabel = document.getElementById("moduleCountLabel");
  const modeLabel = document.getElementById("modeLabel");

  const state = { ...DEFAULTS };
  let sourceImage = null; // HTMLImageElement or HTMLCanvasElement
  let sourceName = "Sample Portrait";
  let currentSVG = "";
  let rafId = null;

  // --- Synthesize a clean high-contrast portrait sample for immediate preview ---
  const createSamplePortrait = () => {
    const size = 512;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");

    // Clean bright background
    g.fillStyle = "#f7f7f7";
    g.fillRect(0, 0, size, size);

    // Subtle radial vignette around head for editorial depth
    const bgGrad = g.createRadialGradient(256, 215, 70, 256, 240, 285);
    bgGrad.addColorStop(0, "#ffffff");
    bgGrad.addColorStop(1, "#dedede");
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, size, size);

    // Shoulders / minimalist turtleneck
    g.fillStyle = "#161616";
    g.beginPath();
    g.moveTo(64, 512);
    g.quadraticCurveTo(88, 398, 206, 372);
    g.lineTo(306, 372);
    g.quadraticCurveTo(424, 398, 448, 512);
    g.closePath();
    g.fill();

    // Neck shadow
    g.fillStyle = "#b8b8b8";
    g.fillRect(216, 318, 80, 66);
    g.fillStyle = "#7a7a7a";
    g.beginPath();
    g.ellipse(256, 326, 46, 22, 0, 0, Math.PI * 2);
    g.fill();

    // Hair mass (back & crown)
    g.fillStyle = "#141414";
    g.beginPath();
    g.ellipse(256, 184, 118, 126, 0, 0, Math.PI * 2);
    g.fill();

    // Head base
    const faceGrad = g.createRadialGradient(232, 198, 26, 256, 218, 118);
    faceGrad.addColorStop(0, "#f5f5f5");
    faceGrad.addColorStop(0.62, "#d8d8d8");
    faceGrad.addColorStop(1, "#8d8d8d");
    g.fillStyle = faceGrad;
    g.beginPath();
    g.moveTo(164, 194);
    g.quadraticCurveTo(164, 304, 256, 336);
    g.quadraticCurveTo(348, 304, 348, 194);
    g.quadraticCurveTo(348, 116, 256, 112);
    g.quadraticCurveTo(164, 116, 164, 194);
    g.closePath();
    g.fill();

    // Ears
    g.fillStyle = "#bdbdbd";
    g.beginPath();
    g.ellipse(158, 224, 14, 28, -0.1, 0, Math.PI * 2);
    g.ellipse(354, 224, 14, 28, 0.1, 0, Math.PI * 2);
    g.fill();

    // Sculpted side hair sweep
    g.fillStyle = "#111111";
    g.beginPath();
    g.moveTo(150, 200);
    g.quadraticCurveTo(148, 86, 258, 72);
    g.quadraticCurveTo(364, 82, 362, 202);
    g.quadraticCurveTo(344, 142, 290, 126);
    g.quadraticCurveTo(222, 110, 174, 152);
    g.closePath();
    g.fill();

    // Eyebrows
    g.fillStyle = "#191919";
    g.beginPath();
    g.moveTo(192, 198);
    g.quadraticCurveTo(216, 184, 240, 194);
    g.quadraticCurveTo(218, 196, 192, 206);
    g.closePath();
    g.fill();

    g.beginPath();
    g.moveTo(320, 198);
    g.quadraticCurveTo(296, 184, 272, 194);
    g.quadraticCurveTo(294, 196, 320, 206);
    g.closePath();
    g.fill();

    // Eyes
    [216, 296].forEach((ex) => {
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.ellipse(ex, 214, 18, 9.5, 0, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = "#111111";
      g.beginPath();
      g.arc(ex, 214, 8.5, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(ex - 2.5, 211, 2.5, 0, Math.PI * 2);
      g.fill();

      g.strokeStyle = "#111111";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(ex - 19, 214);
      g.quadraticCurveTo(ex, 201, ex + 19, 214);
      g.stroke();
    });

    // Subtle right-side cheekbone shadow
    const cheekGrad = g.createLinearGradient(256, 200, 348, 260);
    cheekGrad.addColorStop(0, "rgba(0,0,0,0)");
    cheekGrad.addColorStop(1, "rgba(0,0,0,0.34)");
    g.fillStyle = cheekGrad;
    g.beginPath();
    g.moveTo(270, 196);
    g.lineTo(348, 196);
    g.quadraticCurveTo(346, 300, 256, 336);
    g.closePath();
    g.fill();

    // Nose bridge & tip
    g.strokeStyle = "#4d4d4d";
    g.lineWidth = 5;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(256, 206);
    g.lineTo(258, 256);
    g.stroke();

    g.fillStyle = "#3a3a3a";
    g.beginPath();
    g.ellipse(244, 262, 6, 3.8, 0.25, 0, Math.PI * 2);
    g.ellipse(268, 262, 6, 3.8, -0.25, 0, Math.PI * 2);
    g.fill();

    // Lips
    g.fillStyle = "#4c4c4c";
    g.beginPath();
    g.moveTo(226, 288);
    g.quadraticCurveTo(245, 278, 256, 284);
    g.quadraticCurveTo(267, 278, 286, 288);
    g.quadraticCurveTo(256, 294, 226, 288);
    g.fill();

    g.fillStyle = "#2b2b2b";
    g.beginPath();
    g.moveTo(228, 289);
    g.quadraticCurveTo(256, 306, 284, 289);
    g.quadraticCurveTo(256, 296, 228, 289);
    g.fill();

    // Crisp jawline contour
    g.strokeStyle = "rgba(12, 12, 12, 0.72)";
    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(168, 228);
    g.quadraticCurveTo(176, 308, 256, 336);
    g.quadraticCurveTo(336, 308, 344, 228);
    g.stroke();

    return c;
  };

  // --- QR Structural Zone Helpers ---
  const isFinderZone = (r, c, n) => {
    if (!state.showFinders) return false;
    // 7x7 finder + 1-module white separator = 8x8 corner zones
    if (r < 8 && c < 8) return true;
    if (r < 8 && c >= n - 8) return true;
    if (r >= n - 8 && c < 8) return true;
    return false;
  };

  const getFinderModule = (r, c, n) => {
    const checkBox = (lr, lc) => {
      if (lr < 0 || lr > 6 || lc < 0 || lc > 6) return 0; // white separator
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return 1;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return 1;
      return 0;
    };
    if (r < 8 && c < 8) return checkBox(r, c);
    if (r < 8 && c >= n - 8) return checkBox(r, c - (n - 7));
    if (r >= n - 8 && c < 8) return checkBox(r - (n - 7), c);
    return null;
  };

  const isAlignmentZone = (r, c, n) => {
    if (!state.showTiming || !state.showFinders || n < 37) return false;
    const center = n - 7;
    return r >= center - 2 && r <= center + 2 && c >= center - 2 && c <= center + 2;
  };

  const getAlignmentModule = (r, c, n) => {
    const center = n - 7;
    const lr = r - (center - 2);
    const lc = c - (center - 2);
    if (lr === 0 || lr === 4 || lc === 0 || lc === 4) return 1;
    if (lr === 2 && lc === 2) return 1;
    return 0;
  };

  const isTimingZone = (r, c, n) => {
    if (!state.showTiming || !state.showFinders) return false;
    const onH = r === 6 && c >= 8 && c < n - 8;
    const onV = c === 6 && r >= 8 && r < n - 8;
    return onH || onV;
  };

  const getTimingModule = (r, c) => ((r + c) % 2 === 0 ? 1 : 0);

  // --- Image Sampling, Auto-Levels, & Sobel Edge Detection ---
  const sampleImageGrid = (img, n) => {
    const sw = img.naturalWidth || img.width;
    const sh = img.naturalHeight || img.height;
    const side = Math.min(sw, sh);
    // Slightly upward bias on portrait crops keeps eyes & hair well framed
    const sx = (sw - side) / 2;
    const sy = Math.max(0, (sh - side) * 0.35);

    // High-res buffer (2x) for sharper Sobel facial contour detection
    const hi = n * 2;
    const hiCanvas = document.createElement("canvas");
    hiCanvas.width = hi;
    hiCanvas.height = hi;
    const hctx = hiCanvas.getContext("2d", { willReadFrequently: true });
    hctx.fillStyle = "#ffffff";
    hctx.fillRect(0, 0, hi, hi);
    hctx.imageSmoothingEnabled = true;
    hctx.imageSmoothingQuality = "high";
    hctx.drawImage(img, sx, sy, side, side, 0, 0, hi, hi);

    const hiData = hctx.getImageData(0, 0, hi, hi).data;
    const hiGray = new Float32Array(hi * hi);
    for (let i = 0; i < hi * hi; i++) {
      const p = i * 4;
      hiGray[i] =
        (0.2126 * hiData[p] + 0.7152 * hiData[p + 1] + 0.0722 * hiData[p + 2]) / 255;
    }

    // Downsample grayscale to n x n grid
    const gray = new Float32Array(n * n);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const y = r * 2;
        const x = c * 2;
        const avg =
          (hiGray[y * hi + x] +
            hiGray[y * hi + x + 1] +
            hiGray[(y + 1) * hi + x] +
            hiGray[(y + 1) * hi + x + 1]) *
          0.25;
        gray[r * n + c] = avg;
      }
    }

    // Robust percentile auto-levels stretch (2%–98%)
    if (state.autoLevels) {
      const sorted = Float32Array.from(gray).sort();
      const low = sorted[Math.floor(sorted.length * 0.02)];
      const high = sorted[Math.floor(sorted.length * 0.98)];
      const span = Math.max(0.08, high - low);
      for (let i = 0; i < gray.length; i++) {
        gray[i] = Math.min(1, Math.max(0, (gray[i] - low) / span));
      }
    }

    // Sobel edge magnitude at high resolution, max-pooled to n x n
    const edges = new Float32Array(n * n);
    let maxEdge = 0.001;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        let localMax = 0;
        for (let dy = 0; dy < 2; dy++) {
          for (let dx = 0; dx < 2; dx++) {
            const y = Math.min(hi - 2, Math.max(1, r * 2 + dy));
            const x = Math.min(hi - 2, Math.max(1, c * 2 + dx));
            const tl = hiGray[(y - 1) * hi + (x - 1)];
            const tc = hiGray[(y - 1) * hi + x];
            const tr = hiGray[(y - 1) * hi + (x + 1)];
            const ml = hiGray[y * hi + (x - 1)];
            const mr = hiGray[y * hi + (x + 1)];
            const bl = hiGray[(y + 1) * hi + (x - 1)];
            const bc = hiGray[(y + 1) * hi + x];
            const br = hiGray[(y + 1) * hi + (x + 1)];

            const gx = -tl + tr - 2 * ml + 2 * mr - bl + br;
            const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
            const mag = Math.hypot(gx, gy);
            if (mag > localMax) localMax = mag;
          }
        }
        edges[r * n + c] = localMax;
        if (localMax > maxEdge) maxEdge = localMax;
      }
    }

    // Normalize edge magnitudes cleanly
    for (let i = 0; i < edges.length; i++) {
      edges[i] = Math.min(1, edges[i] / Math.max(0.55, maxEdge * 0.85));
    }

    return { gray, edges };
  };

  // --- Compute QR Module Weights (0 = pure white, 1 = solid black) ---
  const buildMatrix = (img) => {
    const n = state.gridSize;
    const { gray, edges } = sampleImageGrid(img, n);
    const matrix = new Float32Array(n * n);
    let activeModules = 0;

    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const idx = r * n + c;

        // Structural QR patterns override image data cleanly
        if (isFinderZone(r, c, n)) {
          const val = getFinderModule(r, c, n);
          matrix[idx] = val;
          if (val > 0.5) activeModules++;
          continue;
        }
        if (isAlignmentZone(r, c, n)) {
          const val = getAlignmentModule(r, c, n);
          matrix[idx] = val;
          if (val > 0.5) activeModules++;
          continue;
        }
        if (isTimingZone(r, c, n)) {
          const val = getTimingModule(r, c);
          matrix[idx] = val;
          if (val > 0.5) activeModules++;
          continue;
        }

        // Convert brightness -> ink darkness (0 white, 1 black)
        let lum = gray[idx];
        // Apply crisp contrast around midpoint 0.5
        lum = (lum - 0.5) * state.contrast + 0.5 + state.threshold;
        lum = Math.min(1, Math.max(0, lum));
        let ink = 1 - lum;

        // Seamlessly lock facial outlines into the square grid
        const edge = edges[idx];
        if (state.edgeStrength > 0 && edge > 0.16) {
          ink = Math.min(1, ink + (edge - 0.16) * state.edgeStrength * 0.92);
        }

        if (state.style === "binary") {
          // Ordered 4x4 Bayer dithering keeps the crisp QR geometric matrix feel
          const bayer = (BAYER_4X4[r & 3][c & 3] + 0.5) / 16 - 0.5;
          const thresholded = ink + bayer * state.ditherAmount > 0.5 ? 1 : 0;
          matrix[idx] = thresholded;
          if (thresholded) activeModules++;
        } else {
          // Subtle quantized tonal steps for sharp digital vector look
          const ditherBias =
            state.ditherAmount > 0
              ? ((BAYER_4X4[r & 3][c & 3] + 0.5) / 16 - 0.5) * state.ditherAmount * 0.18
              : 0;
          const quantized = Math.min(1, Math.max(0, ink + ditherBias));
          // Keep clean white highlights free of stray specks
          const finalWeight = quantized < 0.08 ? 0 : quantized;
          matrix[idx] = finalWeight;
          if (finalWeight > 0) activeModules++;
        }
      }
    }

    return { n, matrix, activeModules };
  };

  // --- Draw Matrix on Canvas & Construct Exact Vector SVG ---
  const render = () => {
    if (!sourceImage) return;
    const { n, matrix, activeModules } = buildMatrix(sourceImage);
    const total = n + QUIET_ZONE * 2;

    const fg = state.invertColors ? "#FFFFFF" : "#000000";
    const bg = state.invertColors ? "#000000" : "#FFFFFF";

    // Crisp integer pixel sizing on preview canvas
    const targetPx = 1024;
    const cellPx = Math.floor(targetPx / total);
    const canvasSize = cellPx * total;
    outputCanvas.width = canvasSize;
    outputCanvas.height = canvasSize;

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvasSize, canvasSize);
    ctx.fillStyle = fg;

    const svgShapes = [];

    for (let r = 0; r < n; r++) {
      const yCell = r + QUIET_ZONE;

      if (state.style === "binary") {
        // Run-length merge horizontal solid modules for compact, ultra-sharp SVG
        let runStart = -1;
        for (let c = 0; c <= n; c++) {
          const on = c < n && matrix[r * n + c] > 0.5;
          if (on && runStart === -1) {
            runStart = c;
          } else if (!on && runStart !== -1) {
            const w = c - runStart;
            const xCell = runStart + QUIET_ZONE;
            ctx.fillRect(xCell * cellPx, yCell * cellPx, w * cellPx, cellPx);
            svgShapes.push(`<rect x="${xCell}" y="${yCell}" width="${w}" height="1"/>`);
            runStart = -1;
          }
        }
      } else {
        for (let c = 0; c < n; c++) {
          const weight = matrix[r * n + c];
          if (weight <= 0) continue;

          const xCell = c + QUIET_ZONE;
          const structural =
            isFinderZone(r, c, n) || isAlignmentZone(r, c, n) || isTimingZone(r, c, n);

          if (structural) {
            // Keep finder, alignment & timing marks razor-sharp solid squares
            ctx.fillRect(xCell * cellPx, yCell * cellPx, cellPx, cellPx);
            svgShapes.push(`<rect x="${xCell}" y="${yCell}" width="1" height="1"/>`);
            continue;
          }

          if (state.style === "halftone") {
            const scale = Math.min(1, Math.max(0.24, Math.sqrt(weight) * 0.96));
            const size = scale * cellPx;
            const offset = (cellPx - size) / 2;
            ctx.fillRect(xCell * cellPx + offset, yCell * cellPx + offset, size, size);

            const s = scale.toFixed(3);
            const o = ((1 - scale) / 2).toFixed(3);
            svgShapes.push(
              `<rect x="${(xCell + Number(o)).toFixed(3)}" y="${(yCell + Number(o)).toFixed(3)}" width="${s}" height="${s}"/>`
            );
          } else {
            // Crisp circular dot matrix (area-proportional radius)
            const radiusRatio = Math.min(0.49, Math.max(0.11, Math.sqrt(weight) * 0.49));
            const cx = (xCell + 0.5) * cellPx;
            const cy = (yCell + 0.5) * cellPx;
            ctx.beginPath();
            ctx.arc(cx, cy, radiusRatio * cellPx, 0, Math.PI * 2);
            ctx.fill();

            svgShapes.push(
              `<circle cx="${(xCell + 0.5).toFixed(2)}" cy="${(yCell + 0.5).toFixed(2)}" r="${radiusRatio.toFixed(3)}"/>`
            );
          }
        }
      }
    }

    const shapeAttr = state.style === "dots" ? "" : ' shape-rendering="crispEdges"';
    currentSVG = [
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="1600" height="1600"${shapeAttr}>`,
      `<rect width="${total}" height="${total}" fill="${bg}"/>`,
      `<g fill="${fg}">`,
      svgShapes.join(""),
      `</g></svg>`,
    ].join("");

    // Update metadata strip
    sourceLabel.textContent = sourceName;
    matrixLabel.textContent = `${n} × ${n}`;
    moduleCountLabel.textContent = activeModules.toLocaleString();
    modeLabel.textContent = MODE_LABELS[state.style];
  };

  const scheduleRender = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  };

  // --- Sync UI controls with state ---
  const syncOutputs = () => {
    gridSizeOut.textContent = String(state.gridSize);
    contrastOut.textContent = Number(state.contrast).toFixed(2);
    thresholdOut.textContent = Number(state.threshold).toFixed(2);
    edgeStrengthOut.textContent = Number(state.edgeStrength).toFixed(2);
    ditherAmountOut.textContent = Number(state.ditherAmount).toFixed(2);
  };

  const applyDefaults = () => {
    Object.assign(state, DEFAULTS);
    gridSizeInput.value = DEFAULTS.gridSize;
    contrastInput.value = DEFAULTS.contrast;
    thresholdInput.value = DEFAULTS.threshold;
    edgeStrengthInput.value = DEFAULTS.edgeStrength;
    ditherAmountInput.value = DEFAULTS.ditherAmount;
    showFindersInput.checked = DEFAULTS.showFinders;
    showTimingInput.checked = DEFAULTS.showTiming;
    autoLevelsInput.checked = DEFAULTS.autoLevels;
    invertColorsInput.checked = DEFAULTS.invertColors;
    styleButtons.forEach((btn) => {
      const active = btn.dataset.style === DEFAULTS.style;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    syncOutputs();
    scheduleRender();
  };

  // --- File Loading ---
  const loadPhotoFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        sourceImage = img;
        sourceName = file.name.length > 20 ? `${file.name.slice(0, 17)}…` : file.name;
        scheduleRender();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  // --- Event Listeners ---
  uploadBtn.addEventListener("click", () => photoInput.click());
  dropzone.addEventListener("click", () => photoInput.click());

  photoInput.addEventListener("change", () => {
    const file = photoInput.files && photoInput.files[0];
    if (file) loadPhotoFile(file);
    photoInput.value = "";
  });

  ["dragenter", "dragover"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragging");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragging");
    });
  });

  dropzone.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadPhotoFile(file);
  });

  useSampleBtn.addEventListener("click", () => {
    sourceImage = createSamplePortrait();
    sourceName = "Sample Portrait";
    scheduleRender();
  });

  resetControlsBtn.addEventListener("click", applyDefaults);

  styleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.style = btn.dataset.style;
      styleButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      scheduleRender();
    });
  });

  const bindRange = (input, key, parse = parseFloat) => {
    input.addEventListener("input", () => {
      state[key] = parse(input.value);
      syncOutputs();
      scheduleRender();
    });
  };

  bindRange(gridSizeInput, "gridSize", (v) => parseInt(v, 10));
  bindRange(contrastInput, "contrast");
  bindRange(thresholdInput, "threshold");
  bindRange(edgeStrengthInput, "edgeStrength");
  bindRange(ditherAmountInput, "ditherAmount");

  const bindCheck = (input, key) => {
    input.addEventListener("change", () => {
      state[key] = input.checked;
      scheduleRender();
    });
  };

  bindCheck(showFindersInput, "showFinders");
  bindCheck(showTimingInput, "showTiming");
  bindCheck(autoLevelsInput, "autoLevels");
  bindCheck(invertColorsInput, "invertColors");

  // --- Vector SVG & High-Res PNG Downloads ---
  const triggerDownload = (url, filename) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  downloadSvgBtn.addEventListener("click", () => {
    if (!currentSVG) return;
    const blob = new Blob([currentSVG], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    triggerDownload(url, `matrix-portrait-${state.style}-${state.gridSize}.svg`);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  downloadPngBtn.addEventListener("click", () => {
    const url = outputCanvas.toDataURL("image/png");
    triggerDownload(url, `matrix-portrait-${state.style}-${state.gridSize}.png`);
  });

  // Initial render with crisp built-in sample portrait
  sourceImage = createSamplePortrait();
  syncOutputs();
  render();
});
