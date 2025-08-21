//console.log("Rock, Paper, Scissors Game");
getComputerChoice = () => {
    const a = "rock";
    const b = "paper";
    const c = "scissors";
    const randomIndex = Math.floor(Math.random() * 3);
    console.log("Computer choice index:", randomIndex);
    if(randomIndex === 0) return a;
    if(randomIndex === 1) return b;
    if(randomIndex === 2) return c;
}

getHumanChoice = () => {
    const r = prompt("Enter your choice: rock, paper, or scissors");
    return r;
}



let Computerscore = 0;
let Humanscore = 0;
let round = 1;

function playround(humanChoice, computerChoice) {
    console.log("Computer:", computerChoice, "Human:", humanChoice);
    let HumanChoice = humanChoice.toLowerCase();
    let ComputerChoice = computerChoice.toLowerCase();
    
    if(HumanChoice === ComputerChoice){
        console.log("It's a tie!");
    } else if((HumanChoice === "rock" && ComputerChoice === "scissors") || 
              (HumanChoice === "paper" && ComputerChoice === "rock") || 
              (HumanChoice === "scissors" && ComputerChoice === "paper")){
        Humanscore++;
        console.log("You win this round!");
    } else {
        Computerscore++;
        console.log("Computer wins this round!");
    }
    round++;
    return {Humanscore, Computerscore};
}

console.log("Starting the game...");

playGame = () => {
    
    if(round <=5) {
        // Fixed: Call the functions with () here too
        console.log("Welcome to Rock, Paper, Scissors!");
        playround(getHumanChoice(), getComputerChoice());
        console.log(`Current Score - You: ${Humanscore}, Computer: ${Computerscore}`);
        
        playGame();
    }
}

console.log("Game started");

playGame();
console.log("Game ended");
console.log(`Final Score - You: ${Humanscore}, Computer: ${Computerscore}`);
