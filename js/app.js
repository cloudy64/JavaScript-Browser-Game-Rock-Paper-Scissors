/*-------------------------------- Constants --------------------------------*/

const choices=["rock" , "paper" , "scisseor"];
/*-------------------------------- Variables --------------------------------*/
let playerChoice;
let computerChoice;
let message;
/*------------------------ Cached Element References ------------------------*/
const resultDisplayElement = document.querySelector('#result-display');
/*-------------------------------- Functions --------------------------------*/
const getPlayerChoice = (event) => {
  playerChoice = event.target.id;
};

const getComputerChoice = () => {
  const randomIndex = Math.floor(Math.random() * choices.length);
  computerChoice = choices[randomIndex];
};

const compare = () => {
  if (playerChoice === computerChoice) {
    msg = 'You tied!';
  } else if (playerChoice === choices[0] && computerChoice === choices[2]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[1] && computerChoice === choices[0]) {
    msg = 'Congrats! You win!';
  } else if (playerChoice === choices[2] && computerChoice === choices[1]) {
    msg = 'Congrats! You win!';
  } else {
    msg = 'You lose! Try again?';
  }
};

const render = () => {
  resultDisplayElement.textContent = `You choose ${playerChoice} and the computer choose ${computerChoice}. ${msg}`;
};

const play = (event) => {
  getPlayerChoice(event);
  getComputerChoice();
  compare();
  render();
};

/*----------------------------- Event Listeners -----------------------------*/

document.querySelector('#rock').addEventListener('click', play);
document.querySelector('#paper').addEventListener('click', play);
document.querySelector('#scissors').addEventListener('click', play);