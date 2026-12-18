const header = document.querySelector("#header");
const searchOverlay = document.querySelector(".search-overlay");
const searchButton = document.querySelector(".search-button");
const closeSearch = document.querySelector(".close-search");
const bagCount = document.querySelector(".bag-button span");
const toast = document.querySelector(".cart-toast");
let cartCount = 0;

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

searchButton.addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => document.querySelector("#search-input").focus(), 350);
});

closeSearch.addEventListener("click", () => {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    bagCount.textContent = cartCount;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSearch.click();
});

const personalityButton = document.querySelector(".personality-button");
const quizOverlay = document.querySelector(".quiz-overlay");
const quizClose = document.querySelector(".quiz-close");
const quizMain = document.querySelector("#quiz-main");
const progressLabel = document.querySelector(".quiz-progress-label");
const progressFill = document.querySelector(".progress-fill");

const questions = [
  { question: "İdeal bir akşamınızı nasıl tarif edersiniz?", options: [["Sanatsal bir sergi", "çiçeksi"], ["Şehrin kalbinde özel bir yemek", "amber"], ["Ormanın ortasında bir tatil evinde", "odunsu"], ["Rüzgarlı kıyıda yalnız başına", "temiz"]] },
  { question: "Bir oda size ne hissettirmeli?", options: [["Zarif ve davetkar", "çiçeksi"], ["Sıcak ve güven veren", "amber"], ["Sakin ve topraklı", "odunsu"], ["Ferah ve berrak", "temiz"]] },
  { question: "Biri sizi ilk görüşte nasıl anlasın?", options: [["Önsezileri güçlü, gizemli", "amber"], ["Canlı, modern ve karizmatik", "çiçeksi"], ["Sessiz, dengeli ve olgun", "odunsu"], ["Açık, enerjik ve doğal", "temiz"]] },
  { question: "Hangi kıyafetler size daha yakın?", options: [["İpekli, zarif parçalar", "çiçeksi"], ["Koyu renkler ve keskin çizgiler", "amber"], ["Keten, kaşmir ve nötr tonlar", "odunsu"], ["Minimal ve beyaz hakimiyetinde", "temiz"]] },
  { question: "Bir tatilde sizi ne cezbediyor?", options: [["Büyük şehrin sokakları", "amber"], ["Bahçeli bir kır evinde", "çiçeksi"], ["Yaban arazileri ve dağlar", "odunsu"], ["Deniz kenarında yalnızlık", "temiz"]] },
  { question: "Hangi atmosfer sizi daha iyi anlatıyor?", options: [["Mücevher kutusu gibi ışıltılı", "çiçeksi"], ["Geceye açılan bir asitli bar", "amber"], ["Eski bir kütüphanenin sıcaklığı", "odunsu"], ["Sabahın ilk temiz ışığı", "temiz"]] },
  { question: "Seçimini yaparken en çok neye güvenir?", options: [["Sezgiye", "çiçeksi"], ["İlham veren detaylara", "amber"], ["Kalıcı ve güvenilir olana", "odunsu"], ["Basit ve yalına", "temiz"]] },
  { question: "Size ait olmayan bir özelliği seçin?", options: [["İçine kapanık", "odunsu"], ["Tutkulu", "amber"], ["İdealist", "çiçeksi"], ["Serinkanlı", "temiz"]] }
];

const results = {
  "çiçeksi": {
    name: "Sofia",
    family: "Çiçeksi / Şeftali / Beyaz Çiçekler",
    text: "Zarafeti, sezgiyi ve kolayca fark edilen bir kadınlığı taşıyorsun. Kokun nazik ama unutulmaz bir iz bırakmalı.",
    product: "Nuit Blanche",
    detail: "Eau de Parfum · ₺3.950"
  },
  "amber": {
    name: "Aurelia",
    family: "Amber / Vanilya / Baharat",
    text: "Gizemli, cesur ve karizmanın doğal kaynağısın. Derin amber notalarla bulunduğun her yere kendini bırakıyorsun.",
    product: "Ambre Absolu",
    detail: "Extrait de Parfum · ₺5.600"
  },
  "odunsu": {
    name: "Santal",
    family: "Odunsu / Deri / Vetiver",
    text: "İçten, dengeli ve zamansızsın. Sade görünüşünün altında güçlü, olgun ve topraklı bir karakter saklıyorsun.",
    product: "Santal Royal",
    detail: "Extrait de Parfum · ₺4.850"
  },
  "temiz": {
    name: "Alba",
    family: "Temiz / Narenciye / Saf Musk",
    text: "Açık, öz ve yenilikçi bir enerjin var. Kokunda ferahlık, berraklık ve çağdaş bir minimalizm arıyorsun.",
    product: "Blanc Matinal",
    detail: "Eau de Parfum · ₺3.650"
  }
};

