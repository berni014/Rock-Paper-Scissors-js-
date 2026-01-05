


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




function getHumanChoice(){
    let humanChoose= prompt("Choose Rock,Paper or Scissors");
    if (humanChoose==="Rock"){
        return "Rock"
    }

    else if (humanChoose==="Paper"){
        return "Paper"
    }
    
    else {
        return "Scissors"
    }
}





function playGame(){
    let humanScore=0
    let computerScore=0
   

    function playRound(humanSelection, computerSelection){
        let humanChoiceClean = humanSelection.toUpperCase();
    
        if (humanChoiceClean==="ROCK" && computerSelection==="SCISSORS"){
            alert("You won,Rock beats Scissors")
             humanScore++;
        }
        else if(humanChoiceClean==="PAPER" && computerSelection==="ROCK"){
            alert("You won,Paper beats Rock")
             humanScore++;
        }
        else if(humanChoiceClean==="SCISSORS"&& computerSelection==="PAPER"){
            alert("You won, Scissors beats Paper")
             humanScore++;
        }
        else if(humanChoiceClean===computerSelection){
            alert("It's a tie");
        }
    
        else{
            alert("You lost")
            computerScore++
        }
        
    }

    for (let i = 0; i < 5; i++) {
        let humanChoice= getHumanChoice();
        let computerChoice=getComputerChoice();
        playRound(humanChoice,computerChoice);
        console.log(humanScore,computerScore)
        
    }
    if(humanScore===computerScore){
        alert("It's a tie,play again to find a winner")
    }
    else if(humanScore>computerScore){
        alert("You won")
    }
    else {
        alert("You lost")
    }
}
playGame();