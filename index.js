const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resultMessageEl = document.getElementById('result-message');
const choiceButtons = document.querySelectorAll('.choice-btn');

let playerScore = 0;
let computerScore = 0;

const choices = ['rock', 'paper', 'scissors'];


function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'It\'s a tie!';
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'scissors' && computerChoice === 'paper') ||
        (playerChoice === 'paper' && computerChoice === 'rock')
    ) {
        playerScore++;
        return 'You win!';
    } else {
        computerScore++;
        return 'Computer wins!';
    }
}

function updateGame(playerChoice, computerChoice, resultMessage) {
    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
    resultMessageEl.textContent = `${resultMessage} You chose ${playerChoice}, computer chose ${computerChoice}.`;
}

choiceButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const playerChoice = e.target.dataset.choice;
        const computerChoice = getComputerChoice();
        const resultMessage = determineWinner(playerChoice, computerChoice);
        updateGame(playerChoice, computerChoice, resultMessage);
    });
});