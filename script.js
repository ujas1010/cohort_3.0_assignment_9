document.querySelectorAll(".dock-item").forEach((item) => {
  const video = item.querySelector("video");
  item.addEventListener("mouseenter", () => {
    if (video) {
      video.play();
    }
  });
  item.addEventListener("mouseleave", () => {
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  });
});

document.querySelectorAll(".dock-item").forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.target;
    if (!target) return;
    const modal = document.getElementById(target);
    if (!modal) return;
    modal.classList.add("active");
  });
});

document.querySelectorAll(".close").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.closest(".modal").classList.remove("active");
  });
});

document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });
});

const API_KEY = "87cf32deedd9442793a70453250305";
let currentData = null;

const bgVideo = document.querySelector("#bgVideo");
const cityName = document.querySelector("#cityName");
const currentDate = document.querySelector("#currentDate");
const currentTime = document.querySelector("#currentTime");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const heatIndex = document.querySelector("#heatIndex");
const precipitation = document.querySelector("#precipitation");
const weatherIcon = document.querySelector("#weatherIcon");
const themeBtn = document.querySelector("#themeBtn");

async function getWeather(city = "Ahmedabad") {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}`,
    );
    const data = await response.json();
    currentData = data;
    updateWeather(data);
  } catch (err) {
    console.log(err);
  }
}

function updateWeather(data) {
  cityName.innerHTML = data.location.name;
  temperature.innerHTML = `${Math.round(data.current.temp_c)}°`;
  condition.innerHTML = data.current.condition.text;
  humidity.innerHTML = `${data.current.humidity}%`;
  wind.innerHTML = `${data.current.wind_kph} km/h`;
  heatIndex.innerHTML = `${data.current.feelslike_c}°`;
  precipitation.innerHTML = `${data.current.precip_mm} mm`;
  weatherIcon.src = "https:" + data.current.condition.icon;
  updateClock();
}

function updateClock() {
  if (!currentData) return;
  const date = new Date(currentData.location.localtime);
  const optionsDate = {
    weekday: "long",
    day: "numeric",
    month: "long",
  };
  currentDate.innerHTML = date.toLocaleDateString("en-US", optionsDate);
  const optionsTime = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  };
  currentTime.innerHTML = date.toLocaleTimeString("en-US", optionsTime);
  changeBackground(date.getHours());
}

setInterval(updateClock, 1000);

const searchInput = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    if (searchInput.value != "") {
      getWeather(searchInput.value);
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
      getWeather(searchInput.value);
    }
  });
}

let currentVideo = "";

function setVideo(src) {
  if (currentVideo == src) return;
  currentVideo = src;
  bgVideo.classList.add("fade");
  setTimeout(() => {
    bgVideo.src = src;
    bgVideo.load();
    bgVideo.play();
    bgVideo.classList.remove("fade");
  }, 300);
}

function changeBackground(hour) {
  if (hour >= 5 && hour < 8) {
    setVideo("assets/video/sunrise.mp4");
  } else if (hour >= 8 && hour < 12) {
    setVideo("assets/video/sunrise.mp4");
  } else if (hour >= 12 && hour < 16) {
    setVideo("assets/video/afternoon.mp4");
  } else if (hour >= 16 && hour < 19) {
    setVideo("assets/video/sunset.mp4");
  } else {
    setVideo("assets/video/night.mp4");
  }
}

let theme = localStorage.getItem("theme") || "dark";
applyTheme(theme);

themeBtn.addEventListener("click", () => {
  theme = theme == "dark" ? "light" : "dark";
  applyTheme(theme);
});

function applyTheme(mode) {
  if (mode == "light") {
    document.body.classList.add("light");
    themeBtn.innerHTML = '<i class="ri-moon-line"></i>';
  } else {
    document.body.classList.remove("light");
    themeBtn.innerHTML = '<i class="ri-sun-line"></i>';
  }
  localStorage.setItem("theme", mode);
}

getWeather("Ahmedabad");

const dockItems = document.querySelectorAll(".dock-item");
const modals = document.querySelectorAll(".modal");
const closeButtons = document.querySelectorAll(".close");

dockItems.forEach((item) => {
  const video = item.querySelector("video");
  item.addEventListener("mouseenter", () => {
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  });
  item.addEventListener("mouseleave", () => {
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  });
});

dockItems.forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.target;
    const modal = document.getElementById(target);
    if (!modal) return;
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

closeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const modal = btn.closest(".modal");
    modal.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

modals.forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modals.forEach((modal) => {
      modal.classList.remove("active");
    });
    document.body.style.overflow = "auto";
  }
});

dockItems.forEach((item) => {
  item.addEventListener("mouseenter", () => {
    dockItems.forEach((other) => {
      if (other !== item) {
        other.style.opacity = ".55";
        other.style.transform = "scale(.92)";
      }
    });
  });
  item.addEventListener("mouseleave", () => {
    dockItems.forEach((other) => {
      other.style.opacity = "1";
      other.style.transform = "scale(1)";
    });
  });
});

dockItems.forEach((item, index) => {
  item.style.animationDelay = `${index * 0.2}s`;
});

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTask");
const taskList = document.querySelector(".task-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  if (tasks.length === 0) {
    taskList.innerHTML = `
    <div class="empty-state">
        <i class="ri-checkbox-circle-line"></i>
        <h3>No Tasks Yet</h3>
        <p>Add your first task.</p>
    </div>
    `;
    return;
  }
  tasks.forEach((task, index) => {
    taskList.innerHTML += `
    <div class="task-card">
        <div class="task-left">
            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})">
            <div>
                <h3 style="${task.completed ? "text-decoration:line-through;opacity:.6;" : ""}">
                    ${task.title}
                </h3>
                <small>
                    ${task.date}
                </small>
            </div>
        </div>
        <button
            class="delete-btn"
            onclick="deleteTask(${index})">
            <i class="ri-delete-bin-line"></i>
        </button>
    </div>
    `;
  });
}

addTaskBtn.addEventListener("click", () => {
  const title = taskInput.value.trim();
  if (title === "") return;
  tasks.unshift({
    title,
    completed: false,
    date: new Date().toLocaleDateString(),
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
  showToast("Task Added");
});

taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTaskBtn.click();
  }
});

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  showToast("Task Deleted");
}

function deleteCompleted() {
  tasks = tasks.filter((task) => !task.completed);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function sortTasks() {
  tasks.sort((a, b) => {
    return a.completed - b.completed;
  });
  renderTasks();
}

function searchTask(text) {
  const cards = document.querySelectorAll(".task-card");
  cards.forEach((card) => {
    const value = card.innerText.toLowerCase();
    card.style.display = value.includes(text.toLowerCase()) ? "flex" : "none";
  });
}

function taskProgress() {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  return {
    total,
    done,
  };
}

renderTasks();

const plannerContainer = document.querySelector(".planner-list");
let planner = JSON.parse(localStorage.getItem("planner")) || [];

function renderPlanner() {
  plannerContainer.innerHTML = "";
  if (planner.length === 0) {
    plannerContainer.innerHTML = `
    <div class="empty-state">
        <i class="ri-calendar-line"></i>
        <h3>No Planner Added</h3>
        <p>Plan your day.</p>
    </div>`;
    return;
  }
  planner.sort((a, b) => a.time.localeCompare(b.time));
  planner.forEach((plan, index) => {
    plannerContainer.innerHTML += `
    <div class="plan-card">
        <div>
            <h3>${plan.title}</h3>
            <p>${plan.time}</p>
        </div>
        <button
        class="delete-btn"
        onclick="deletePlan(${index})">
        <i class="ri-delete-bin-line"></i>
        </button>
    </div>
    `;
  });
}

function addPlan(title, time) {
  planner.push({
    title,
    time,
  });
  localStorage.setItem("planner", JSON.stringify(planner));
  renderPlanner();
  showToast("Planner Added");
}

function deletePlan(index) {
  planner.splice(index, 1);
  localStorage.setItem("planner", JSON.stringify(planner));
  renderPlanner();
}

renderPlanner();

const goalList = document.querySelector(".goal-list");
const goalInput = document.querySelector("#goalInput");
const addGoalBtn = document.querySelector("#addGoal");
let goals = JSON.parse(localStorage.getItem("goals")) || [];

function renderGoals() {
  goalList.innerHTML = "";
  if (goals.length === 0) {
    goalList.innerHTML = `
    <div class="empty-state">
    <i class="ri-flag-line"></i>
    <h3>No Goals</h3>
    <p>Add your first goal.</p>
    </div>
    `;
    return;
  }
  goals.forEach((goal, index) => {
    goalList.innerHTML += `
    <div class="goal-card">
        <div class="task-left">
            <input
            type="checkbox"
            ${goal.done ? "checked" : ""}
            onchange="toggleGoal(${index})">
            <h3 style="${goal.done ? "text-decoration:line-through;opacity:.6;" : ""}">
            ${goal.title}
            </h3>
        </div>
        <button
        class="delete-btn"
        onclick="deleteGoal(${index})">
        <i class="ri-delete-bin-line"></i>
        </button>
    </div>
    `;
  });
}

addGoalBtn.addEventListener("click", () => {
  const value = goalInput.value.trim();
  if (value === "") return;
  goals.unshift({
    title: value,
    done: false,
  });
  goalInput.value = "";
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
  showToast("Goal Added");
});

goalInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addGoalBtn.click();
  }
});

function toggleGoal(index) {
  goals[index].done = !goals[index].done;
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
}

function deleteGoal(index) {
  goals.splice(index, 1);
  localStorage.setItem("goals", JSON.stringify(goals));
  renderGoals();
}

renderGoals();

const planTitle = document.querySelector("#planTitle");
const planTime = document.querySelector("#planTime");
const addPlanBtn = document.querySelector("#addPlan");

addPlanBtn.addEventListener("click", () => {
  if (planTitle.value === "" || planTime.value === "") return;
  addPlan(planTitle.value, planTime.value);
  planTitle.value = "";
  planTime.value = "";
});

const quoteText = document.querySelector("#quoteText");
const quoteAuthor = document.querySelector("#quoteAuthor");
const newQuoteBtn = document.querySelector("#newQuote");
const copyQuoteBtn = document.querySelector("#copyQuote");

const quotes = [
  {
    text: "Success is the sum of small efforts repeated day after day.",
    author: "Robert Collier",
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
  },
  {
    text: "Stay hungry. Stay foolish.",
    author: "Steve Jobs",
  },
  {
    text: "Discipline beats motivation.",
    author: "Unknown",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    text: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    text: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
  {
    text: "Small progress is still progress.",
    author: "Unknown",
  },
  {
    text: "Work hard in silence, let success make the noise.",
    author: "Frank Ocean",
  },
  {
    text: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
  },
  {
    text: "Push yourself because no one else is going to do it for you.",
    author: "Unknown",
  },
  {
    text: "Success doesn't come from what you do occasionally, it comes from what you do consistently.",
    author: "Marie Forleo",
  },
  {
    text: "Focus on being productive instead of busy.",
    author: "Tim Ferriss",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "Great things never come from comfort zones.",
    author: "Unknown",
  },
];

let currentQuote = null;

function loadQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  currentQuote = quotes[random];
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;
  setTimeout(() => {
    quoteText.innerHTML = `"${currentQuote.text}"`;
    quoteAuthor.innerHTML = "— " + currentQuote.author;
    quoteText.style.opacity = 1;
    quoteAuthor.style.opacity = 1;
  }, 250);
}

newQuoteBtn.addEventListener("click", () => {
  loadQuote();
  showToast("New Quote Loaded");
});

copyQuoteBtn.addEventListener("click", async () => {
  if (!currentQuote) return;
  const text = `${currentQuote.text}\n\n- ${currentQuote.author}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Quote Copied");
  } catch {
    alert("Copy Failed");
  }
});

