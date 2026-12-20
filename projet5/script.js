const choiceButtons = document.querySelectorAll(".choice");
const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");
const roundChoices = document.getElementById("round-choices");
const roundResult = document.getElementById("round-result");
const roundMessage = document.getElementById("round-message");
const historyList = document.getElementById("history-list");
const resetButton = document.getElementById("reset-button");

const choices = ["rock", "paper", "scissors"];
const labels = { rock: "Pierre ✊", paper: "Feuille ✋", scissors: "Ciseaux ✌️" };
let playerScore = 0;
let computerScore = 0;
let history = [];
let gameFinished = false;

function play(playerChoice) {
  if (gameFinished) return;
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  let outcome;

  if (playerChoice === computerChoice) {
    outcome = "Égalité";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore++;
    outcome = "Vous avez gagné cette manche !";
  } else {
    computerScore++;
    outcome = "L’ordinateur gagne cette manche.";
  }

  playerScoreElement.textContent = playerScore;
  computerScoreElement.textContent = computerScore;
  roundChoices.textContent = `Vous : ${labels[playerChoice]} · Ordinateur : ${labels[computerChoice]}`;
  roundResult.textContent = outcome;

  if (playerScore === 5 || computerScore === 5) {
    gameFinished = true;
    roundMessage.textContent = playerScore === 5 ? "Bravo, vous avez remporté la partie !" : "Partie terminée. L’ordinateur a gagné.";
    choiceButtons.forEach((button) => { button.disabled = true; });
  } else {
    roundMessage.textContent = `Score : ${playerScore} – ${computerScore}. Premier à 5 points.`;
  }

  history.unshift(`${labels[playerChoice]} contre ${labels[computerChoice]} : ${outcome}`);
  renderHistory();
}

function renderHistory() {
  historyList.innerHTML = "";
  history.forEach((entry) => {
    const item = document.createElement("li");
    item.textContent = entry;
    historyList.appendChild(item);
  });
  if (history.length === 0) {
    const item = document.createElement("li");
    item.textContent = "Les résultats apparaîtront ici.";
    historyList.appendChild(item);
  }
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  history = [];
  gameFinished = false;
  playerScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  roundChoices.textContent = "Vous : — · Ordinateur : —";
  roundResult.textContent = "À vous de jouer !";
  roundMessage.textContent = "Le premier à 5 points gagne la partie.";
  choiceButtons.forEach((button) => { button.disabled = false; });
  renderHistory();
}

choiceButtons.forEach((button) => button.addEventListener("click", () => play(button.dataset.choice)));
resetButton.addEventListener("click", resetGame);
renderHistory();
