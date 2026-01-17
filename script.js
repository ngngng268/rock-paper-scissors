function playGame () {
let humanScore = 0;
let computerScore = 0;

function oneRound () {  
function playRound(computerChoice, humanChoice) {
if (computerChoice == humanChoice) {
  console.log("This round is a draw.")
} else if (
((computerChoice == "Rock") && (humanChoice == "Scissors"))
|| ((computerChoice == "Scissors") && (humanChoice == "Paper"))
|| ((computerChoice == "Paper") && (humanChoice == "Rock"))) {
  console.log("Computer won this round!");
  computerScore = (computerScore + 1);
} else {
  console.log("Human won this round!");
  humanScore = (humanScore + 1);
};
//declare the result of round
};
function getComputerChoice() {
  let computerChoice = (Math.floor(Math.random() * 3));
  if (computerChoice == 0) {return "Rock"}
  else if (computerChoice == 1) {return "Paper"}
  else {return "Scissors"};
};
const computerSelection = getComputerChoice();
//get the computer choice

function getHumanChoice() {
  let humanChoice = (prompt("Please enter your 1st choice: ", "ROCK"));
  let lowerCaseHumanChoice = humanChoice.toLowerCase();
	if (lowerCaseHumanChoice===("rock")) {return "Rock"}
  else if (lowerCaseHumanChoice===("paper")) {return "Paper"}
  else if (lowerCaseHumanChoice===("scissors")) {return "Scissors"}
  else console.log("Invalid choice. Please restart.")
};
const humanSelection = (getHumanChoice());
//get the human choice
  
    
    playRound(computerSelection, humanSelection);
}

  for (let i=1; i<=5; i++){
     oneRound();
  };
 
  
 
  if (computerScore === humanScore) {
  console.log("This GAME ended in a draw.")
} else if (computerScore > humanScore) {
  console.log("Computer won this GAME!")
} else {console.log("Human won this GAME!")};
  //declare the result of game
};
playGame();
