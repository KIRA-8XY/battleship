let location1 = 3;
let location2 = 4;
let location3 = 5;

let guess;
let hits = 0;
let guesses = 0;

let isSunk = false;

while (isSunk == false){
    guess = prompt('Ready, Aim, Fire! (enter a number from 0-6):')
    if (guess < 0 || guess > 6){
        alert('Please enter a valid cell number!')
    } else {
        //guesses = guesses + 1
        guesses++;

        if (guess == location1 ||guess == location2 || guess == location3 ){
            hits++;
            alert('HIT!');
            if (hits == 3){
                isSunk = true;
                alert('You sank my battleship!');
            }
        } else {
            alert('MISS')
        }

        
    }

}

let stats = `You took ${guesses} guesses to sink the battleship, which means your shooting accuracy was ${3/guesses}`;
alert(stats);