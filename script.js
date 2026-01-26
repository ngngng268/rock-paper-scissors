const content = document.querySelector("div");
const rockBtn = document.createElement("button");
const paperBtn = document.createElement("button");
const scissorsBtn = document.createElement("button");
const div = document.createElement("div");
const btns = document.createElement("span");
content.appendChild(btns);
rockBtn.textContent = "Rock";
paperBtn.textContent = "Paper";
scissorsBtn.textContent = "Scissors";
btns.appendChild(rockBtn);
btns.appendChild(paperBtn);
btns.appendChild(scissorsBtn);

let humanScore = 0;
let computerScore = 0;

function handleClick(button) {
  let humanSelection = button.textContent ;
  console.log (humanSelection);
  let computerSelection = getComputerChoice();
  console.log (computerSelection);
  playRound(computerSelection, humanSelection);
};//what happen when buttons were clicked

rockBtn.addEventListener("click", function() {handleClick(rockBtn)});
paperBtn.addEventListener("click", function () {handleClick(paperBtn)});
scissorsBtn.addEventListener("click", function () {handleClick(scissorsBtn)});

function print(value) {
  const para = document.createElement("p");
  para.textContent = value;
  div.appendChild(para);
  content.appendChild(div);    
}; //function to print value

function getComputerChoice() {
  let computerChoice = (Math.floor(Math.random() * 3));
  if (computerChoice === 0) {return "Rock"}
  else if (computerChoice === 1) {return "Paper"}
  else {return "Scissors"};
}; //get the computer choice

function playRound(computerChoice, humanChoice) {
  if (computerChoice === humanChoice) {
  console.log("This round is a draw.");
  print("This round is a draw.");
  } else if (
    ((computerChoice === "Rock") && (humanChoice === "Scissors"))
    || ((computerChoice === "Scissors") && (humanChoice === "Paper"))
    || ((computerChoice === "Paper") && (humanChoice === "Rock"))) {
      console.log("Computer won this round!");
      print("Computer won this round!");
      computerScore = (computerScore + 1);
  } else {
      console.log("Human won this round!");
      print("Human won this round!");
      humanScore = (humanScore + 1);
    };//declare the result of round

  if (computerScore === 5) {
    console.log("Computer won this GAME!");
    print("Computer won this GAME!");
    computerScore = 0;
    humanScore = 0;
  } else if (humanScore === 5) {
    console.log("Human won this GAME!");
    print("Human won this GAME!");
    computerScore = 0;
    humanScore = 0;}
  else {
    print ("Computer - Human: "  + computerScore + " - " + humanScore 
      + "! Choose rock, paper, or scissors to keep playing!")};
  /*declare the result of game*/};

