import './App.css'
import { useState } from "react";

//add previous guess game HTML and convert it to JSX
const difficultyLevels = {
    easy: {min: 1, max: 10},
    medium: {min: 1, max: 50},
    hard: {min: 1, max: 100}};



function App() {
  //created useState for secret number and set it to null
  const [secretNumber, setSecretNumber] = useState();

  //initialize the difficulty variable with the initial value of easy using useState
  const [difficulty, setDifficulty] = useState('easy');

  //add value=difficulty on the select below
  //use onChange to capture selection and grab the value of the selection
  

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
    <select value={difficulty} id="difficulty-level" onChange={(event) => setDifficulty(event.target.value)}>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
    </select>

    
    <input type="number" id="guess-number"/> <button id="guess-button">Guess</button>

    <p id="answer"></p>

    
    <p>Wrong guesses: <span id="wrong-guesses"></span></p>

    <p>Guesses left: <span id="remaining-guesses"></span></p>

  
    <p>What you've guessed so far: <span id="list-guesses"></span></p>
    

    <button id="undo-button">Undo Last Guess</button>

    <button id="reset-button">Reset</button>
    </>
  )
}

export default App;
