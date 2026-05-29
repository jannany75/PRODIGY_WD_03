const board = document.getElementById("board");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

const cells = document.querySelectorAll(".cell");

let currentPlayer = "X";
let gameActive = true;

let gameState = [
    "", "", "",
    "", "", "",
    "", "", ""
];

const xImage =
"https://cdn-icons-png.flaticon.com/512/1828/1828665.png";

const oImage =
"https://cdn-icons-png.flaticon.com/512/1828/1828640.png";

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function handleCellClick(e){

    const clickedCell = e.target;
    const index = clickedCell.dataset.index;

    if(gameState[index] !== "" || !gameActive)
        return;

    gameState[index] = currentPlayer;

    const img = document.createElement("img");

    img.src =
    currentPlayer === "X"
    ? xImage
    : oImage;

    clickedCell.appendChild(img);

    checkWinner();
}

function checkWinner(){

    let roundWon = false;

    for(let condition of winningConditions){

        const a = gameState[condition[0]];
        const b = gameState[condition[1]];
        const c = gameState[condition[2]];

        if(a === "" || b === "" || c === "")
            continue;

        if(a === b && b === c){

            roundWon = true;

            condition.forEach(index=>{
                cells[index].classList.add("win");
            });

            break;
        }
    }

    if(roundWon){
        statusText.textContent =
        `Player ${currentPlayer} Wins 🎉`;
        gameActive = false;
        return;
    }

    if(!gameState.includes("")){
        statusText.textContent =
        "Match Draw 🤝";
        gameActive = false;
        return;
    }

    currentPlayer =
    currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
    `Player ${currentPlayer}'s Turn`;
}

function restartGame(){

    gameState =
    ["","","","","","","","",""];

    gameActive = true;
    currentPlayer = "X";

    statusText.textContent =
    "Player X's Turn";

    cells.forEach(cell=>{
        cell.innerHTML = "";
        cell.classList.remove("win");
    });
}

cells.forEach(cell=>{
    cell.addEventListener(
        "click",
        handleCellClick
    );
});

restartBtn.addEventListener(
    "click",
    restartGame
);s