// ---------- Favorites List ----------

const favListContainer = document.querySelector(".favorite-quotes-list");
let favoriteQuotes = JSON.parse(localStorage.getItem("favoriteQuotes")) || [];

function renderFavoriteQuotes() {
  favListContainer.innerHTML = "";
  if (favoriteQuotes.length === 0) {
    favListContainer.innerHTML = `
      <div class="empty-state" style="padding: 20px 0;">
        <p style="font-size: 14px; color: #bbb;">No favorite quotes saved yet.</p>
      </div>
    `;
    return;
  }
  favoriteQuotes.forEach((quote, index) => {
    favListContainer.innerHTML += `
      <div class="fav-quote-card" onclick="loadSelectedQuote(${index})">
        <div class="fav-quote-left">
          <p class="fav-quote-text">"${quote.text}"</p>
          <span class="fav-quote-author">— ${quote.author}</span>
        </div>
        <button class="delete-btn" onclick="deleteFavoriteQuote(event, ${index})" style="width: 32px; height: 32px; font-size: 14px; border-radius: 50%;">
          <i class="ri-delete-bin-line"></i>
        </button>
      </div>
    `;
  });
}

function saveFavoriteQuote() {
  if (!currentQuote) return;
  const exists = favoriteQuotes.some((q) => q.text === currentQuote.text);
  if (exists) {
    showToast("Already in Favorites");
    return;
  }
  favoriteQuotes.unshift(currentQuote);
  localStorage.setItem("favoriteQuotes", JSON.stringify(favoriteQuotes));
  renderFavoriteQuotes();
  showToast("Saved to Favorites");
}

