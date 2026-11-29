const PIN_CODE = "aden";
const STORAGE_KEY = "berry_bucket_sticker_tulip_v1";

const DEFAULT_NOTE_1 =
  "happy holiday dan semangat buat besok ujian nya, btw maaf ya beberapa bulan lalu suka cuekin kamu, marahin kamu sekarang aku sadar kalo aku ga layak untuk mu karna sifat ku kyk gitu andai kita bisa mengulang dari awal lg kalo kamu mau jadi ku akan tetap stay disini menunggu hati mu terbuka lagi kalo nggak juga gpp :)";
const DEFAULT_NOTE_2 =
  ":b ku bikin ini cmn biar hubungan teman kita ga asing aja";

const DEFAULT_ITEMS = [{ kind: "tulip", stage: 0 }];

const pinView = document.getElementById("pin-view");
const bucketView = document.getElementById("bucket-view");
const pinForm = document.getElementById("pin-form");
const pinInput = document.getElementById("pin-input");
const pinMsg = document.getElementById("pin-msg");

const bucketWrap = document.querySelector(".bucket-wrap");
const bucketFlowers = document.getElementById("bucket-flowers");
const waterEffect = document.getElementById("water-effect");
const waterBtn = document.getElementById("water-btn");
const addTulipBtn = document.getElementById("add-tulip-btn");
const addBerryBtn = document.getElementById("add-berry-btn");
const addBowBtn = document.getElementById("add-bow-btn");
const summaryList = document.getElementById("summary-list");
const resetBtn = document.getElementById("reset-btn");

const toggleEditorBtn = document.getElementById("toggle-editor-btn");
const hideEditorBtn = document.getElementById("hide-editor-btn");
const messagePanel = document.getElementById("message-panel");
const noteInput1 = document.getElementById("note-input-1");
const noteInput2 = document.getElementById("note-input-2");
const saveBtn = document.getElementById("save-btn");
const copyLinkBtn = document.getElementById("copy-link-btn");
const saveMsg = document.getElementById("save-msg");
const bloomMessageCard = document.getElementById("bloom-message-card");
const bloomMessage1 = document.getElementById("bloom-message-1");
const bloomMessage2 = document.getElementById("bloom-message-2");

let items = DEFAULT_ITEMS.map((i) => ({ ...i }));
let note1 = DEFAULT_NOTE_1;
let note2 = DEFAULT_NOTE_2;
let waterTimer = null;

function getStageLabel(stage) {
  if (stage <= 0) return "Bibit";
  if (stage === 1) return "Tumbuh";
  return "Mekar";
}

function hasAnyBloomed() {
  return items.some((i) => i.kind === "tulip" && i.stage >= 2);
}

function resetEditorInputs() {
  noteInput1.value = "";
  noteInput2.value = "";
}

// Ilustrasi tulip bergaya sticker dengan garis tepi putih seperti referensi foto
function createStickerTulipSvg(uid) {
  return `
    <svg class="tulip-svg" viewBox="0 0 100 140" aria-hidden="true">
      <defs>
        <linearGradient id="tulipCoral-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e56b60" />
          <stop offset="55%" stop-color="#cf4e46" />
          <stop offset="100%" stop-color="#9f2f2b" />
        </linearGradient>
        <linearGradient id="tulipSoft-${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#f28b7f" />
          <stop offset="100%" stop-color="#c6453e" />
        </linearGradient>
        <linearGradient id="leafGreen-${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#7c9c56" />
          <stop offset="100%" stop-color="#4f6b32" />
        </linearGradient>
      </defs>

      <!-- Garis aksen kecil saat mekar -->
      <g class="part doodle-lines" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none">
        <line x1="16" y1="22" x2="8" y2="18" />
        <line x1="18" y1="30" x2="9" y2="31" />
        <line x1="84" y1="22" x2="92" y2="18" />
        <path d="M48 8 L50 3 L52 8 L57 10 L52 12 L50 17 L48 12 L43 10 Z" fill="#ffffff" stroke="none" />
      </g>

      <!-- Tahap 0: Bibit -->
      <g class="part seed-group">
        <ellipse cx="50" cy="126" rx="16" ry="7" fill="#c77f58" stroke="#ffffff" stroke-width="3" />
        <ellipse cx="50" cy="121" rx="6" ry="8" fill="#d9534b" stroke="#ffffff" stroke-width="2.5" />
      </g>

      <!-- Daun Kiri dengan outline putih -->
      <g class="part leaf-left-group">
        <path
          d="M48 122 C24 114 14 88 18 64 C30 74 41 94 49 116 Z"
          fill="url(#leafGreen-${uid})"
          stroke="#ffffff"
          stroke-width="5.5"
          stroke-linejoin="round"
        />
        <path
          d="M48 122 C24 114 14 88 18 64 C30 74 41 94 49 116 Z"
          fill="url(#leafGreen-${uid})"
        />
      </g>

      <!-- Daun Kanan dengan outline putih -->
      <g class="part leaf-right-group">
        <path
          d="M52 122 C76 112 86 84 82 58 C70 70 59 92 51 116 Z"
          fill="url(#leafGreen-${uid})"
          stroke="#ffffff"
          stroke-width="5.5"
          stroke-linejoin="round"
        />
        <path
          d="M52 122 C76 112 86 84 82 58 C70 70 59 92 51 116 Z"
          fill="url(#leafGreen-${uid})"
        />
      </g>

      <!-- Batang Tulip dengan outline putih -->
      <g class="part stem-group">
        <path
          d="M50 124 Q48 86 50 52"
          stroke="#ffffff"
          stroke-width="11"
          stroke-linecap="round"
          fill="none"
        />
        <path
          d="M50 124 Q48 86 50 52"
          stroke="#6b8b46"
          stroke-width="6"
          stroke-linecap="round"
          fill="none"
        />
      </g>

      <!-- Kelopak Tulip bergaya foto referensi -->
      <g class="part bloom-group">
        <g class="part petal-left-part">
          <path
            d="M50 56 C24 56 18 32 28 14 C37 22 44 36 50 56 Z"
            fill="url(#tulipCoral-${uid})"
            stroke="#ffffff"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path
            d="M50 56 C24 56 18 32 28 14 C37 22 44 36 50 56 Z"
            fill="url(#tulipCoral-${uid})"
          />
        </g>

        <g class="part petal-right-part">
          <path
            d="M50 56 C76 56 82 32 72 14 C63 22 56 36 50 56 Z"
            fill="url(#tulipCoral-${uid})"
            stroke="#ffffff"
            stroke-width="5"
            stroke-linejoin="round"
          />
          <path
            d="M50 56 C76 56 82 32 72 14 C63 22 56 36 50 56 Z"
            fill="url(#tulipCoral-${uid})"
          />
        </g>

        <path
          d="M34 56 C31 32 41 13 50 8 C59 13 69 32 66 56 C59 61 41 61 34 56 Z"
          fill="url(#tulipSoft-${uid})"
          stroke="#ffffff"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M34 56 C31 32 41 13 50 8 C59 13 69 32 66 56 C59 61 41 61 34 56 Z"
          fill="url(#tulipSoft-${uid})"
        />
      </g>
    </svg>
  `;
}

