let isMusicMuted = false;
let wrongTries = 0;
let timer;
let time = 40;
let score = 0;
let highScore = 0;

const Music = new Audio('noncopyright-music-pianos-295174.mp3');
Music.loop = true;
Music.volume = 1; // 0 = silent, 1 = full volume

const correctSound = new Audio('the-correct-answer-33-183620.mp3');
const wrongSound = new Audio('buzzer-or-wrong-answer-20582.mp3');


function startGame() {
  if (!isMusicMuted) {
    Music.play();
}

    document.getElementById('startButton').style.display = 'none';
    document.getElementById('difficultyGroup').style.display = 'none';
    document.getElementById('musicToggle').style.display = 'inline-block';
    document.getElementById('resetButton').style.display = 'inline-block';


    resetGame();
    generateProblem();
    generateOptions();
    timer = setInterval(updateTimer, 1000);
    document.getElementById('highScoreValue').
        innerText = highScore;
}

function resetGame() {
  Music.pause();
  Music.currentTime = 0;

    document.getElementById('startButton').style.display = 'inline-block';
    document.getElementById('difficultyGroup').style.display = 'block';
    document.getElementById('musicToggle').style.display = 'inline-block';
    document.getElementById('resetButton').style.display = 'inline-block';

    
    clearInterval(timer);
    time = 40;
    score = 0;


    document.getElementById('time').
        innerText = time;
    document.getElementById('result').
        innerText = '';
    document.getElementById('currentScore').
        innerText = score;
    document.getElementById('options').
        innerHTML = '';
    document.getElementById('problem').
        innerText = '';;
}

function updateTimer() {
    time--;
    document.getElementById('time').innerText = time;
    if (time === 0) {
        endGame();
    }
}

function generateProblem() {
    const difficulty = document.getElementById('difficulty').value;
  let max = 10;

  if (difficulty === 'medium') max = 20;
  if (difficulty === 'hard') max = 50;
  if (difficulty === 'impossible') max = 80;

  const num1 = Math.floor(Math.random() * max);
  const num2 = Math.floor(Math.random() * max);
      const operation = getRandomOperation();

    let problem;

    switch (operation) {
        case '+':
            problem = `${num1} + ${num2}`;
            break;
        case '-':
            problem = `${num1} - ${num2}`;
            break;
        case '*':
            problem = `${num1} * ${num2}`;
            break;
        case '/':
            // Ensure a non-zero divisor
            const divisor = num2 !== 0 ? num2 : 1;
            const result = (num1 / divisor).toFixed(2);
            problem = `${num1} / ${divisor}`;
            break;
        default:
            // Handle unexpected operations
            problem = '';
    }

    document.getElementById('problem').
        innerText = problem;
}

function getRandomOperation() {
    const operations = ['+', '-', '*', '/'];
    const randomIndex =
        Math.floor(Math.random() *
            operations.length);
    return operations[randomIndex];
}


function generateOptions() {
    const problemText = document.
        getElementById('problem').innerText;
    const correctAnswer = eval(problemText);
    const options = [correctAnswer];

    // Determine if the problem involves 
    // division or multiplication
    const isDivision = problemText.includes('/');
    const isMultiplication = problemText.includes('*');

    while (options.length < 4) {
        let option;
        if (isDivision || isMultiplication) {
            // For division and multiplication, 
            // generate options with 2 decimal places
            option = correctAnswer + (Math.random() * 20 - 10);
            option = parseFloat(option.toFixed(2));
        } else {
            // For other operations, generate options as before
            option = correctAnswer +
                Math.floor(Math.random() * 10) - 5;
        }

        if (!options.includes(option)) {
            options.push(option);
        }
    }

    options.sort(() => Math.random() - 0.5);

    const optionsContainer =
        document.getElementById('options');
    optionsContainer.innerHTML = '';
    options.forEach((option, index) => {
        const button =
            document.createElement('button');
        button.classList.add('option');
        button.innerText = option.toFixed(2);
        button.onclick = () =>
            selectOption(option, correctAnswer);
        optionsContainer.appendChild(button);
    });
}



function selectOption(selectedOption, correctAnswer) {
    if (selectedOption === correctAnswer) {
      correctSound.play();
        document.getElementById('result').innerHTML =
            `<span class="correct">Correct!</span>`;
        score++;
        wrongTries = 0; // reset wrong tries
        document.getElementById('currentScore').innerText = score;
        generateProblem();
        generateOptions();
    } else {
      wrongSound.play();
        wrongTries++;
        document.getElementById('result').innerHTML =
            `<span class="incorrect">Incorrect. Try again.</span>`;

        if (wrongTries >= 2) {
            document.getElementById('result').innerHTML =
                `<span class="incorrect">Too many wrong answers! Restarting...</span>`;
            setTimeout(() => {
                startGame();
            }, 1500); // wait 1.5 seconds then restart
        }
    }
}


function endGame() {
  Music.pause();
  Music.currentTime = 0;
    clearInterval(timer);
    document.getElementById('result').innerText = 
        'Time is up! Game over.';
    document.getElementById('options').innerHTML = '';
    document.getElementById('problem').innerText = '';
    updateHighScore();
}

function updateHighScore() {
    if (score > highScore) {
        highScore = score;
        document.getElementById('highScoreValue').
            innerText = highScore;
    }
}

function toggleMusic() {
    const button = document.getElementById('musicToggle');
    if (Music.paused) {
        Music.volume = 0.4;
        Music.play();
        button.innerText = 'Mute Music';
        isMusicMuted = false;
    } else {
        // Fade out gradually
        const fadeOut = setInterval(() => {
            if (Music.volume > 0.05) {
                Music.volume -= 0.05;
            } else {
                clearInterval(fadeOut);
                Music.pause();
                Music.currentTime = 0;
                button.innerText = 'Unmute Music';
                isMusicMuted = true;
            }
        }, 100); // reduce volume every 100ms
    }
}

// this overrides the command in HTML no. 46.
window.onload = function () {
    document.getElementById('musicToggle').style.display = 'inline-block';
}

function showGame() {
  const welcome = document.getElementById('welcomeScreen');
  const game = document.getElementById('gameScreen');

  // Play click sound
  const clickSound = new Audio('click.mp3');
  clickSound.play();

  // Fade out welcome, fade in game
  welcome.classList.add('fade-out');

  // Wait for animation to finish before hiding and showing
  setTimeout(() => {
    welcome.style.display = 'none';
    game.style.display = 'block';
    game.classList.add('fade-in');
  }, 600);
}