function loadSelectedQuote(index) {
  currentQuote = favoriteQuotes[index];
  quoteText.style.opacity = 0;
  quoteAuthor.style.opacity = 0;
  setTimeout(() => {
    quoteText.innerHTML = `"${currentQuote.text}"`;
    quoteAuthor.innerHTML = "— " + currentQuote.author;
    quoteText.style.opacity = 1;
    quoteAuthor.style.opacity = 1;
  }, 250);
}

function deleteFavoriteQuote(event, index) {
  event.stopPropagation();
  favoriteQuotes.splice(index, 1);
  localStorage.setItem("favoriteQuotes", JSON.stringify(favoriteQuotes));
  renderFavoriteQuotes();
  showToast("Removed from Favorites");
}

window.addEventListener("keydown", (e) => {
  if (e.key === "q") {
    loadQuote();
  }
});

loadQuote();

const favoriteBtn = document.querySelector("#favoriteQuote");
favoriteBtn.addEventListener("click", () => {
  saveFavoriteQuote();
});

const timer = document.querySelector("#timer");
const startBtn = document.querySelector("#startTimer");
const pauseBtn = document.querySelector("#pauseTimer");
const resetBtn = document.querySelector("#resetTimer");
const progressRing = document.querySelector(".progress-ring");
const toast = document.querySelector("#toast");

