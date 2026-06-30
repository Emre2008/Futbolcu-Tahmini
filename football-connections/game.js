let clubA = "";
let clubB = "";
let currentPlayer = null;
let usedPlayers = [];
let score = 0;

// tekrar önleme
function getRandomPlayer() {

  if (usedPlayers.length === players.length) {
    usedPlayers = [];
  }

  let p;

  do {
    p = players[Math.floor(Math.random() * players.length)];
  } while (usedPlayers.includes(p.name));

  usedPlayers.push(p.name);
  return p;
}

function newGame() {

  currentPlayer = getRandomPlayer();

  // en az 2 kulüp şart
  if (currentPlayer.clubs.length < 2) {
    return newGame();
  }

  const shuffled = [...currentPlayer.clubs]
    .sort(() => Math.random() - 0.5);

  clubA = shuffled[0];
  clubB = shuffled[1];

  document.getElementById("clubA").innerText = clubA;
  document.getElementById("clubB").innerText = clubB;

  document.getElementById("result").innerText = "";
  document.getElementById("reveal").style.display = "none";
  document.getElementById("guess").value = "";
}

function check() {

  const guess = document.getElementById("guess").value.trim();

  if (!currentPlayer) return;

  if (guess.toLowerCase() === currentPlayer.name.toLowerCase()) {
    score += 10;
    document.getElementById("result").innerText = "✔ DOĞRU!";
  } else {
    document.getElementById("result").innerText = "❌ Yanlış!";
    showReveal();
  }

  document.getElementById("score").innerText = score;
}

function showReveal() {

  const list = document.getElementById("list");
  list.innerHTML = "";

  list.innerHTML = `<li>${currentPlayer.name}</li>`;

  document.getElementById("reveal").style.display = "block";
}

// başlangıç
newGame();