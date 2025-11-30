const questions = {
  easy: [
    { q: "What is Steve's default shirt color?", a: "Blue", options: ["Red", "Blue", "Green", "Black"] },
    { q: "Which mob explodes?", a: "Creeper", options: ["Zombie", "Skeleton", "Creeper", "Enderman"] },
    { q: "Which item is used to tame wolves?", a: "Bone", options: ["Apple", "Bone", "Fish", "Stick"] },
    { q: "Which tool breaks stone fastest?", a: "Pickaxe", options: ["Sword", "Pickaxe", "Axe", "Shovel"] },
    { q: "What dimension has Endermen?", a: "The End", options: ["Overworld", "The End", "Nether", "Sky"] },
    { q: "Which mob shoots arrows?", a: "Skeleton", options: ["Creeper", "Zombie", "Skeleton", "Blaze"] },
    { q: "What is crafted with 3 wheat?", a: "Bread", options: ["Cake", "Cookie", "Bread", "Pie"] },
    { q: "What do cows drop?", a: "Leather", options: ["Wool", "Feathers", "Leather", "String"] },
    { q: "What can you ride?", a: "Horse", options: ["Pig", "Horse", "Wolf", "Zombie"] },
    { q: "Which biome is snowy?", a: "Taiga", options: ["Desert", "Jungle", "Taiga", "Savanna"] }
  ],
  medium: [
    { q: "Which ore is green?", a: "Emerald", options: ["Diamond", "Emerald", "Redstone", "Gold"] },
    { q: "Who is the End boss?", a: "Ender Dragon", options: ["Wither", "Ghast", "Ender Dragon", "Warden"] },
    { q: "Which block needs silk touch?", a: "Glass", options: ["Sand", "Stone", "Glass", "Dirt"] },
    { q: "Which item allows flying?", a: "Elytra", options: ["Wings", "Feather", "Elytra", "Cape"] },
    { q: "What does obsidian need to mine?", a: "Diamond Pickaxe", options: ["Iron Pickaxe", "Wood Pickaxe", "Diamond Pickaxe", "Gold Pickaxe"] },
    { q: "What’s the rarest biome?", a: "Mushroom Island", options: ["Desert", "Jungle", "Mushroom Island", "Taiga"] },
    { q: "Which mob trades?", a: "Villager", options: ["Zombie", "Enderman", "Villager", "Witch"] },
    { q: "What is redstone used for?", a: "Power", options: ["Light", "Decor", "Power", "Fuel"] },
    { q: "What item glows in the dark?", a: "Glowstone", options: ["Torch", "Lava", "Glowstone", "Lantern"] },
    { q: "How many blocks make a Nether portal?", a: "10", options: ["14", "10", "12", "18"] }
  ],
  hard: [
    { q: "What does a beacon require at base?", a: "Pyramid", options: ["Tower", "Pyramid", "Stairs", "Columns"] },
    { q: "What is needed to cure a zombie villager?", a: "Golden Apple & Weakness", options: ["Potion", "Milk", "Golden Apple & Weakness", "Bread"] },
    { q: "How many eyes to activate End portal?", a: "12", options: ["9", "10", "11", "12"] },
    { q: "Which mob drops membranes?", a: "Phantom", options: ["Bat", "Phantom", "Witch", "Endermite"] },
    { q: "Which enchantment gives underwater mining speed?", a: "Aqua Affinity", options: ["Respiration", "Depth Strider", "Aqua Affinity", "Efficiency"] },
    { q: "How many blocks can pistons push?", a: "12", options: ["10", "12", "15", "16"] },
    { q: "What update added bees?", a: "1.15", options: ["1.14", "1.15", "1.16", "1.17"] },
    { q: "What is the Warden's weakness?", a: "Vibrations", options: ["Fire", "Lava", "Vibrations", "Arrows"] },
    { q: "What food gives most saturation?", a: "Golden Carrot", options: ["Steak", "Cake", "Golden Carrot", "Potato"] },
    { q: "Which potion removes effects?", a: "Milk", options: ["Antidote", "Water", "Milk", "None"] }
  ]
};

let currentQuestionIndex = 0;
let score = 0;
let currentDifficulty = 'easy';
let currentSet = [];

function login() {
  const name = document.getElementById("username").value;
  if (name.trim() === "") {
    alert("Please enter your name.");
    return;
  }
  localStorage.setItem("player", name);
  document.getElementById("player-name").textContent = name;
  showScreen("menu-screen");
}

function startGame(difficulty) {
  currentDifficulty = difficulty;
  currentSet = questions[difficulty];
  currentQuestionIndex = 0;
  score = 0;
  document.getElementById("difficulty-title").textContent = difficulty.toUpperCase() + " MODE";
  showScreen("quiz-screen");
  showQuestion();
}

function showScreen(screenId) {
  document.querySelectorAll("body > div").forEach(div => div.classList.add("hidden"));
  document.getElementById(screenId).classList.remove("hidden");
}

function showQuestion() {
  const qData = currentSet[currentQuestionIndex];
  document.getElementById("question").textContent = qData.q;
  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";
  qData.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt);
    answersDiv.appendChild(btn);
  });
  document.getElementById("progress").textContent = `Question ${currentQuestionIndex + 1} of ${currentSet.length}`;
}

function checkAnswer(selected) {
  if (selected === currentSet[currentQuestionIndex].a) score++;
  currentQuestionIndex++;
  if (currentQuestionIndex >= currentSet.length) {
    endGame();
  } else {
    showQuestion();
  }
}

function endGame() {
  document.getElementById("score-display").textContent = `You scored ${score} out of ${currentSet.length}`;
  saveToLeaderboard();
  showScreen("result-screen");
}

function goToMenu() {
  document.getElementById("player-name").textContent = localStorage.getItem("player");
  showScreen("menu-screen");
}

function saveToLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  const player = localStorage.getItem("player");
  leaderboard.push({
    name: player,
    score: score,
    difficulty: currentDifficulty
  });
  leaderboard.sort((a, b) => b.score - a.score);
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard.slice(0, 10))); // Top 10
}

function showLeaderboard() {
  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  const tbody = document.querySelector("#leaderboard tbody");
  tbody.innerHTML = "";
  leaderboard.forEach(entry => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.name}</td>
      <td>${entry.score}</td>
      <td>${entry.difficulty}</td>
    `;
    tbody.appendChild(row);
  });
  showScreen("leaderboard-screen");
}