//declare variables
const gameTitle = "Guess the Secret Number"; //variable is declared with const because this variable will not need to be changed
let minNumber = 1;
let maxNumber = 100;

//generate the random number
let secretNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
console.log(secretNumber) //checking that this works

//add input from user with a submit button


//connect button with eventlistener onClick
//add a function that checks for guessed number and display whether the answer is higher, lower, or correct