const btn = document.getElementById("user-submit");
const userChoice = document.getElementById("user-choice");
const result = document.getElementById("game-result");
const scoreResult = document.getElementById("game-score");

let score = 0;
let cpuScore = 0;

btn.addEventListener("click", playGame);

function playGame() {
  
  const userSelection = userChoice.options.selectedIndex;
  const cpuIndex = Math.floor(Math.random() * 3);
  const values = ["Rock", "Scissors", "Paper"];
  const cpuSelection = values[cpuIndex];

  const winTxt  = "You WIN!";
  const loseTxt = "You lose.";
  const tieTxt  = "Tie game."

  const pOne   = [tieTxt, winTxt, loseTxt];
  const pTwo   = [loseTxt, tieTxt, winTxt];
  const pThree = [winTxt, loseTxt, tieTxt];

  const pResults  = [pOne, pTwo, pThree];
  const pResult   = pResults[userSelection];
  const diff      = Math.abs( (userSelection+1) - ((userSelection+1) - (cpuIndex+1)) );
  const resultTxt = pResult[diff-1];

  if( resultTxt === winTxt )
    ++score;
  else if( resultTxt === loseTxt )
    ++cpuScore;

  result.textContent = `CPU played ${cpuSelection}. ${resultTxt}`;
  scoreResult.textContent = `Player ${score} : CPU ${cpuScore}`;

}