let boxes=document.querySelectorAll(".Boxes");
let Resetbtn=document.getElementById("reset-game");
const overrideStyle = document.createElement("style");
let turnX=true;
let isGameOver=false;
const WinPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
boxes.forEach(box => {
    box.addEventListener("click", () => {
        if(isGameOver || box.innerText !== ""||!turnX) return ;
        if(turnX){
            box.innerText='X';
            box.style.color="#ff3333";
            turnX=false;
        box.disabled=true;
        checkWinner();
        saveBoardState();
        if (!isGameOver) {
                computerTurn();
            }
        }
    });
});
const checkWinner=()=>{
    for(let pattern of WinPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                isGameOver = true;
                disableBoxes();
                if(pos1Val === 'X'){
                    let Userscore = document.getElementById("user-score");
                    let newScore = Number(Userscore.innerText) + 1;
                    Userscore.innerText = newScore;
                    localStorage.setItem("userscore", newScore);
                    pattern.forEach(index => {
                    boxes[index].style.animation = "winPulsered 1.5s infinite ease-in-out";
                });
                } else if(pos1Val === 'O'){
                    let Compscore = document.getElementById("comp-score");
                    let newScore = Number(Compscore.innerText) + 1;
                    Compscore.innerText = newScore;
                    localStorage.setItem("compscore", newScore);
                    pattern.forEach(index => {
                    boxes[index].style.animation = "winPulseblue 1.5s infinite ease-in-out";
                });  
                }
                Resetbutton();
                
                return;
            }
        }
    }
    const allFilled = Array.from(boxes).every(box => box.innerText !== "");
    if (allFilled && !isGameOver) {
        console.log("Draw!");
        isGameOver = true;
        disableBoxes();
        let DrawScore = document.getElementById("draw-score");
        let newScore = Number(DrawScore.innerText) + 1;
        DrawScore.innerText = newScore;
        localStorage.setItem("drawscore", newScore);
        Resetbutton();
    }
};
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
window.addEventListener("DOMContentLoaded",()=>{
    let UserScore=document.getElementById("user-score");
    let CompScore=document.getElementById("comp-score");
    let DrawScore=document.getElementById("draw-score");
    UserScore.innerText = localStorage.getItem("userscore") || "0";
    CompScore.innerText = localStorage.getItem("compscore") || "0";
    DrawScore.innerText = localStorage.getItem("drawscore") || "0";
});
const computerTurn=()=>{
     // Find empty buttons
    const emptyBoxes = Array.from(boxes).filter(box => box.innerText === "");
    if (emptyBoxes.length === 0) return;
    // Pick a random one
    const randomBox = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
    setTimeout(() => {
        if (isGameOver) return; // Don't move if game ended during timeout
        randomBox.innerText = 'O';
        randomBox.style.color = "#00ffcc";
        randomBox.disabled = true; // Disable the computer's chosen button
        turnX = true;
        checkWinner();
        saveBoardState();
    },100);
}
const Resetbutton=()=>{
    if(isGameOver===true){
        overrideStyle.textContent =`
            #reset-game{
            display: flex !important;
            height:45px;
            width: 140px;
            color: #ffffff;
            background-color:#0d0f4d;
            align-items: center;
            justify-content: center;
            margin-top: 20px;
            border: none;
            border-radius: 25px;
            animation: buttonPop 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            transition: background-color 0.2s, transform 0.1s;
            }
            #reset-game:hover {
                background-color: #161966;
                box-shadow: 0 0 10px #ffffff;
            }
            #reset-game:active {
                transform: scale(0.95);
            }
        `;
        document.head.appendChild(overrideStyle);
    }
}
Resetbtn.addEventListener("click", () => {
    // 1. Clear text and re-enable every box
    boxes.forEach(box => {
        box.innerText = "";
        box.disabled = false;
        box.style.color = ""; // Clears injected color styles
        box.style.animation="";
        box.style.backgroundColor = ""; 
    });

    // 2. Reset the game state flags
    turnX = true;
    isGameOver = false;
    document.getElementById("user-score").innerText = "0";
    document.getElementById("comp-score").innerText = "0";
    document.getElementById("draw-score").innerText = "0";
    localStorage.removeItem("ticTacToeBoard");
    localStorage.removeItem("ticTacToeTurnX");
    localStorage.removeItem("ticTacToeGameOver");
    // 3. Hide the reset button again by overriding its display back to none
    overrideStyle.textContent = `
        #reset-game {
            display: none !important;
        }
    `;
});

const globalAnimations = document.createElement("style");
globalAnimations.textContent = `
    /* Animation for X and O popping into view */
    @keyframes markPop {
        0% { transform: scale(0); opacity: 0; }
        60% { transform: scale(1.2); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    /* Neon pulsing glow for winning grid slots */
    @keyframes winPulsered {
        0% { box-shadow: 0 0 5px #ffffff, inset 0 0 5px #ffffff; }
        50% { box-shadow: 0 0 20px #ff0000b4, inset 0 0 15px #ff0000; background-color: #1a2280 !important; }
        100% { box-shadow: 0 0 5px #ffffff, inset 0 0 5px #ffffff; }
    }
    @keyframes winPulseblue {
        0% { box-shadow: 0 0 5px #ffffff, inset 0 0 5px #ffffff; }
        50% { box-shadow: 0 0 20px #00ffcc, inset 0 0 15px #00ffcc; background-color: #1a2280 !important; }
        100% { box-shadow: 0 0 5px #ffffff, inset 0 0 5px #ffffff; }
    }

    /* Animation to bounce the reset button on screen */
    @keyframes buttonPop {
        0% { transform: scale(0); opacity: 0; }
        70% { transform: scale(1.1); }
        100% { transform: scale(1); opacity: 1; }
    }

    .Boxes {
        transition: transform 0.2s ease, background-color 0.2s ease;
    }

    .Boxes:hover:not(:disabled) {
        transform: scale(1.05);
        background-color: #161966;
    }
`;
document.head.appendChild(globalAnimations);
// SAVE BOARD FUNCTION: Converts the grid marks to an array and saves to storage
const saveBoardState = () => {
    const boardState = Array.from(boxes).map(box => box.innerText);
    localStorage.setItem("ticTacToeBoard", JSON.stringify(boardState));
    localStorage.setItem("ticTacToeTurnX", turnX);
    localStorage.setItem("ticTacToeGameOver", isGameOver);
};
const PlayagainBtn = document.getElementById("play-again");
const Startnewround=()=>{
    boxes.forEach(box=>{
        box.innerText="";
        box.disabled=false;
        box.style.color = ""; 
        box.style.animation = "";
        box.style.backgroundColor = ""; 
    });
    turnX=true;
    isGameOver=false;
    //Update localStorage board state data to an empty array
    localStorage.removeItem("ticTacToeBoard");
    localStorage.removeItem("ticTacToeTurnX");
    localStorage.removeItem("ticTacToeGameOver");
     overrideStyle.textContent = `
        #reset-game {
            display: none !important;
        }
    `;

};
if(PlayagainBtn){
    PlayagainBtn.addEventListener("click",Startnewround);
}