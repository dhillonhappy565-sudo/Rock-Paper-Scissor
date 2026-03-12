let userScore=0;
let compScore=0;
const choices=document.querySelectorAll('.choice');
const msg=document.getElementById('msg');
const usersc=document.querySelector("#user-score");
const compsc=document.querySelector("#comp-score");

const genCompChoice=()=>{
    const options=['rock','paper','scissor'];
    const randomNum=Math.floor(Math.random()*3)
    return options[randomNum]
}

const drawGame=()=>{
    console.log("It's a draw");
    msg.innerText=("It's a Draw!, Play again.");
    msg.style.backgroundColor="#081b31";
}
const winGame=(userChoice, compChoice)=>{
    console.log("User wins");
    userScore++;
    usersc.innerText=userScore;
    msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor="green";
    
}
const loseGame=(compChoice, userChoice)=>{
    console.log("Computer wins");
    compScore++;
    compsc.innerText=compScore;
    msg.innerText=`You Lose! ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor="red";
   
}

const playGame=(userChoice)=>{
    console.log("user choice = ",userChoice);
    const compChoice=genCompChoice();
    console.log("comp choice = ",compChoice);
    if(userChoice===compChoice){
        drawGame()
    }
    else if(userChoice==='rock' && compChoice==='scissor' || userChoice==='paper' && compChoice==='rock' || userChoice==='scissor' && compChoice==='paper'){
        winGame(userChoice, compChoice)
    }
    else{
        loseGame(compChoice, userChoice)
    }
}

choices.forEach((choice)=>{
    choice.addEventListener('click',()=>{
        const userChoice=choice.id;
        playGame(userChoice)
    })
})