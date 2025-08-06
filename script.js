console.log("hello world")


    function getComputerChoice(){
    let randomComputer = Math.floor(Math.random()*3)+1;
    
    if(randomComputer===1){
        return "Rock"
    }
    else if(randomComputer===2){
        return "Paper"
    }
    else {
        return "Scissors"
    }

    }
    console.log(getComputerChoice())

    function getHumanChoice(){
        let humanChoice= prompt("Choose between these: Rock,Paper,Scissors")
        return humanChoice;
    }
 console.log(getHumanChoice())