let currentQuestion = 0;
const scores = { "çiçeksi": 0, "amber": 0, "odunsu": 0, "temiz": 0 };

function openQuiz() {
  currentQuestion = 0;
  Object.keys(scores).forEach((key) => scores[key] = 0);
  quizOverlay.classList.add("open");
  quizOverlay.setAttribute("aria-hidden", "false");
  renderQuestion();
}

function closeQuiz() {
  quizOverlay.classList.remove("open");
  quizOverlay.setAttribute("aria-hidden", "true");
}

function renderQuestion() {
  const item = questions[currentQuestion];
  progressLabel.textContent = `Soru ${currentQuestion + 1} / ${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  quizMain.innerHTML = `
    <span class="quiz-step">${String(currentQuestion + 1).padStart(2, "0")} — Koku DNA'nız</span>
    <h3>${item.question}</h3>
    <div class="quiz-options">
      ${item.options.map(([label, family]) =>
        `<button class="quiz-option" type="button" data-family="${family}">${label}</button>`
      ).join("")}
    </div>`;
  document.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      scores[button.dataset.family] += 1;
      currentQuestion += 1;
      currentQuestion < questions.length ? renderQuestion() : renderResult();
    });
  });
}

function renderResult() {
  const family = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  const result = results[family];
  progressLabel.textContent = "Analiz tamamlandı";
  progressFill.style.width = "100%";
  quizMain.innerHTML = `
    <div class="quiz-result">
      <span class="result-label">Sizinle örtüşen karakter</span>
      <h3>${result.name}</h3>
      <p>${result.text}</p>
      <div class="result-product">
        <div aria-hidden="true"></div>
        <div><strong>${result.product}</strong><small>${result.detail}<br>${result.family}</small></div>
      </div>
      <div class="quiz-result-actions">
        <button type="button" id="add-recommended">Sepete ekle</button>
        <button type="button" id="restart-quiz">Tekrar yap</button>
      </div>
    </div>`;
  document.querySelector("#restart-quiz").addEventListener("click", openQuiz);
  document.querySelector("#add-recommended").addEventListener("click", () => {
    cartCount += 1;
    bagCount.textContent = cartCount;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
  });
}

personalityButton.addEventListener("click", openQuiz);
quizClose.addEventListener("click", closeQuiz);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && quizOverlay.classList.contains("open")) closeQuiz();
  if (event.key === "Escape" && alarmOverlay.classList.contains("open")) closeAlarm();
});

const alarmOverlay = document.querySelector(".alarm-overlay");
const alarmClose = document.querySelector(".alarm-close");
const alarmForm = document.querySelector("#alarm-form");
const alarmProduct = document.querySelector("#alarm-product");
const alarmCurrentPrice = document.querySelector("#alarm-current-price");
const alarmTarget = document.querySelector("#alarm-target");
const alarmEmail = document.querySelector("#alarm-email");
let activeAlarmButton = null;

function openAlarm(button) {
  activeAlarmButton = button;
  const price = Number(button.dataset.price);
  alarmProduct.textContent = button.dataset.name;
  alarmCurrentPrice.textContent = `₺${price.toLocaleString("tr-TR")}`;
  alarmTarget.value = Math.round(price * 0.9);
  alarmTarget.max = price;
  alarmOverlay.classList.add("open");
  alarmOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => alarmEmail.focus(), 350);
}

function closeAlarm() {
  alarmOverlay.classList.remove("open");
  alarmOverlay.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".price-alarm").forEach((button) => {
  button.addEventListener("click", () => openAlarm(button));
});

alarmClose.addEventListener("click", closeAlarm);
alarmOverlay.addEventListener("click", (event) => {
  if (event.target === alarmOverlay) closeAlarm();
});

alarmForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!activeAlarmButton) return;

  const browserNotifications = document.querySelector("#alarm-browser").checked;
  if (browserNotifications && "Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }

  const alarm = {
    product: activeAlarmButton.dataset.name,
    currentPrice: Number(activeAlarmButton.dataset.price),
    targetPrice: Number(alarmTarget.value),
    email: alarmEmail.value,
    browserNotifications,
    createdAt: new Date().toISOString()
  };

  const alarms = JSON.parse(localStorage.getItem("noir-eternel-price-alarms") || "[]");
  alarms.push(alarm);
  localStorage.setItem("noir-eternel-price-alarms", JSON.stringify(alarms));

  activeAlarmButton.classList.add("active");
  activeAlarmButton.lastChild.textContent = " Alarm kuruldu";
  closeAlarm();

  toast.textContent = "Fiyat alarmınız oluşturuldu";
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "Sepete eklendi";
  }, 2200);
});

const welcomeScreen = document.querySelector(".welcome-screen");
const welcomeClose = document.querySelector(".welcome-close");
const progressBar = document.querySelector(".page-progress span");
const scentCursor = document.querySelector(".scent-cursor");
const moodData = {
  romantic: { symbol: "♡", name: "Nuit Blanche", note: "Beyaz çiçekler · Yumuşak muskus" },
  bold: { symbol: "◆", name: "Ambre Absolu", note: "Amber · Vanilya · Baharat" },
  calm: { symbol: "○", name: "Santal Royal", note: "Santal · Vetiver · Temiz deri" }
};

function applyMood(mood) {
  document.body.classList.remove("mood-romantic", "mood-bold", "mood-calm");
  document.body.classList.add(`mood-${mood}`);
  document.querySelectorAll("[data-mood]").forEach((button) => {
    if (button.classList.contains("orbit-mood")) {
      button.classList.toggle("active", button.dataset.mood === mood);
    }
  });
  const data = moodData[mood];
  document.querySelector("#orbit-symbol").textContent = data.symbol;
  document.querySelector("#daily-name").textContent = data.name;
  document.querySelector("#daily-note").textContent = data.note;
  localStorage.setItem("noir-eternel-mood", mood);
}

if (!sessionStorage.getItem("noir-eternel-welcome")) {
  setTimeout(() => {
    welcomeScreen.classList.add("open");
    welcomeScreen.setAttribute("aria-hidden", "false");
  }, 900);
}

welcomeClose.addEventListener("click", () => {
  welcomeScreen.classList.remove("open");
  welcomeScreen.setAttribute("aria-hidden", "true");
  sessionStorage.setItem("noir-eternel-welcome", "seen");
});

document.querySelectorAll(".mood-options button, .orbit-mood").forEach((button) => {
  button.addEventListener("click", () => {
    applyMood(button.dataset.mood);
    if (welcomeScreen.classList.contains("open")) {
      welcomeScreen.classList.remove("open");
      welcomeScreen.setAttribute("aria-hidden", "true");
      sessionStorage.setItem("noir-eternel-welcome", "seen");
    }
  });
});

const savedMood = localStorage.getItem("noir-eternel-mood");
if (savedMood && moodData[savedMood]) applyMood(savedMood);

window.addEventListener("scroll", () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}, { passive: true });

window.addEventListener("mousemove", (event) => {
  scentCursor.style.left = `${event.clientX}px`;
  scentCursor.style.top = `${event.clientY}px`;
  scentCursor.classList.add("visible");
});

document.querySelectorAll("button, a, .product-card").forEach((element) => {
  element.addEventListener("mouseenter", () => {
    scentCursor.style.width = "42px";
    scentCursor.style.height = "42px";
    scentCursor.style.margin = "-21px 0 0 -21px";
  });
  element.addEventListener("mouseleave", () => {
    scentCursor.style.width = "26px";
    scentCursor.style.height = "26px";
    scentCursor.style.margin = "-13px 0 0 -13px";
  });
});

const memoryOverlay = document.querySelector(".memory-overlay");
const customOverlay = document.querySelector(".custom-overlay");
const memoryOptions = document.querySelectorAll(".memory-options button");
const memoryResult = document.querySelector(".memory-result");

const memoryData = {
  garden: {
    name: "Yaz Bahçesi",
    description: "Güneşin sıcaklığında yeşil yapraklara sinen narin bir bahçe anısı.",
    notes: ["Limon yaprağı", "Gül", "Yeşil sap"]
  },
  library: {
    name: "Eski Kütüphane",
    description: "Yaşlı kağıdın, deri ciltlerin ve sessiz odaların derin, olgun izleri.",
    notes: ["Kağıt", "Deri", "Vetiver"]
  },
  coast: {
    name: "Sahil Yolculuğu",
    description: "Tuzlu havanın, akşam rüzgârının ve berrak denizin özgür hatırası.",
    notes: ["Tuz", "Adaçayı", "Beyaz muskus"]
  },
  first: {
    name: "İlk Buluşma",
    description: "Kalbi hızlandıran, sıcak ve içinde umut saklayan ilk karşılaşma anısı.",
    notes: ["Amber", "Şeftali", "Vanilya"]
  }
};

function openOverlay(overlay) {
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
}

function closeOverlay(overlay) {
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
}

document.querySelector("#open-identity").addEventListener("click", openQuiz);
document.querySelector("#open-memory").addEventListener("click", () => openOverlay(memoryOverlay));
document.querySelector("#open-custom").addEventListener("click", () => openOverlay(customOverlay));
document.querySelector(".memory-close").addEventListener("click", () => closeOverlay(memoryOverlay));
document.querySelector(".custom-close").addEventListener("click", () => closeOverlay(customOverlay));

memoryOptions.forEach((button) => {
  button.addEventListener("click", () => {
    memoryOptions.forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
    const memory = memoryData[button.dataset.memory];
    document.querySelector("#memory-name").textContent = memory.name;
    document.querySelector("#memory-description").textContent = memory.description;
    document.querySelector("#memory-notes").innerHTML = memory.notes.map((note) =>
      `<span>${note}</span>`
    ).join("");
    memoryResult.hidden = false;
  });
});

document.querySelector("#memory-save").addEventListener("click", () => {
  const name = document.querySelector("#memory-name").textContent;
  localStorage.setItem("noir-eternel-memory", name);
  toast.textContent = "Anınızın kokusu hatırlandı";
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "Sepete eklendi";
  }, 2200);
});

const selectedNotes = { top: null, heart: null, base: null };
let selectedBottleShape = "classic";

document.querySelectorAll(".shape-option").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".shape-option").forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
    selectedBottleShape = button.dataset.shape;

    const bottle = document.querySelector(".perfume-bottle");
    bottle.classList.remove("shape-classic", "shape-faceted", "shape-sculptural");
    bottle.classList.add(`shape-${selectedBottleShape}`);
  });
});

document.querySelectorAll(".note-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const layer = button.parentElement.dataset.layer;
    button.parentElement.querySelectorAll("button").forEach((option) => option.classList.remove("selected"));
    button.classList.add("selected");
    selectedNotes[layer] = button.dataset.note;

    const selections = [selectedNotes.top, selectedNotes.heart, selectedNotes.base].filter(Boolean);
    document.querySelector("#formula-name").textContent =
      selections.length === 3 ? `${selectedNotes.top} · ${selectedNotes.heart} · ${selectedNotes.base}` : selections.join(" · ");

    if (selectedNotes.base) {
      document.querySelector(".bottle-glass").style.background =
        `linear-gradient(160deg, rgba(244,222,222,.18), ${button.dataset.color}cc)`;
    }
  });
});

document.querySelector("#save-formula").addEventListener("click", () => {
  if (!selectedNotes.top || !selectedNotes.heart || !selectedNotes.base) {
    toast.textContent = "Üç notayı da seçin";
  } else {
    const formula = `${selectedNotes.top} · ${selectedNotes.heart} · ${selectedNotes.base}`;
    localStorage.setItem("noir-eternel-custom-formula", JSON.stringify({
      formula,
      shape: selectedBottleShape
    }));
    document.querySelector("#bottle-name").textContent = "SİZE ÖZEL";
    toast.textContent = "Özel formülünüz kaydedildi";
  }
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
    toast.textContent = "Sepete eklendi";
  }, 2200);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (memoryOverlay.classList.contains("open")) closeOverlay(memoryOverlay);
  if (customOverlay.classList.contains("open")) closeOverlay(customOverlay);
});

const menuOverlay = document.querySelector(".menu-overlay");
const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");
const menuBagCount = document.querySelector(".menu-bag span");

function openMenu() {
  menuOverlay.classList.add("open");
  menuOverlay.setAttribute("aria-hidden", "false");
  menuButton.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  menuClose.focus();
}

function closeMenu() {
  menuOverlay.classList.remove("open");
  menuOverlay.setAttribute("aria-hidden", "true");
  menuButton.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  menuButton.focus();
}

menuButton.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
menuOverlay.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelector("#menu-personality").addEventListener("click", () => {
  closeMenu();
  openQuiz();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuOverlay.classList.contains("open")) closeMenu();
});

function syncMenuBag() {
  menuBagCount.textContent = bagCount.textContent;
}

new MutationObserver(syncMenuBag).observe(bagCount, {
  childList: true,
  characterData: true,
  subtree: true
});

document.querySelectorAll(".quick-add").forEach((button) => {
  button.addEventListener("click", syncMenuBag);
});
