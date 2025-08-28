// const score= {
// wins : 0,
// losses: 0,
// ties: 0

// };

let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

onLoadScore();

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (playerMove === "scissors") {
    if (computerMove === "rock") {
      result = "You lose.";
    } else if (computerMove === "paper") {
      result = "You win.";
    } else if (computerMove === "scissors") {
      result = "Tie.";
    }
  } else if (playerMove === "paper") {
    if (computerMove === "rock") {
      result = "You win.";
    } else if (computerMove === "paper") {
      result = "Tie.";
    } else if (computerMove === "scissors") {
      result = "You lose.";
    }
  } else if (playerMove === "rock") {
    if (computerMove === "rock") {
      result = "Tie.";
    } else if (computerMove === "paper") {
      result = "You lose.";
    } else if (computerMove === "scissors") {
      result = "You win.";
    }
  }

  localStorage.setItem("score", JSON.stringify(score));

  if (result === "You win.") {
    score.wins += 1;
  } else if (result === "You lose.") {
    score.losses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }

  document.querySelector(".Showing-result").innerHTML = `${result}`;
  document.querySelector(
    ".Showing-two-result"
  ).innerHTML = `You <img src="${playerMove}-emoji.png" class="move-icon"> <img src="${computerMove}-emoji.png" class="move-icon"> Computer`;
  document.querySelector(
    ".ShowingScore"
  ).innerHTML = `Wins : ${score.wins}, Losses : ${score.losses}, Ties : ${score.ties} `;
}
function pickComputerMove() {
  const randomNumber = Math.random();

  // let computerMove = "";

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = "paper";
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = "scissors";
  }

  return computerMove;
}

function onLoadScore() {
  document.querySelector(
    ".ShowingScore"
  ).innerHTML = `Wins ${(score.wins = 0)}, Losses : ${(score.losses = 0)}, Ties : ${(score.ties = 0)}`;
}