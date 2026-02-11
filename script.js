
const rockBtn= document.querySelector("#rock");
const paperBtn= document.querySelector("#paper");
const scissorsBtn= document.querySelector("#scissors");

const resultsDiv = document.querySelector("#results");
const scoreDiv = document.querySelector("#score");


function getComputerChoice(){
    let random = Math.floor(Math.random() * 3) + 1;

     if (random===1){
        return "ROCK"
    }
    else if(random===2){
        return "PAPER"
    }
    else {
        return "SCISSORS"
    }
}


    let humanScore=0
    let computerScore=0
   

    function playRound(humanSelection){
        let humanChoiceClean = humanSelection.toUpperCase();
        let computerSelection= getComputerChoice();
    
        if (humanChoiceClean==="ROCK" && computerSelection==="SCISSORS"){
            resultsDiv.textContent= "Ganaste, " + humanChoiceClean +"le gana a scissors"
             humanScore++;
        }
        else if(humanChoiceClean==="PAPER" && computerSelection==="ROCK"){
            resultsDiv.textContent= "Ganaste, " + humanChoiceClean +"le gana a rock"
             humanScore++;
        }
        else if(humanChoiceClean==="SCISSORS"&& computerSelection==="PAPER"){
            resultsDiv.textContent= "Ganaste, " + humanChoiceClean +"le gana a paper"
             humanScore++;
        }
        else if(humanChoiceClean===computerSelection){
            resultsDiv.textContent="Empate";
        }
    
        else{
            computerScore++
            resultsDiv.textContent = "Perdiste... " + computerSelection + " vence a " + humanChoiceClean;
    }
        scoreDiv.textContent = `Jugador: ${humanScore} - PC: ${computerScore}`;

        if (humanScore === 5) {
            resultsDiv.textContent = "¡GANASTE EL JUEGO!";
        } else if (computerScore === 5) {
            resultsDiv.textContent = "PERDISTE EL JUEGO :(";
        }

        }
        
        rockBtn.addEventListener("click", () => {
            playRound("ROCK");
        });
        
        paperBtn.addEventListener("click", () => {
            playRound("PAPER");
        });
        
        scissorsBtn.addEventListener("click", () => {
            playRound("SCISSORS");
        });
  
    

