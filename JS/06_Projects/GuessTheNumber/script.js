let randomNumber = parseInt(Math.random()*100 + 1)

const submit = document.querySelector('#subt')
const userInput = document.querySelector('#guessField')
const startOver = document.querySelector('.resultParas')
const guess = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHigh = document.querySelector('.lowOrHi')

const p = document.createElement('p')

let preGuess = []
let newGuess = 1

let playGame = true

if(playGame){
    submit.addEventListener('click',(e)=>{
        e.preventDefault()
        const gs = parseInt(userInput.value)
        validate(gs)
    })
}

function validate(gs){
    if(isNaN(gs)){
        alert(`Please enter a valid number`)
    }else if( gs < 1 ){
        alert(`Please enter a number more than 1`)
    } else if( gs > 100 ){
        alert(`Please enter a number less than 100`)
    } else {
        preGuess.push(gs)
        if(newGuess===10){
            displayGuess(gs)
            displayMsg(`Game over. Random number was ${randomNumber}`)
            endGame()
        }else{
            displayGuess(gs)
            check(gs)
        }
    }
}

function check(gs){
    if( gs === randomNumber){
        displayMsg(`You guessed it right`)
        endGame()
    } else if( gs < randomNumber){
        displayMsg(`Your guess it too Low`)
    } else if( gs > randomNumber){
        displayMsg(`Your guess it too high`)
    }
}

function displayGuess(gs){
    userInput.value =''
    guess.innerHTML += `${gs},  `
    newGuess++;
    remaining.innerHTML =`${11 - newGuess}`
}

function displayMsg(msg){
    lowOrHigh.innerHTML = `<h3>${msg}</h3>`
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled', '');
    p.classList.add('button');
    p.innerHTML = ` <input type="submit" id="newGame" value="New Game" class="guessSubmit">`;
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame(){
    const newGameButton = document.querySelector('#newGame');
    newGameButton.addEventListener('click', function (e) {
        randomNumber = parseInt(Math.random() * 100 + 1);
        prevGuess = [];
        numGuess = 1;
        guess.innerHTML = '';
        remaining.innerHTML = `${11 - numGuess} `;
        userInput.removeAttribute('disabled');
        startOver.removeChild(p);

        playGame = true;
    });
}