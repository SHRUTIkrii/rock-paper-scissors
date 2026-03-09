let choices = ["rock","paper","scissors"];

let playerScore = 0;
let computerScore = 0;

const result = document.getElementById("result");

document.getElementById("rock").onclick = () => playGame("rock");
document.getElementById("paper").onclick = () => playGame("paper");
document.getElementById("scissors").onclick = () => playGame("scissors");

function playGame(playerChoice){

let computerChoice = choices[Math.floor(Math.random()*3)];

if(playerChoice === computerChoice){
result.textContent = "It's a Draw 😐";
}

else if(
(playerChoice==="rock" && computerChoice==="scissors") ||
(playerChoice==="paper" && computerChoice==="rock") ||
(playerChoice==="scissors" && computerChoice==="paper")
){
playerScore++;
document.getElementById("playerScore").textContent = playerScore;
result.textContent = "You Win 🎉";
}

else{
computerScore++;
document.getElementById("computerScore").textContent = computerScore;
result.textContent = "Computer Wins 🤖";
}

}

document.getElementById("playAgain").onclick = function(){
playerScore=0;
computerScore=0;

document.getElementById("playerScore").textContent=0;
document.getElementById("computerScore").textContent=0;

result.textContent="Choose your weapon!";
}