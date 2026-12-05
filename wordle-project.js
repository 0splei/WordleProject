const letters = document.querySelectorAll('.scoreboard-letter');
const loadingDiv = document.querySelector('.info-bar');
const ANSWER_LENGTH = 5;

async function init() {

    let currentGuess = '';
    let currentRow = 0;

    const res = await fetch('https://words.dev-apis.com/word-of-the-day');
    const resObj = await res.json();
    const word = resObj.word.toUpperCase();
    const wordParts = word.split('');
    setLoading(false);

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

function setLoading (isLoading) {

    loadingDiv.classList.toggle('hidden', !isLoading);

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