function loadData() {
  const params = new URLSearchParams(window.location.search);
  const urlNote1 = params.get("note1") || params.get("note");
  const urlNote2 = params.get("note2");
  const urlItems = params.get("items");

  if (urlNote1 || urlNote2 || urlItems) {
    if (urlNote1 && urlNote1.trim()) note1 = urlNote1.trim();
    if (urlNote2 && urlNote2.trim()) note2 = urlNote2.trim();
    if (urlItems) {
      const parsed = urlItems.split(",").filter(Boolean).map((entry) => {
        const [kind, stageStr] = entry.split(":");
        if (kind === "berry" || kind === "bow") {
          return { kind, stage: 2 };
        }
        const st = Number(stageStr);
        return {
          kind: "tulip",
          stage: Number.isFinite(st) ? Math.max(0, Math.min(2, st)) : 0
        };
      });
      if (parsed.length) items = parsed;
    }
    saveData();
  } else {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.items)) {
          items = parsed.items.map((item) => ({
            kind: ["tulip", "berry", "bow"].includes(item.kind) ? item.kind : "tulip",
            stage: Math.max(0, Math.min(2, Number(item.stage) || 0))
          }));
        }
        if (typeof parsed.note1 === "string" && parsed.note1.trim()) {
          note1 = parsed.note1;
        }
        if (typeof parsed.note2 === "string" && parsed.note2.trim()) {
          note2 = parsed.note2;
        }
      }
    } catch (e) {
      console.error(e);
    }
  }

  resetEditorInputs();
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, note1, note2 }));
  } catch (e) {
    console.error(e);
  }
}

function showSaveNotice(text) {
  saveMsg.textContent = text;
  setTimeout(() => {
    if (saveMsg.textContent === text) saveMsg.textContent = "";
  }, 2400);
}

function triggerWaterSplash() {
  clearTimeout(waterTimer);
  waterEffect.classList.remove("hidden", "active");
  bucketWrap.classList.remove("watering");

  void waterEffect.offsetWidth;

  waterEffect.classList.add("active");
  bucketWrap.classList.add("watering");

  waterTimer = setTimeout(() => {
    waterEffect.classList.remove("active");
    waterEffect.classList.add("hidden");
    bucketWrap.classList.remove("watering");
  }, 1250);
}

function renderBloomMessages() {
  if (hasAnyBloomed()) {
    bloomMessage1.textContent = `"${note1}"`;
    bloomMessage2.textContent = `"${note2}"`;
    bloomMessageCard.classList.remove("hidden");
  } else {
    bloomMessageCard.classList.add("hidden");
  }
}

