//will set difficulty to easy, wrongGuess to 0, remainingGuesses to 5, listGuesses to [], message to ""
import './styles.css';

export function ResetButton({setDifficulty,setWrongGuesses,setRemainingGuesses,setListGuesses,setMessage,text}) {
    function handleReset() {
        setDifficulty('easy');
        setWrongGuesses(0);
        setRemainingGuesses('5');
        setListGuesses([]);
        setMessage("");
}

return (

     <button onClick={handleReset}>{text}</button>
)


}