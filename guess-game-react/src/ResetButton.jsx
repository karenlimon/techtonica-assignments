//will set difficulty to easy, wrongGuess to 0, remainingGuesses to 5, listGuesses to [], message to ""

export function ResetButton({setDifficulty,setWrongGuesses,setRemainingGuesses,setListGuesses,setMessage,text}) {

    setDifficulty(difficulty => difficulty('easy'));
    setWrongGuesses(wrongGuesses=>wrongGuesses(0));
    setRemainingGuesses(remainingGuesses=>remainingGuesses('5'))
    setListGuesses(listGuesses=>listGuesses([]))
    setMessage(message=>message(""))

return (

     <button onClick={ResetButton}>{text}</button>
)


}