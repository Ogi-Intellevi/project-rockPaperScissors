function getHumanChoice () {
    let choice = prompt("Enter rock, paper or scissors: ");

    choice = choice.toLowerCase();

    if(choice == "rock" || choice == "paper" || choice == "scissors"){
        return choice;
    }else {
        console.log("Wrong choice! Try again!");
        getHumanChoice();
    }
}

function getComputerChoice () {
    let choiceNumber = Math.floor(Math.random() * 3);    

    if(choiceNumber == 0){
        console.log("rock");
        return "rock";
    }else if(choiceNumber == 1) {
        console.log("paper");
        return "paper";
    }else if(choiceNumber == 2) {
        console.log("scissors");
        return "scissors";
    }else {
        console.log("Randomizing error!");
        return null;
    }
}
