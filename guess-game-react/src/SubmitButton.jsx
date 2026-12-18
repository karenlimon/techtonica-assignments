//child component of App.jsx
//create function, if input is = to setSecretNum, then alert or message saying congratulations
//else then add +1 to wrong guesses, add input to list of guesses, and guesses left -1

//import {useState} from "react"
import './styles.css';

export function SubmitButton({color, text, onClick, disabled=false}) {

return(
    <>
    <button style={{backgroundColor: color}} onClick={onClick} disabled={disabled}>
        <p>{text}</p>
    </button>
    </> 
)
}