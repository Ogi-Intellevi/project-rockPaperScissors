function getHumanChoice () {
    choice = prompt("Enter rock, paper or scissors: ");

    choice = choice.toLowerCase();

    if(choice == "rock" || choice == "paper" || choice == "scissors"){
        console.log("You chose " + choice);
        return choice;
    }else {
        console.log("Wrong choice! Try again!");
        getHumanChoice();
    }
}

function getComputerChoice () {
    
}