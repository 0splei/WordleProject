const letters = document.querySelectorAll('.scoreboard-letter');
const loadingDiv = document.querySelector('.info-bar');
const ANSWER_LENGTH = 5;
const ROUNDS = 6;
let done = false;

async function init() {

    let currentGuess = '';
    let currentRow = 0;
    let isLoading = false;
    setLoading(false);

    const res = await fetch('https://words.dev-apis.com/word-of-the-day');
    const resObj = await res.json();
    const word = resObj.word.toUpperCase();
    const wordParts = word.split('');

    console.log(word);

    function addLetter (letter) {
        
        if (currentGuess.length < ANSWER_LENGTH) {
            
            // Add letters to the end
            currentGuess += letter;
        
        } else {

            // Replace the last letter
            currentGuess = currentGuess.substring(0, currentGuess.length - 1) + letter;

        }

        letters[ANSWER_LENGTH * currentRow + currentGuess.length - 1].innerText = letter;

    }

    async function commit () {
        
        if (currentGuess.length !== ANSWER_LENGTH) return;

        isLoading = setLoading(true);

        const res = await fetch("https://words.dev-apis.com/validate-word", {

            method: "POST",
            body: JSON.stringify({ word: currentGuess })

        });

        const resObj = await res.json(), validWord = resObj.validWord;
        isLoading = setLoading(false);

        if (!validWord) {

            markInvalidWord();
            return;

        }

        const guessParts = currentGuess.split('');
        const wordMap = makeMap(wordParts);

        for (let i = 0; i < ANSWER_LENGTH; i++) {

            if (guessParts[i] === wordParts[i]) {
            
                letters[(ANSWER_LENGTH * currentRow) + i].classList.add('correct');
                wordMap[guessParts[i]]--;
            
            }

        }

        for (let i = 0; i < ANSWER_LENGTH; i++) {

            if (guessParts[i] === wordParts[i]) continue;

            if (wordMap[guessParts[i]] > 0) {

                letters[(ANSWER_LENGTH * currentRow) + i].classList.add('close');
                wordMap[guessParts[i]]--;

            } else {

                letters[(ANSWER_LENGTH * currentRow) + i].classList.add('wrong');

            }

        }

        if (currentGuess === word) {

            alert('You won!');
            done = true;
            return;

        }

        currentRow++;
        currentGuess = '';

        if (currentRow === ROUNDS) {

            alert(`You lost :(, the word was ${word}`);
            done = true;
            return;

        }

    }

    function backspace () {

        currentGuess = currentGuess.substring(0, currentGuess.length - 1);
        letters[ANSWER_LENGTH * currentRow + currentGuess.length].innerText = '';
    
    }

    document.addEventListener('keydown', function handleKeyPress (event) {

        if (done || isLoading) return;
        
        const action = event.key;

        if (action === 'Enter') {
         
            commit();
        
        } else if (action === 'Backspace') {
        
            backspace();
        
        } else if (isLetter(action)) {
        
            addLetter(action.toUpperCase());
        
        }

    });

    function markInvalidWord () {
    
        for (let i = 0; i < ANSWER_LENGTH; i++) {
    
            letters[(ANSWER_LENGTH * currentRow) + i].classList.add('invalid');
    
            setTimeout(function () {
                letters[(ANSWER_LENGTH * currentRow) + i].classList.remove('invalid');
            }, 1000);
            
        }
        
    }

}

function setLoading (isLoading) {

    loadingDiv.classList.toggle('hidden', !isLoading);
    return isLoading;

}


function makeMap (array) {

    const obj = {};

    for (let i = 0; i < array.length; i++) {

        const letter = array[i];
        
        if (obj[letter]) obj[letter]++;
        else obj[letter] = 1;

    }

    return obj;
    
}

function isLetter (letter) {
    
    return /^[a-zA-Z]$/.test(letter);

}

init();