let totalTime = 25 * 60;
let timeLeft = totalTime;
let interval = null;

function updateTimer() {
  let min = Math.floor(timeLeft / 60);
  let sec = timeLeft % 60;
  timer.innerHTML = `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  updateRing();
}

function updateRing() {
  const circumference = 880;
  const offset = circumference - (timeLeft / totalTime) * circumference;
  progressRing.style.strokeDashoffset = offset;
}

startBtn.addEventListener("click", () => {
  if (interval) return;
  interval = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(interval);
      interval = null;
      showToast("Session Completed 🎉");
      return;
    }
    timeLeft--;
    updateTimer();
  }, 1000);
});

pauseBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  totalTime = 25 * 60;
  timeLeft = totalTime;
  updateTimer();
});

updateTimer();

function showToast(message) {
  toast.innerHTML = `
  <i class="ri-checkbox-circle-fill"></i>
  <span>${message}</span>
  `;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

window.addEventListener("keydown", (e) => {
  if (e.key === " ") {
    e.preventDefault();
    startBtn.click();
  }
  if (e.key === "r") {
    resetBtn.click();
  }
});

// INITIALIZE

updateTimer();
renderTasks();
renderGoals();
renderPlanner();
renderFavoriteQuotes();
loadQuote();
showToast("Welcome Back 👋");
