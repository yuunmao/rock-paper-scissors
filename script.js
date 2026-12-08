let humanScore = 0;
let computerScore = 0;

const container = document.querySelector("div");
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
        outcome.textContent = "It's a tie!";
    } else if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock") || (humanChoice === "scissors" && computerChoice === "paper")) {
        outcome.textContent = "You win!";
        humanScore++;
    } else {
        outcome.textContent = "You lose!";
        computerScore++;
    }

    if (humanScore === 5 || computerScore === 5) {
        endGame();
    }

    scores.textContent = `You = ${humanScore} // Computer = ${computerScore}`;
}

function endGame() {
    if (humanScore === 5) {
        scenario.textContent = "You won :D";
        outcome.textContent = "You shining star you";
    } else {
        scenario.textContent = "You lost :(";
        outcome.textContent = "Better luck next time";
    }

    const restart = document.createElement("button");
    restart.textContent = "Play Again";
    container.appendChild(restart);
    restart.addEventListener("click", (e) => {
        location.reload();
    });
}

window.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {
        if (humanScore !== 5 && computerScore !== 5) {
            let humanChoice = e.target.id;
            playRound(humanChoice);
        }
    }
});

