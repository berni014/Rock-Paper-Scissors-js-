function getComputerChoice(){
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
   let  HumanChoice= prompt("Choose between Rock Paper Scissors");
   return HumanChoice;

}
console.log(getHumanChoice())