let randomLoc = Math.floor(Math.random() * 5)
let location1 = randomLoc; 
let location2 = location1 + 1;
let location3 = location2 + 1;
//if the three locations are placed consecutively on a 1D 7 grid, the starting position SHOULD be between 0-4 so that the ships can be placed in the next three positions on the grid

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