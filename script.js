const X_CLASS = 'x';
const O_CLASS = 'o';
const WINNING_COMBINATIONS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const cellElements = document.querySelectorAll('[data-index]');
const board = document.getElementById('gameBoard');
const turnIndicator = document.getElementById('currentPlayer');
const resetBtn = document.getElementById('resetBtn');
const newGameBtn = document.getElementById('newGameBtn');
const modal = document.getElementById('gameOverModal');
const winnerText = document.getElementById('winnerText');

let circleTurn;

startGame();

resetBtn.addEventListener('click', startGame);
newGameBtn.addEventListener('click', startGame);

function startGame() {
    circleTurn = false;
    cellElements.forEach(cell => {
        cell.classList.remove(X_CLASS);
        cell.classList.remove(O_CLASS);
        cell.classList.remove('winner');
        cell.classList.remove('pop-in');
        cell.textContent = '';
        cell.removeEventListener('click', handleClick);
        cell.addEventListener('click', handleClick, { once: true });
    });
    setBoardHoverClass();
    modal.classList.add('hidden');
    updateTurnIndicator();
}

function handleClick(e) {
    const cell = e.target;
    const currentClass = circleTurn ? O_CLASS : X_CLASS;
    
    // Place Mark
    placeMark(cell, currentClass);

    // Check Win
    if (checkWin(currentClass)) {
        endGame(false);
    } else if (isDraw()) {
        endGame(true);
    } else {
        // Swap Turns
        swapTurns();
        setBoardHoverClass();
        updateTurnIndicator();
    }
}

function placeMark(cell, currentClass) {
    cell.classList.add(currentClass);
    cell.classList.add('pop-in');
    cell.textContent = currentClass === X_CLASS ? 'X' : 'O';
}

function swapTurns() {
    circleTurn = !circleTurn;
}

function setBoardHoverClass() {
    board.classList.remove(X_CLASS);
    board.classList.remove(O_CLASS);
    if (circleTurn) {
        board.classList.add(O_CLASS);
    } else {
        board.classList.add(X_CLASS);
    }
}

function updateTurnIndicator() {
    turnIndicator.innerText = circleTurn ? 'O' : 'X';
    turnIndicator.className = circleTurn ? 'player-o' : 'player-x';
}

function checkWin(currentClass) {
    return WINNING_COMBINATIONS.some(combination => {
        return combination.every(index => {
            return cellElements[index].classList.contains(currentClass);
        });
    });
}

function isDraw() {
    return [...cellElements].every(cell => {
        return cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS);
    });
}

function endGame(draw) {
    if (draw) {
        winnerText.innerText = 'Draw!';
    } else {
        winnerText.innerText = `${circleTurn ? "Player O" : "Player X"} Wins!`;
        highlightWinningCells();
    }
    setTimeout(() => {
        modal.classList.remove('hidden');
    }, 500); // Small delay to see the winning move
}

function highlightWinningCells() {
    const currentClass = circleTurn ? O_CLASS : X_CLASS;
    WINNING_COMBINATIONS.forEach(combination => {
        const isWinningCombo = combination.every(index => {
            return cellElements[index].classList.contains(currentClass);
        });
        
        if (isWinningCombo) {
            combination.forEach(index => {
                cellElements[index].classList.add('winner');
            });
        }
    });
}
