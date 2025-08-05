' strict mode ';

let score = 20;
let highscore = 0;
let secretNumber = Math.trunc(Math.random() * 20 + 1);
let secretNData= []
secretNData.push(secretNumber);
console.log(secretNData)
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
console.log(secretNumber);

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  console.log(guess);
  console.log( typeof Math.max(...secretNData));
   if (guess > secretNumber) {
    document.querySelector('.message').textContent = 'invalid guess';
  }
  if (!guess) {
    document.querySelector('.message').textContent = 'take a guess';
  } else if (guess === secretNumber) {
    document.querySelector('.number').textContent = secretNumber;
    document.querySelector('.message').textContent = 'correct';
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }
  } else if (score > 1) {
    guess > secretNumber
      ? (document.querySelector('.message').textContent =
          'ohh misses by a lil bit go lower')
      : (document.querySelector('.message').textContent =
          'almost there,go higher');
    score--;
    document.querySelector('.score').textContent = score;
  } else if (guess > secretNumber) {
    document.querySelector('.message').textContent =
      'ohh misses by a lil bit go lower';
  }
});
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20 + 1);
  document.querySelector('.message').textContent = 'start  guessing...';
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = ' ';
});
