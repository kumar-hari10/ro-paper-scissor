let userScore=0;
let computerScore=0;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const restart = document.querySelector("#restartGame");

const userScorePara = document.querySelector("#user_score");
const compScorePara = document.querySelector("#computer_score");

const genComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];    // put in array 
    const randIdx = Math.floor(Math.random()*3);     // generate random no upto 3
    return options[randIdx];                       // generated no is now index of options
}

const drawGame = () => {
    
    msg.innerText = "Game is Draw Play Again!";
     msg.style.backgroundColor = "black";
};

const showWinner = (userWin , userChoice , compChoice) => {
    if(userWin){
      userScore++;
      userScorePara.innerText = userScore;
       msg.innerText = `You Win Your ${userChoice} beats ${compChoice}`; // string interpolation
       msg.style.backgroundColor = "green";
       
    }
    else{
       computerScore++;
       compScorePara.innerText = computerScore;
       msg.innerText = `You lost Computer's ${compChoice} beats ${userChoice}`;
       msg.style.backgroundColor = "red";
    }
};

const playGame = (userChoice) => {
    //console.log("user choice is:", userChoice);
    const compChoice = genComputerChoice();
    //console.log("Comp choice is:", compChoice);

    if ( userChoice === compChoice){
        drawGame();
    }
            else{
          let userWin = true;
          if( userChoice === "rock"){
                                        /* compChoice is either paper or scissors,
                                                  winner    r+p-->p , r+s-->r  , p+s-->s  */
                                // ternary statement   condition ? trueValue : falseValue
           userWin = compChoice === "paper" ? false : true;
          }
          else if( userChoice === "paper"){
        userWin = compChoice === "rock" ? true : false;       
       }
       else{
        // now user has scissor 
        userWin = compChoice === "paper" ? true : false;
       }
       showWinner(userWin ,userChoice, compChoice);
            }
        
    };


choices.forEach((choice) => {                     // user choice   
    
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


    restart.addEventListener("click", () => {
     userScore=0;
     userScorePara.innerText = userScore;
     computerScore=0;
     compScorePara.innerText = computerScore;

    });
