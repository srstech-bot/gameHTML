function rollDice() // function to be called by this name by link in the HTML file
 {
    // Sets title of the heading
    document.getElementById("heading").innerHTML = "Rollin'the dice now...";

    // Generate random numbers between 1 and 6
    let die1 = Math.floor(Math.random() * 6) + 1;
    let die2 = Math.floor(Math.random() * 6) + 1;
    let sum = die1 + die2;
    
    // Display the die results on screen | the sum is logic for the conditional statements below
    document.getElementById("die1").innerHTML = "Die 1: " + die1;
    document.getElementById("die2").innerHTML = "Die 2: " + die2;
    document.getElementById("results").innerHTML = "Sum: " + sum;


    // Checks for the win condition (7 or 11)
    if (sum === 7 || sum === 11) {
        console.log("You win! Sum is 7 or 11.");
        document.getElementById("results").innerHTML = "You win! Sum is 7 or 11.";
    }
    // Check for even doubles
    else if (die1 === die2 && die1 % 2 === 0) {
        console.log("You rolled even doubles, you win!");
        document.getElementById("results").innerHTML = "You rolled even doubles, you win!";
    }
    // Default case: the result is called a push
    else {
        console.log("You pushed!");
        document.getElementById("results").innerHTML = "You pushed!";
    }
}

// Notes to self: In the developer tools Console section the console.log script also displays.
// The innerHTML script; Die1 Die2 and their random generated numbers for the game only appear on the game screen.
// === is a comparison tool it is not a direct math operator eg. + - etc  

   
    