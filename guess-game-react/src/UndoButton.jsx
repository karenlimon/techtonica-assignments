import './styles.css';

export function UndoButton({setWrongGuesses, setRemainingGuesses, listGuesses, undoButtonDisabled,setUndoUsed,text}) {
    function handleUndo() {
        //if undo button clicked then remove the last guess 
        listGuesses.pop();
        //setUsedUndoto true to true to prevent using again/disable button
        setUndoUsed(true);
        //subtracts wrongGuesses count
        setWrongGuesses(wrongGuesses => wrongGuesses - 1);
        //adds 1 to remainingGuesses count
        setRemainingGuesses(remainingGuesses => remainingGuesses - 1);
    }
                  
    return (
        <button onClick={handleUndo} disabled={undoButtonDisabled}>{text}</button>
    )
}