function renderAll() {
  bucketFlowers.innerHTML = "";
  summaryList.innerHTML = "";

  if (items.length === 0) {
    bucketFlowers.innerHTML = '<span class="muted">Bucket kosong. Tambah bibit tulip lalu klik Siram.</span>';
  } else {
    items.forEach((item, idx) => {
      if (item.kind === "tulip") {
        const label = getStageLabel(item.stage);
        const slot = document.createElement("div");
        slot.className = `tulip-slot stage-${item.stage}`;
        slot.title = `Tulip (${label}) — klik untuk hapus`;
        slot.innerHTML = createStickerTulipSvg(`${idx}_${item.stage}`);

        const tagEl = document.createElement("span");
        tagEl.className = "stage-tag";
        tagEl.textContent = label;
        slot.appendChild(tagEl);

        slot.addEventListener("click", () => {
          items.splice(idx, 1);
          saveData();
          renderAll();
        });

        bucketFlowers.appendChild(slot);
      } else {
        const chip = document.createElement("div");
        chip.className = "prop-chip";
        const isBerry = item.kind === "berry";
        chip.title = `${isBerry ? "Stroberi" : "Pita"} — klik untuk hapus`;

        const iconSpan = document.createElement("span");
        iconSpan.className = "prop-emoji";
        iconSpan.textContent = isBerry ? "🍓" : "🎀";

        const tagSpan = document.createElement("span");
        tagSpan.className = "stage-tag";
        tagSpan.textContent = isBerry ? "Stroberi" : "Pita";

        chip.appendChild(iconSpan);
        chip.appendChild(tagSpan);

        chip.addEventListener("click", () => {
          items.splice(idx, 1);
          saveData();
          renderAll();
        });

        bucketFlowers.appendChild(chip);
      }
    });

    const totals = {};
    items.forEach((item) => {
      let key = `Tulip (${getStageLabel(item.stage)})`;
      if (item.kind === "berry") key = "🍓 Stroberi";
      if (item.kind === "bow") key = "🎀 Pita";
      totals[key] = (totals[key] || 0) + 1;
    });

    Object.entries(totals).forEach(([key, count]) => {
      const li = document.createElement("li");
      li.textContent = `${key} x${count}`;
      summaryList.appendChild(li);
    });
  }

  renderBloomMessages();
}

pinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const guess = pinInput.value.trim().toLowerCase();

  if (guess === PIN_CODE) {
    pinView.classList.add("hidden");
    bucketView.classList.remove("hidden");
    loadData();
    renderAll();
  } else {
    pinInput.value = "";
    pinMsg.textContent = "PIN belum cocok, coba lagi.";
    pinInput.focus();
  }
});

addTulipBtn.addEventListener("click", () => {
  items.push({ kind: "tulip", stage: 0 });
  saveData();
  renderAll();
});

addBerryBtn.addEventListener("click", () => {
  items.push({ kind: "berry", stage: 2 });
  saveData();
  renderAll();
});

addBowBtn.addEventListener("click", () => {
  items.push({ kind: "bow", stage: 2 });
  saveData();
  renderAll();
});

waterBtn.addEventListener("click", () => {
  if (items.length === 0) {
    showSaveNotice("Tambahkan bibit tulip dulu sebelum menyiram.");
    return;
  }

  triggerWaterSplash();
  items = items.map((item) =>
    item.kind === "tulip" ? { ...item, stage: Math.min(2, item.stage + 1) } : item
  );
  saveData();
  renderAll();

  if (hasAnyBloomed()) {
    showSaveNotice("Tulip mekar dan pesannya muncul.");
  } else {
    showSaveNotice("Disiram! Batang dan daun tulip tumbuh.");
  }
});

resetBtn.addEventListener("click", () => {
  items = [];
  saveData();
  renderAll();
});

toggleEditorBtn.addEventListener("click", () => {
  const willOpen = messagePanel.classList.contains("hidden");
  if (willOpen) {
    noteInput1.value = note1;
    noteInput2.value = note2;
    messagePanel.classList.remove("hidden");
  } else {
    resetEditorInputs();
    messagePanel.classList.add("hidden");
  }
});

hideEditorBtn.addEventListener("click", () => {
  resetEditorInputs();
  messagePanel.classList.add("hidden");
});

saveBtn.addEventListener("click", () => {
  const clean1 = noteInput1.value.trim();
  const clean2 = noteInput2.value.trim();
  note1 = clean1 || note1 || DEFAULT_NOTE_1;
  note2 = clean2 || note2 || DEFAULT_NOTE_2;
  saveData();
  renderAll();
  resetEditorInputs();
  messagePanel.classList.add("hidden");
  showSaveNotice("Pesan tersimpan.");
});

copyLinkBtn.addEventListener("click", async () => {
  const clean1 = noteInput1.value.trim();
  const clean2 = noteInput2.value.trim();
  if (clean1) note1 = clean1;
  if (clean2) note2 = clean2;
  saveData();
  renderAll();

  const shareUrl = new URL(window.location.origin + window.location.pathname);
  shareUrl.searchParams.set("note1", note1);
  shareUrl.searchParams.set("note2", note2);
  if (items.length) {
    shareUrl.searchParams.set("items", items.map((i) => `${i.kind}:${i.stage}`).join(","));
  }

  try {
    await navigator.clipboard.writeText(shareUrl.toString());
    showSaveNotice("Link tersalin.");
  } catch {
    prompt("Salin link ini:", shareUrl.toString());
  }
});
