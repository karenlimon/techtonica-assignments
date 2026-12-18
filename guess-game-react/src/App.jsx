import './App.css'
import { useState } from "react";
import { SubmitButton } from './SubmitButton';
import { UndoButton } from './UndoButton';
import { ResetButton } from './ResetButton';

//add previous guess game HTML and convert it to JSX
const difficultyLevels = {
    easy: {min: 1, max: 10},
    medium: {min: 1, max: 50},
    hard: {min: 1, max: 100}};

//random number function
function setRandomNum(minNumber, maxNumber) {
    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
};


function App() {
  //created useState for secret number and set it to null
  const [secretNumber, setSecretNumber] = useState(() => setRandomNum(1,10));
  console.log(secretNumber); //temporay REMOVE at the end
  //initialize the difficulty variable with the initial value of easy using useState
  const [difficulty, setDifficulty] = useState('easy');
  //wrong guesses variable and initializes variable to 0
  const [wrongGuesses, setWrongGuesses] = useState(0);
  //guesses left and initializes variable to 5
  const [remainingGuesses, setRemainingGuesses] = useState('5');
  //list of guesses and initializes variable array to 0
  const [listGuesses, setListGuesses] = useState([]);
  //variable for input/guess to capture the guess and set it to empty
  const [guess, setGuess] = useState();
  console.log(guess); //temporay for testing REMOVE at the end
  //variable for message and sets it to empty string
  const [message,setMessage] = useState("");
  //variable submitButtonDisabled and set value to whether there are any remaining guesses
  const submitButtonDisabled = remainingGuesses === 0;
  //undoButton variable
  const [undoUsed, setUndoUsed] = useState(false);
  const undoButtonDisabled = listGuesses.length === 0 || undoUsed; //has to be equal to 0, it will be enabled once a guess is entered
                            // true                       // false

  //add value=difficulty on the select below
  //use onChange to capture selection and grab the value of the selection
  function handleDifficultyChange(event) {
    const selectedDifficulty = event.target.value;
    const { min, max } = difficultyLevels[selectedDifficulty];

    setDifficulty(selectedDifficulty);
    setSecretNumber(setRandomNum(min, max));
  };

  function handleSubmit(guess, secretNumber) {
    if (guess < secretNumber) {
        setMessage("The secret number is higher!")
        setWrongGuesses(wrongGuesses => wrongGuesses + 1)
        setRemainingGuesses(remainingGuesses => remainingGuesses -1)
        setListGuesses((listGuesses) => [...listGuesses, guess])
      }
    else if (guess > secretNumber) {
        setMessage("The secret number is lower!")
        setWrongGuesses(wrongGuesses => wrongGuesses + 1)
        setRemainingGuesses(remainingGuesses => remainingGuesses -1)
        setListGuesses((listGuesses) => [...listGuesses, guess])
      }
    else if (guess == secretNumber) { 
        setMessage("Correct!") 
  }};


  return (
    <>
    <h1>🎲 Guess the Secret Number</h1>

    <p>I have a number in mind.. Can you guess it?👀</p>
    <p>Pick your difficulty level below.
        <br/>
        <br/>
        Easy mode: the Number is from 1-10.
        <br/>
        Medium mode: the Number is from 1-50.
        <br/>
        Hard mode: the Number is from 1-100.
    </p>

    
    <label htmlFor="timer-button">Optional: Test how quick you can guess the number!</label>
    <br/>
    <button id="timer-button">⏲️ Start Timer</button>
    <p id="time-display"></p>
    
   
    <label htmlFor="difficulty-level">Choose your level:</label>
    <select value={difficulty} id="difficulty-level" onChange={handleDifficultyChange}> 
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
    </select>

    
    <input type="number" id="guess-number" onChange={(event) => setGuess(event.target.value)}/>

    <SubmitButton text={"Submit your guess!"} color={'#F5D7FF'} onClick={() => console.log(handleSubmit(guess,secretNumber))} disabled={submitButtonDisabled}/> 

    <p id="answer">{message}</p>

    
    <p id="wrong-guesses">Wrong guesses: {wrongGuesses}</p>

    <p id="remaining-guesses">Guesses left:{remainingGuesses}</p>

  
    <p id="list-guesses">What you've guessed so far:{listGuesses.join(', ')} </p>

   
    
    <UndoButton text={"Undo your last guess"} setWrongGuesses={setWrongGuesses} setRemainingGuesses={setRemainingGuesses} listGuesses={listGuesses} undoButtonDisabled={undoButtonDisabled} setUndoUsed={setUndoUsed} />

    <ResetButton text={"Reset"} setDifficulty={setDifficulty} setWrongGuesses={setWrongGuesses} setRemainingGuesses={setRemainingGuesses} setListGuesses={setListGuesses} setMessage={setMessage} />
  </>
  )}

export default App;


//Have some sort of input that you receive from one component that you pass to another (such as number of tries, hi/low number, etc.)
  //Number of tries component and render it here
  //create a file called NUMofTries.jsx
  //write a component that calculates num of tries in NUMofTries.jsx
  //render it in App.jsx
//Have some sort of counter that uses the useState hook to update the score or count to the screen
  //aspects of project that will have UseState hooks are secret number generator, difficulty set, wrong guesses, guesses left, and list of guesses. if time work on all of them, but get rid of some if limited on time
//Have a parent component pass data to a child component via props
  ////submit button can also be a child component
  //parent component = App.jsx, child component = UndoButton.jsx
  //parent comp passes lastest Guess data to undoButton and UndoButton.jsx has js function that removes latest guess from all guesses in the array
  
//Have a child component
  //UndoButton.jsx
//Have at least 1 piece of state that is modified during the game
  //met by useState functions above

