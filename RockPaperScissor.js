// script.js

const buttons = document.querySelectorAll('.rps-button');
const resultDiv = document.getElementById('result');
const stickerDiv = document.getElementById('sticker');

const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function getResult(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) return 'Draw!';
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'You Win!';
    }
    return 'You Lose!';
}

function showSticker(result) {
    let stickerImage = '';
    if (result === 'You Win!') {
        stickerImage = '/Users/apurvapalwe/Desktop/AP coding/RockPaperScissor/ok-got-it.gif'; // Path to your win sticker
    } else if (result === 'You Lose!') {
        stickerImage = '/Users/apurvapalwe/Desktop/AP coding/RockPaperScissor/cats-sad.gif'; // Path to your lose sticker
    } else {
        stickerImage = '/Users/apurvapalwe/Desktop/AP coding/RockPaperScissor/oof-cony-and-brown.gif'; // No sticker for a draw
    }
    stickerDiv.innerHTML = stickerImage ? `<img src="${stickerImage}" alt="Sticker">` : '';
}

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const playerChoice = button.dataset.choice;
        const computerChoice = getComputerChoice();
        const result = getResult(playerChoice, computerChoice);
        resultDiv.textContent = `I choose ${computerChoice}. ${result}`;
        showSticker(result);
    });
});