let board = ["", "", "", "", "", "", "", "", ""];
let visitorScore = 0;
let ashScore = 0;
let currentPlayer = ""; 
let gameActive = false;

function startGame(firstPlayer) {
    board = ["", "", "", "", "", "", "", "", ""];
    document.querySelectorAll('.cell').forEach(cell => cell.innerText = "");
    
    
    document.getElementById('setup-buttons').classList.add('hidden');
    document.getElementById('reset-btn').classList.add('hidden'); // Ensure reset is hidden
    document.getElementById('board').classList.remove('hidden');
    
    gameActive = true;

    if (firstPlayer === 'visitor') {
        currentPlayer = "X";
        document.getElementById('game-status').innerText = "Visitor's Turn (X)";
    } else {
        currentPlayer = "O";
        document.getElementById('game-status').innerText = "Ash is thinking...";
        setTimeout(ashMove, 500);
    }
}

function makeMove(index) {
    if (board[index] === "" && gameActive && currentPlayer === "X") {
        board[index] = "X";
        document.getElementsByClassName('cell')[index].innerText = "X";
        checkResult();
        if (gameActive) {
            currentPlayer = "O";
            document.getElementById('game-status').innerText = "Ash is thinking...";
            setTimeout(ashMove, 800);
        }
    }
}

function findBestMove(symbol) {
    const winConditions = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let condition of winConditions) {
        let values = condition.map(index => board[index]);
        if (values.filter(v => v === symbol).length === 2 && values.includes("")) {
            return condition[values.indexOf("")];
        }
    }
    return null;
}

function ashMove() {
    if (!gameActive) return;
    let move = findBestMove("O") || findBestMove("X");
    if (move === null && board[4] === "") move = 4;
    if (move === null) move = [0,2,6,8].filter(i => board[i] === "")[0];
    if (move === undefined) move = board.findIndex(val => val === "");

    if (move !== null && move !== -1) {
        board[move] = "O";
        document.getElementsByClassName('cell')[move].innerText = "O";
        checkResult();
        if (gameActive) {
            currentPlayer = "X";
            document.getElementById('game-status').innerText = "Visitor's Turn (X)";
        }
    }
}

function checkResult() {
    const winConditions = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    let roundWon = false;
    for (let condition of winConditions) {
        if (board[condition[0]] !== "" && board[condition[0]] === board[condition[1]] && board[condition[0]] === board[condition[2]]) {
            roundWon = true; break;
        }
    }
    
    if (roundWon) {
        document.getElementById('game-status').innerText = currentPlayer === "X" ? "Visitor Wins!" : "Ash Wins!";
        currentPlayer === "X" ? visitorScore++ : ashScore++;
        updateScore();
        gameActive = false;
        showResetButton();
    } else if (!board.includes("")) {
        document.getElementById('game-status').innerText = "It's a Draw!";
        gameActive = false;
        showResetButton();
    }
}

function updateScore() {
    document.getElementById('visitor-score').innerText = visitorScore;
    document.getElementById('ash-score').innerText = ashScore;
}

function showResetButton() {
    document.getElementById('reset-btn').classList.remove('hidden');
}

function resetBoard() {
    // Show Menu, Hide Board, Hide Reset Button
    document.getElementById('setup-buttons').classList.remove('hidden');
    document.getElementById('board').classList.add('hidden');
    document.getElementById('reset-btn').classList.add('hidden');
    
    document.getElementById('game-status').innerText = "Ready to Challenge me?";
    gameActive = false;
}