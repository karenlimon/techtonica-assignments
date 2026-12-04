//declare variables - these are global scope variables that can be used throughout the full file
const gameTitle = "Guess the Secret Number"; //variable is declared with const because this variable will not need to be changed
let minNumber = 1;
let maxNumber = 100;
let countWrongAttempts = 0;
let guessedNums = [];
let undoUsed = false; //want to track if the undo was used
let chances = [5, 4, 3, 2, 1] //5 chances initially
const difficultyLevels = [
    ["easy", 1, 10],
    ["medium", 1, 50],
    ["hard", 1, 100]]; //const variable because this will not need to change in the future
let secretNumber = setRandomNum(1,10); //sets difficulty to easy initially
console.log(secretNumber)
let startTime = null //initially null unless player clicks button
const elapsedDate = new Date(0); //sets time passed to 0

//create 3 buttons or drop down with difficulty levels
//create a variable with easy (1-10), medium (1,50), and hard (1-100)
//connect drop down select options to js via dom
//add eventlistener for dropdown to detect change in selected difficulty option
//used selected option in difficultyLevels to set min and max values for random num generator
const difficultyDropdown = document.getElementById('difficulty-level'); //difficulty dropdown select element

difficultyDropdown.addEventListener("change", (event) => {
    const selectedDifficulty = event.target.value;

    difficultyLevels.forEach((difficultyLevel) => { //look through difficultly levels
        if (difficultyLevel[0] === selectedDifficulty) { //check to see which of those levels matches selected difficulty
            minNumber = difficultyLevel[1]
            maxNumber = difficultyLevel[2]
            secretNumber = setRandomNum(minNumber, maxNumber)
        }
    })
});
        
function setRandomNum(minNumber, maxNumber) {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
    }; 

//generate the random number
//let secretNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
//console.log(secretNumber) //checking that this works

//add a function that checks for guessed number and display whether the answer is higher, lower, or correct
function verifyGuess(guess, secret) {
    if (guess < secret) {
        return "The secret number is higher!"}
    else if (guess > secret) {
        return "The secret number is lower!"}
    else { 
        //display the time in the <p>/time-display
        const elapsed = getElapsedTime(); //variable for elapsed time recorded
        if (elapsed !== null) {
        timeDisplay.textContent = "Your time: " + (elapsed / 1000).toFixed(1) + " seconds";}
        return "Correct!"
    }
}
//console.log(verifyGuess(5, secretNumber)); //checking that this works

//connect buttons with eventlistener onClick
const guessInput = document.getElementById('guess-number'); //the players guess input
const answer = document.getElementById('answer'); //where the alert of "correct" or "the secret number is higher/lower" is entered
const submitButton = document.getElementById('guess-button');
const wrongAttempt = document.getElementById('wrong-guesses');
const guessList = document.getElementById('list-guesses');
const undoButton = document.getElementById('undo-button');
const guessCountdown = document.getElementById('remaining-guesses');
guessCountdown.textContent = chances[0]; //displays Guesses left: 5
const startTimerButton = document.getElementById("timer-button");
const timeDisplay = document.getElementById("time-display");

submitButton.addEventListener("click", () => { 
    //read the user input and convert it to a number
    const userGuess = Number(guessInput.value); //example of local scope variable that can only be used within this function

    //call back verifyGuess function and set the message as the text
    answer.textContent = verifyGuess(userGuess,secretNumber);

    //if answer is not correct, then add ++ to the word count
    //display the total number of wrong attempts in wrong-guesses
    if (answer !== "Correct!") {
        countWrongAttempts++;
        wrongAttempt.textContent = countWrongAttempts;
    }
    console.log(countWrongAttempts);  //checking that this works
    
    //List of numbers you've already guessed
    //start with an empty array and push input into an array in a loop
    guessedNums.push(userGuess);
    console.log(guessedNums);

    //display the array with the list of numbers using DOM & test
    guessList.textContent = guessedNums;

    if (chances.length > 0) {
                chances.shift();
                guessCountdown.textContent = chances[0];

              if (chances.length === 0) {
                alert.textContent = "Game over! You're out of chances!";
                submitButton.disabled = true; //set to false when reset button is clicked
                }};

    });

    //Reset button
    const resetButton = document.getElementById('reset-button');

    resetButton.addEventListener("click", () => {
        answer.textContent = "";
        undoUsed = false;
        undoButton.disabled = false;
        countWrongAttempts = 0;
        wrongAttempt.textContent = countWrongAttempts;
        guessedNums = [];
        guessList.textContent = guessedNums;
        chances = [5, 4, 3, 2, 1];
        submitButton.disabled = false;
        guessCountdown.textContent = chances[0];
        startTime = null;
        timeDisplay.textContent = "";
        startTimerButton.disabled = false;
        startTimerButton.innerHTML = "⏲️ Start Timer";
     });

     //.pop() - give players 1 undo - chance to remove their last guess
    //add button eventlistener click to function
    undoButton.addEventListener("click", () => {
        //only allow undo button if it has not been used and they have already started guessing
        if (!undoUsed && guessedNums.length > 0) { 
            //if undo button clicked then remove the last guess 
            guessedNums.pop();
            //set hasUsedUndo to true to prevent using again/disable button
            undoUsed = true;
            undoButton.disabled = true;
            //-1 to countWrongAttempts, added -- to the front so it subtracts first then returns the number
            --countWrongAttempts; 
        }

        });
    
//optional timer for game
//when the player presses start time button, the current time will be saved
function startTimer() {
    startTime = new Date(); //creates date object with the current date and time
    startTimerButton.disabled = true; //this prevents from player starting time during the middle of guessing
    startTimerButton.textContent = "⏳ Time recording. GO!...";
}

startTimerButton.addEventListener("click",startTimer);

//when the player guesses correct, the starting point from the current time from the time saved to get the total time
function getElapsedTime() {
  if (startTime === null) {
    return null ; //null because the timer was not used
  }

  const elapsedTime = new Date() - startTime;
  elapsedDate.setTime(elapsedTime);
  return elapsedTime;
}

//reset button will reset the time
    
     

