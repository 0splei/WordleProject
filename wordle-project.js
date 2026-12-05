const letters = document.querySelectorAll('.scoreboard-letter');
const loadingDiv = document.querySelector('.info-bar');
const ANSWER_LENGTH = 5;

async function init() {

    let currentGuess = '';
    let currentRow = 0;

    const res = await fetch('https://words.dev-apis.com/word-of-the-day');
    const resObj = await res.json();
    const word = resObj.word.toUpperCase();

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

        // TODO validation, marking, and win or lose

        currentRow++;
        currentGuess = '';

    }

    function backspace () {

        currentGuess = currentGuess.substring(0, currentGuess.length - 1);
        letters[ANSWER_LENGTH * currentRow + currentGuess.length].innerText = '';
    
    }

    document.addEventListener('keydown', function handleKeyPress (event) {
        
        const action = event.key;

        if (action === 'Enter') {
         
            commit();
        
        } else if (action === 'Backspace') {
        
            backspace();
        
        } else if (isLetter(action)) {
        
            addLetter(action.toUpperCase());
        
        }

    });

}

function setLoading(isLoading) {

    loadingDiv.classList.toggle('hidden', !isLoading);

}

function isLetter (letter) {
    
    return /^[a-zA-Z]$/.test(letter);

}

init();