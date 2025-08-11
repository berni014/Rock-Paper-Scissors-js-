/*STEP 3: SCORE VARIABLES*/
let computerScore=0;
let humanScore=0;

function getComputerChoice(){
    /*STEP 1: WRITE THE COMPUTER LOGIC*/
    let randomChoice = Math.floor(Math.random()*3) +1;
    if (randomChoice=== 1){
        return "rock"
    }
    else if(randomChoice===2){
        return "paper"
    }
    else if(randomChoice===3){
        return "scissors"
    }
}

function getHumanChoice(){
    /*STEP 2: OBTAIN THE PLAYER CHOICE*/
   let  MyChoice= prompt("Choose between Rock Paper Scissors");
   return MyChoice.toLowerCase();

}

const humanChoice=getHumanChoice();
const computerChoice=getComputerChoice();

function playRound(humanChoice,computerChoice){
    /*STEP 4: TO PLAY */ 
    if (humanChoice===computerChoice){
        alert("It's a tie")
    }
    else if(humanChoice==="rock"&&computerChoice==="scissors"){
        alert("You won! Rock beats Scissors")
        humanScore++;   
}
    else if(humanChoice==="paper"&&computerChoice==="rock"){
        alert("You won! Paper beats Rock")
        humanScore++;
    }
    else if(humanChoice==="scissors"&&computerChoice==="paper"){
        alert("You won! Scissors beats Paper")
        humanScore++;
    }
    else {
        alert("You lose")
        computerScore++;
    }
}
playRound(humanChoice,computerChoice)

console.log("humanScore:"+ humanScore)