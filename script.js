// =========================================
// 1. WORKOUT PROTOCOLS DATA & RENDERER
// =========================================
const workouts = [
  {
    id: 1,
    title: "Barbell Hypertrophy A",
    category: "strength",
    duration: "50 Mins",
    level: "Intermediate",
    calories: "540 kcal",
    workSec: 45,
    restSec: 30,
    rounds: 6,
    exercises: [
      "Back Squat — 4 sets x 6–8 reps",
      "Weighted Push-Ups — 3 sets x 10–12 reps",
      "Romanian Deadlift — 3 sets x 8–10 reps",
      "Chest-Supported Row — 3 sets x 10 reps"
    ],
    guide: {
      overview:
        "Build lower-body force and upper-body pushing/pulling volume while leaving 1–2 reps in reserve on compound sets.",
      rest: "90–120s between compound sets; 60s on accessories.",
      cues: [
        "Brace your core and keep full-foot contact before initiating each squat or hinge.",
        "Control the eccentric (lowering phase) for 2–3 seconds to maximize mechanical tension."
      ],
      steps: [
        "Warm up 6–8 minutes with dynamic hip/shoulder mobility and 2 light ramp-up sets.",
        "Complete all working sets of Back Squat and Romanian Deadlift with clean bar speed.",
        "Pair Weighted Push-Ups and Chest-Supported Rows with controlled tempo.",
        "Log top set weights and RPE before moving to the next session."
      ]
    }
  },
  {
    id: 2,
    title: "Metabolic Torque Circuit",
    category: "hiit",
    duration: "24 Mins",
    level: "Advanced",
    calories: "420 kcal",
    workSec: 40,
    restSec: 20,
    rounds: 8,
    exercises: [
      "Devil Press / Burpee Thrusters",
      "Assault Bike Sprint or Mountain Climbers",
      "Kettlebell Swings",
      "Box Jumps or Tuck Jumps"
    ],
    guide: {
      overview:
        "High-output anaerobic intervals designed to spike heart rate rapidly and train repeatability under fatigue.",
      rest: "20s active/standing recovery between intervals; 2 mins mid-session if needed.",
      cues: [
        "Drive hips explosively on swings and jumps rather than pulling with the lower back.",
        "Shift immediately into controlled nasal or rhythmic breathing during rest windows."
      ],
      steps: [
        "Set the timer to 40s work / 20s rest for 8 rounds (or load directly into the HIIT Timer).",
        "Move smoothly from station to station without rushing into sloppy reps.",
        "Keep output consistent across rounds 1–8 rather than burning out in round 1."
      ]
    }
  },
  {
    id: 3,
    title: "Zone 2 Threshold Tempo",
    category: "cardio",
    duration: "40 Mins",
    level: "All Levels",
    calories: "460 kcal",
    workSec: 60,
    restSec: 15,
    rounds: 10,
    exercises: [
      "Steady Cadence Run / Row (65–75% Max HR)",
      "Cadence Pickups every 5 minutes",
      "Controlled Nasal Breathing Finish"
    ],
    guide: {
      overview:
        "Aerobic base conditioning that improves mitochondrial efficiency and recovery capacity without excessive joint stress.",
      rest: "15s posture/hydration check during structured blocks, or stay continuous at steady pace.",
      cues: [
        "Maintain a conversational pace—you can speak full sentences without gasping.",
        "Keep shoulders relaxed and avoid over-striding."
      ],
      steps: [
        "Start with 5 minutes at an easy conversational warm-up pace.",
        "Hold your target Zone 2 effort and add brief cadence pickups every 5 minutes.",
        "Cool down for 3–5 minutes until heart rate trends downward smoothly."
      ]
    }
  },
  {
    id: 4,
    title: "Thoracic & Hip Kinetic Flow",
    category: "mobility",
    duration: "25 Mins",
    level: "All Levels",
    calories: "160 kcal",
    workSec: 35,
    restSec: 15,
    rounds: 6,
    exercises: [
      "90/90 Hip Switches with Reach",
      "World's Greatest Stretch + Rotation",
      "Deep Squat Thoracic Pry",
      "Couch Stretch & Hamstring PNF"
    ],
    guide: {
      overview:
        "Restore joint range of motion, spinal rotation, and hip extension to support pain-free lifting and running.",
      rest: "15s transition between positions; breathe deeply into end-range holds.",
      cues: [
        "Never bounce forcefully into a stretch—own the range with steady breathing.",
        "Exhale slowly as you sink deeper into hip and thoracic rotations."
      ],
      steps: [
        "Move deliberately through each drill for 35 seconds per side or position.",
        "Pause for 2 breaths at end range where you feel mild restriction.",
        "Finish with 1 minute of slow diaphragmatic breathing."
      ]
    }
  },
  {
    id: 5,
    title: "Upper Push/Pull Power",
    category: "strength",
    duration: "45 Mins",
    level: "Intermediate",
    calories: "490 kcal",
    workSec: 45,
    restSec: 25,
    rounds: 6,
    exercises: [
      "Incline Press — 4 sets x 5–6 reps",
      "Strict Pull-Ups / Chin-Ups — 4 sets x 6–8 reps",
      "Overhead Press — 3 sets x 8 reps",
      "Face Pulls & Tricep Extensions"
    ],
    guide: {
      overview:
        "Balanced upper-body strength protocol pairing pressing mechanics with scapular stability and pulling strength.",
      rest: "90s on main press/pull sets; 60s on shoulder and arm isolation.",
      cues: [
        "Tuck elbows slightly (~45°) on pressing movements to protect shoulder health.",
        "Depress shoulder blades before initiating each pull-up or row."
      ],
      steps: [
        "Warm up rotators, scapular pulls, and light incline sets.",
        "Perform heavy, crisp reps on Incline Press and Strict Pull-Ups.",
        "Finish with Overhead Press, Face Pulls, and Tricep Extensions."
      ]
    }
  },
  {
    id: 6,
    title: "Tabata Conditioning Finisher",
    category: "hiit",
    duration: "16 Mins",
    level: "Advanced",
    calories: "310 kcal",
    workSec: 20,
    restSec: 10,
    rounds: 8,
    exercises: [
      "Explosive Squat Thrusts",
      "Alternating Plank Shoulder Taps",
      "High-Knee Sprint",
      "Hollow Body Hold"
    ],
    guide: {
      overview:
        "Short, high-density conditioning block ideal at the end of a session or on time-cramped days.",
      rest: "10s complete rest between bursts; 60s reset if chaining multiple movements.",
      cues: [
        "Keep hips level during plank shoulder taps—avoid swaying side to side.",
        "Maintain lower-back contact with the floor during hollow body holds."
      ],
      steps: [
        "Load the 20s work / 10s rest intervals into the HIIT Timer.",
        "Push maximum repeatable effort during each 20-second window.",
        "Step away and walk for 2 minutes after the final round to bring heart rate down."
      ]
    }
  }
];

