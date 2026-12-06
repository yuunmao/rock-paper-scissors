let humanScore = 0;
let computerScore = 0;

const scenario = document.querySelector("#scenario");
const outcome = document.querySelector("#outcome")
const scores = document.querySelector("#scores");

function getComputerChoice() {
    const compChoices = ["rock", "paper", "scissors"];
    let i = Math.floor(Math.random() * compChoices.length);
    return compChoices[i];
}

function playRound(humanChoice) {
    let computerChoice = getComputerChoice();

    scenario.textContent = `${humanChoice} vs ${computerChoice}`;

    if (humanChoice === computerChoice) {
        outcome.textContent = "It's a tie!"
    } else if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
        outcome.textContent = "You win!"
        humanScore++;
    } else {
        outcome.textContent = "You lose!"
        computerScore++;
    }

    scores.textContent = `You = ${humanScore} // Computer = ${computerScore}`;
}

window.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {
        let humanChoice = e.target.id;
        playRound(humanChoice);
    }
});