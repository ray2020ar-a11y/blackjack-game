let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");
let startNewGameBtn = document.getElementById("start-new-game-btn");
let playerEl = document.getElementById("player-el");
let instraction = document.getElementById("instraction-el");
let isGameStarted = false;

//let isReset = false;
let player = {
  name: "ray",
  chips: 145,
};

instraction.textContent =
  "Welcome to the Blackjack Game! Click on 'START GAME' to begin playing. You will be dealt two cards and the sum of those cards will be displayed. If the sum is less than 21, you can choose to draw a new card by clicking on 'NEW CARD'. If the sum is 21, you win! If the sum exceeds 21, you lose. You can reset the game at any time by clicking on 'RESET GAME'. Good luck!";

function updateScrore() {
  if (hasBlackJack === true) {
    player.chips += 10;
  } else {
    player.chips -= 55;
  }
  return player.chips;
}

playerEl.textContent = player.name + ": $" + player.chips;

function getRandomCard() {
  let randomNumber = Math.floor(Math.random() * 13) + 1;
  if (randomNumber === 1) {
    console.log("You got an Ace!");
    return 11;
  } else if (randomNumber > 10) {
    console;
    return 10;
  } else {
    console.log("You got a " + randomNumber);
    return randomNumber;
  }
}
// Create a function for new game that resets all the variables and starts a new game
function resetGame() {
  if (player.chips > 0) {
    isReset = true;
    isGameStarted = false;
    hasBlackJack = false;
    isAlive = false;
    cards = [];
    sum = 0;
    message = "start a new game!";
    messageEl.textContent = message;
    sumEl.textContent = "Sum: ";
    cardsEl.textContent = "Cards: ";
  } else {
    needToBuyChips = "You need to buy more chips to play!";
    instraction.textContent = needToBuyChips;
  }
}

function startGame() {
  if (isGameStarted === false && player.chips > 0) {
    isGameStarted = true;
    isAlive = true;
    // Generate two random numbes
    let firstCard = getRandomCard();
    let secondCard = getRandomCard();

    // Re-assign the cards and sum variables so that the game can start
    cards = [firstCard, secondCard];
    sum = firstCard + secondCard;
    renderGame();
  }
}

function renderGame() {
  cardsEl.textContent = "Cards: ";
  // Create a for loop that renders out all the cards instead of just two
  for (let i = 0; i < cards.length; i++) {
    cardsEl.textContent += cards[i] + " ";
  }

  sumEl.textContent = "Sum: " + sum;
  if (sum <= 20) {
    message = "Do you want to draw a new card?";
  } else if (sum === 21) {
    message = "You've got Blackjack!";
    hasBlackJack = true;
    playerEl.textContent = player.name + ": $" + updateScrore();
  } else {
    message = "You're out of the game!";
    isAlive = false;
    playerEl.textContent = player.name + ": $" + updateScrore();
  }
  messageEl.textContent = message;
}

function newCard() {
  if (isAlive === true && hasBlackJack === false) {
    let card = getRandomCard();
    sum += card;
    // Push the card to the cards array
    cards.push(card);
    renderGame();
  }
}