const workoutGrid = document.getElementById("workoutGrid");
const filterBar = document.getElementById("filterBar");
let activeFilter = "all";
let selectedWorkout = null;

function renderWorkouts(filter = "all") {
  if (!workoutGrid) return;
  const filtered =
    filter === "all"
      ? workouts
      : workouts.filter((item) => item.category === filter);

  workoutGrid.innerHTML = filtered
    .map(
      (w) => `
      <article class="glass-card workout-card" data-id="${w.id}">
        <div class="card-header">
          <span class="badge">${w.category.toUpperCase()}</span>
          <span class="mono text-muted">${w.duration}</span>
        </div>
        <h3>${w.title}</h3>
        <p class="text-muted">${w.level} • ${w.calories}</p>
        <button type="button" class="btn btn-outline btn-sm open-workout" data-id="${w.id}">
          View Protocol
        </button>
      </article>
    `
    )
    .join("");
}

if (filterBar) {
  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    activeFilter = btn.dataset.filter;
    renderWorkouts(activeFilter);
  });
}

// =========================================
// 2. WORKOUT MODAL & TIMER INTEGRATION
// =========================================
const workoutModal = document.getElementById("workoutModal");
const closeModalBtn = document.getElementById("closeModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalExercises = document.getElementById("modalExercises");
const loadToTimerBtn = document.getElementById("loadToTimerBtn");

function openWorkoutModal(id) {
  const workout = workouts.find((w) => w.id === Number(id));
  if (!workout || !workoutModal) return;

  selectedWorkout = workout;
  modalCategory.textContent = workout.category.toUpperCase();
  modalTitle.textContent = workout.title;
  modalMeta.textContent = `${workout.duration} • ${workout.level} • ${workout.calories}`;

  const guide = workout.guide || {
    overview: "Follow the prescribed movements and pacing below.",
    rest: "60–90s rest between sets.",
    cues: ["Prioritize clean form and controlled breathing."],
    steps: ["Complete each movement at a controlled pace."]
  };

  modalExercises.innerHTML = `
    <div class="protocol-guide">
      <p class="guide-overview">${guide.overview}</p>
      <p class="text-muted guide-rest"><strong>Rest Protocol:</strong> ${guide.rest}</p>

      <h4>Session Movements</h4>
      <ul class="feature-list">
        ${workout.exercises.map((ex) => `<li>${ex}</li>`).join("")}
      </ul>

      <h4>Execution Steps</h4>
      <ol class="guide-steps">
        ${guide.steps.map((step) => `<li>${step}</li>`).join("")}
      </ol>

      <h4>Key Form Cues</h4>
      <ul class="feature-list">
        ${guide.cues.map((cue) => `<li>${cue}</li>`).join("")}
      </ul>
    </div>
  `;

  workoutModal.classList.add("active");
  workoutModal.setAttribute("aria-hidden", "false");
}

function closeWorkoutModal() {
  if (!workoutModal) return;
  workoutModal.classList.remove("active");
  workoutModal.setAttribute("aria-hidden", "true");
}

if (workoutGrid) {
  workoutGrid.addEventListener("click", (e) => {
    const trigger = e.target.closest(".open-workout, .workout-card");
    if (!trigger) return;
    openWorkoutModal(trigger.dataset.id);
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeWorkoutModal);
}

if (workoutModal) {
  workoutModal.addEventListener("click", (e) => {
    if (e.target === workoutModal) closeWorkoutModal();
  });
}

// =========================================
// 3. HERO STATS COUNTER & SCROLL REVEAL
// =========================================
function animateStats() {
  const counters = document.querySelectorAll(".stat-num[data-target]");
  counters.forEach((el) => {
    const target = Number(el.dataset.target);
    const duration = 900;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// =========================================
// 4. MOBILE NAV & TOAST HELPER
// =========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const toastEl = document.getElementById("toast");
let toastTimeout;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

// =========================================
// 5. BIOMETRIC & MACRO CALCULATOR
// =========================================
const macroForm = document.getElementById("macroForm");
const genderToggle = document.getElementById("genderToggle");
const goalToggle = document.getElementById("goalToggle");

function setupToggleGroup(container) {
  if (!container) return;
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-opt");
    if (!btn) return;
    container.querySelectorAll(".toggle-opt").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    calculateMacros();
  });
}

function getActiveToggleValue(container, fallback) {
  const active = container?.querySelector(".toggle-opt.active");
  return active ? active.dataset.val : fallback;
}

function calculateMacros() {
  const age = Number(document.getElementById("age")?.value) || 28;
  const weight = Number(document.getElementById("weight")?.value) || 78;
  const height = Number(document.getElementById("height")?.value) || 180;
  const activity = Number(document.getElementById("activity")?.value) || 1.55;
  const gender = getActiveToggleValue(genderToggle, "male");
  const goal = getActiveToggleValue(goalToggle, "maintain");

  // Mifflin-St Jeor BMR
  const sexOffset = gender === "male" ? 5 : -161;
  const bmr = 10 * weight + 6.25 * height - 5 * age + sexOffset;
  let calories = Math.round(bmr * activity);

  if (goal === "cut") calories = Math.round(calories * 0.82);
  if (goal === "bulk") calories = Math.round(calories * 1.12);

  const proteinG = Math.round((calories * 0.3) / 4);
  const carbsG = Math.round((calories * 0.45) / 4);
  const fatsG = Math.round((calories * 0.25) / 9);

  const heightM = height / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  let bmiLabel = "Optimal";
  if (bmi < 18.5) bmiLabel = "Underweight";
  else if (bmi >= 25 && bmi < 30) bmiLabel = "Overweight";
  else if (bmi >= 30) bmiLabel = "Elevated";

  document.getElementById("tdeeVal").textContent = calories.toLocaleString();
  document.getElementById("bmiVal").textContent = bmi;
  document.getElementById("bmiStatus").textContent = bmiLabel;
  document.getElementById("proteinGrams").textContent = `${proteinG}g`;
  document.getElementById("carbGrams").textContent = `${carbsG}g`;
  document.getElementById("fatGrams").textContent = `${fatsG}g`;
}

setupToggleGroup(genderToggle);
setupToggleGroup(goalToggle);
if (macroForm) {
  macroForm.addEventListener("input", calculateMacros);
  macroForm.addEventListener("change", calculateMacros);
}

// =========================================
// 6. HIIT INTERVAL TIMER
// =========================================
const timerPhase = document.getElementById("timerPhase");
const timerDisplay = document.getElementById("timerDisplay");
const roundDisplay = document.getElementById("roundDisplay");
const ringProgress = document.getElementById("ringProgress");
const workSecInput = document.getElementById("workSec");
const restSecInput = document.getElementById("restSec");
const totalRoundsInput = document.getElementById("totalRounds");
const startTimerBtn = document.getElementById("startTimerBtn");
const pauseTimerBtn = document.getElementById("pauseTimerBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");

const RING_CIRCUMFERENCE = 2 * Math.PI * 96;
if (ringProgress) {
  ringProgress.style.strokeDasharray = RING_CIRCUMFERENCE;
  ringProgress.style.strokeDashoffset = 0;
}

let timerInterval = null;
let isWorkPhase = true;
let currentRound = 1;
let remainingSec = Number(workSecInput?.value) || 40;
let phaseDuration = remainingSec;

function formatTime(sec) {
  const mins = Math.floor(sec / 60);
  const secs = sec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function updateTimerUI() {
  if (timerDisplay) timerDisplay.textContent = formatTime(remainingSec);
  const maxRounds = Number(totalRoundsInput?.value) || 8;
  if (roundDisplay) roundDisplay.textContent = `ROUND ${currentRound} / ${maxRounds}`;
  if (timerPhase) {
    timerPhase.textContent = timerInterval ? (isWorkPhase ? "WORK" : "REST") : "READY";
  }
  if (ringProgress && phaseDuration > 0) {
    const ratio = remainingSec / phaseDuration;
    ringProgress.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - ratio);
  }
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isWorkPhase = true;
  currentRound = 1;
  phaseDuration = Number(workSecInput?.value) || 40;
  remainingSec = phaseDuration;
  updateTimerUI();
}

function startTimer() {
  if (timerInterval) return;
  if (remainingSec <= 0) {
    phaseDuration = isWorkPhase
      ? Number(workSecInput?.value) || 40
      : Number(restSecInput?.value) || 20;
    remainingSec = phaseDuration;
  }

  timerInterval = setInterval(() => {
    remainingSec -= 1;

    if (remainingSec < 0) {
      const maxRounds = Number(totalRoundsInput?.value) || 8;
      if (isWorkPhase) {
        isWorkPhase = false;
        phaseDuration = Number(restSecInput?.value) || 20;
        remainingSec = phaseDuration;
        showToast("Rest interval started");
      } else {
        if (currentRound < maxRounds) {
          currentRound += 1;
          isWorkPhase = true;
          phaseDuration = Number(workSecInput?.value) || 40;
          remainingSec = phaseDuration;
          showToast(`Round ${currentRound} — Work!`);
        } else {
          resetTimer();
          showToast("HIIT session complete!");
          return;
        }
      }
    }

    updateTimerUI();
  }, 1000);

  updateTimerUI();
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerUI();
}

if (startTimerBtn) startTimerBtn.addEventListener("click", startTimer);
if (pauseTimerBtn) pauseTimerBtn.addEventListener("click", pauseTimer);
if (resetTimerBtn) resetTimerBtn.addEventListener("click", resetTimer);
[workSecInput, restSecInput, totalRoundsInput].forEach((input) => {
  input?.addEventListener("change", () => {
    if (!timerInterval) resetTimer();
  });
});

if (loadToTimerBtn) {
  loadToTimerBtn.addEventListener("click", () => {
    if (!selectedWorkout) return;
    if (workSecInput) workSecInput.value = selectedWorkout.workSec;
    if (restSecInput) restSecInput.value = selectedWorkout.restSec;
    if (totalRoundsInput) totalRoundsInput.value = selectedWorkout.rounds;
    resetTimer();
    closeWorkoutModal();
    document.getElementById("timer")?.scrollIntoView({ behavior: "smooth" });
    showToast(`Loaded "${selectedWorkout.title}" intervals`);
  });
}

// =========================================
// 7. DAILY HABIT CHECKLIST
// =========================================
const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");
const habitPercent = document.getElementById("habitPercent");
const habitBar = document.getElementById("habitBar");

let habits = [
  { id: 1, text: "Hit daily protein target", done: true },
  { id: 2, text: "3.0L hydration & electrolytes", done: false },
  { id: 3, text: "10-minute post-session mobility", done: false }
];

function renderHabits() {
  if (!habitList) return;
  habitList.innerHTML = habits
    .map(
      (h) => `
      <li class="habit-item ${h.done ? "completed" : ""}" data-id="${h.id}">
        <label class="habit-label">
          <input type="checkbox" class="habit-check" ${h.done ? "checked" : ""} />
          <span>${h.text}</span>
        </label>
        <button type="button" class="btn btn-ghost btn-sm delete-habit" aria-label="Remove habit">&times;</button>
      </li>
    `
    )
    .join("");

  const total = habits.length;
  const completed = habits.filter((h) => h.done).length;
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  if (habitPercent) habitPercent.textContent = `${pct}%`;
  if (habitBar) habitBar.style.width = `${pct}%`;
}

if (habitForm && habitInput) {
  habitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = habitInput.value.trim();
    if (!text) return;
    habits.push({ id: Date.now(), text, done: false });
    habitInput.value = "";
    renderHabits();
  });
}

if (habitList) {
  habitList.addEventListener("change", (e) => {
    if (!e.target.classList.contains("habit-check")) return;
    const id = Number(e.target.closest(".habit-item")?.dataset.id);
    const habit = habits.find((h) => h.id === id);
    if (habit) {
      habit.done = e.target.checked;
      renderHabits();
    }
  });

  habitList.addEventListener("click", (e) => {
    const delBtn = e.target.closest(".delete-habit");
    if (!delBtn) return;
    const id = Number(delBtn.closest(".habit-item")?.dataset.id);
    habits = habits.filter((h) => h.id !== id);
    renderHabits();
  });
}

// =========================================
// 8. BILLING TOGGLE & PLAN SELECTION
// =========================================
const billingToggle = document.getElementById("billingToggle");
const priceVals = document.querySelectorAll(".price-val");

function updatePrices() {
  const isAnnual = Boolean(billingToggle?.checked);
  priceVals.forEach((el) => {
    el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
  });
}

if (billingToggle) {
  billingToggle.addEventListener("change", updatePrices);
}

document.querySelectorAll(".select-plan").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    const cycle = billingToggle?.checked ? "Annual" : "Monthly";
    showToast(`${plan} (${cycle}) selected`);
  });
});

// =========================================
// INITIALIZE APP
// =========================================
renderWorkouts();
animateStats();
calculateMacros();
resetTimer();
renderHabits();