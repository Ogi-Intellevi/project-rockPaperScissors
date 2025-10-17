function getHumanChoice() {
    let choice = prompt("Enter rock, paper or scissors: ");

    choice = choice.toLowerCase();

    if(choice == "rock" || choice == "paper" || choice == "scissors"){
        return choice;
    }else {
        console.log("Wrong choice! Try again!");
        return getHumanChoice();
    }
}

function getComputerChoice() {
    let choiceNumber = Math.floor(Math.random() * 3);    

    if(choiceNumber == 0){
        console.log("\nComputer chose rock");
        return "rock";
    }else if(choiceNumber == 1) {
        console.log("\nComputer chose paper");
        return "paper";
    }else if(choiceNumber == 2) {
        console.log("\nComputer chose scissors");
        return "scissors";
    }else {
        console.log("Randomizing error!");
        return null;
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

    if(humanChoice == "rock" && computerChoice == "paper") {
        computerScore++;
        console.log("You lost! Paper beats rock!");
    }else if(humanChoice == "rock" && computerChoice == "scissors") {
        humanScore++;
        console.log("You Won! Rock beats scissors!");
    }else if(humanChoice == "paper" && computerChoice == "rock") {
        humanScore++;
        console.log("You won! Paper beats rock!");
    }else if(humanChoice == "paper" && computerChoice == "scissors") {
        computerScore++;
        console.log("You lost! Scissors beats paper!");
    }else if(humanChoice == "scissors" && computerChoice == "rock") {
        computerScore++;
        console.log("You lost! Rock beats scissors!");
    }else if(humanChoice == "scissors" && computerChoice == "paper") {
        humanScore++;
        console.log("You won! Scissors beats paper!");
    }else if(humanChoice == computerChoice) {
        console.log("It's a tie!");
    }

    console.log("You: " + humanScore + " Computer: " + computerScore);

}

function playGame() {

        while(humanScore < 5 && computerScore < 5){
            playRound(getHumanChoice(),getComputerChoice());
        }

        if(humanScore > computerScore){
            console.log("\nYou won! Final score is " + humanScore + " : " + computerScore);
        }else {
            console.log("\nYou lost! Final score is " + humanScore + " : " + computerScore);
        }

}

playGame();


