let humanScore = 0;
let machineScore = 0;
const choices = document.querySelectorAll(".choice");
const messageContainer = document.querySelector("#message-container p");
const humanScorePara = document.querySelector("#human-score");
const machineScorePara = document.querySelector("#machine-score");
const genMachineChoice = () => {
const options = ["Rock", "Paper", "Scissors"];
const randIdx = Math.floor(Math.random() * 3);
return options[randIdx];
};
const drawGame = () => {
messageContainer.innerText = "It's a draw! Try again.";
messageContainer.style.backgroundColor = "#081b31";
messageContainer.style.color = "white";
};
const showWinner = (humanWin, humanChoice, machineChoice) => {
if (humanWin) {
humanScore++;
humanScorePara.innerText = humanScore;
messageContainer.innerText = `You win! Your ${humanChoice} beats ${machineChoice}.`;
messageContainer.style.backgroundColor = "green";
messageContainer.style.color = "white";
} else {
machineScore++;
machineScorePara.innerText = machineScore;
messageContainer.innerText = `You lose! ${machineChoice} beats your ${humanChoice}.`;
messageContainer.style.backgroundColor = "red";
messageContainer.style.color = "white";
}
};
const playGame = (humanChoice) => {
const machineChoice = genMachineChoice();
if (humanChoice === machineChoice) {
drawGame();
} else {
let humanWin = true;
if (humanChoice === "Rock") {
humanWin = machineChoice === "Paper" ? false : true;
} else if (humanChoice === "Paper") {
humanWin = machineChoice === "Scissors" ? false : true;
} else {
humanWin = machineChoice === "Rock" ? false : true;
}
showWinner(humanWin, humanChoice, machineChoice);
}
};
choices.forEach((choice) => {
choice.addEventListener("click", () => {
const humanChoice = choice.getAttribute("id");
playGame(humanChoice);
});
});
