// ========================================
// Game State Management
// ========================================
const gameState = {
    board: ['', '', '', '', '', '', '', '', ''],
    currentPlayer: 'X',
    isGameActive: true,
    scores: {
        X: 0,
        O: 0,
        ties: 0
    }
};

// ========================================
// Winning Combinations
// ========================================
const winningCombinations = [
    [0, 1, 2], // Top row
    [3, 4, 5], // Middle row
    [6, 7, 8], // Bottom row
    [0, 3, 6], // Left column
    [1, 4, 7], // Middle column
    [2, 5, 8], // Right column
    [0, 4, 8], // Diagonal top-left to bottom-right
    [2, 4, 6]  // Diagonal top-right to bottom-left
];

// ========================================
// DOM Elements
// ========================================
const cells = document.querySelectorAll('.cell');
const resetBtn = document.getElementById('resetBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const turnIndicator = document.getElementById('turnIndicator');
const currentPlayerSpan = document.querySelector('.current-player');
const resultModal = document.getElementById('resultModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalIcon = document.getElementById('modalIcon');
const scoreXElement = document.getElementById('scoreX');
const scoreOElement = document.getElementById('scoreO');
const scoreTiesElement = document.getElementById('scoreTies');

// ========================================
// Initialize Game
// ========================================
function initGame() {
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(index));
    });
    
    resetBtn.addEventListener('click', resetGame);
    playAgainBtn.addEventListener('click', () => {
        closeModal();
        resetGame();
    });
    
    updateScoreboard();
}

// ========================================
// Handle Cell Click
// ========================================
function handleCellClick(index) {
    // Prevent action if game is not active or cell is already taken
    if (!gameState.isGameActive || gameState.board[index] !== '') {
        return;
    }
    
    // Update game state
    gameState.board[index] = gameState.currentPlayer;
    
    // Update UI
    const cell = cells[index];
    cell.textContent = gameState.currentPlayer;
    cell.classList.add('taken', gameState.currentPlayer.toLowerCase());
    
    // Check for win or draw
    if (checkWin()) {
        handleWin();
        return;
    }
    
    if (checkDraw()) {
        handleDraw();
        return;
    }
    
    // Switch player
    switchPlayer();
}

// ========================================
// Check for Win
// ========================================
function checkWin() {
    return winningCombinations.some(combination => {
        const [a, b, c] = combination;
        if (
            gameState.board[a] !== '' &&
            gameState.board[a] === gameState.board[b] &&
            gameState.board[a] === gameState.board[c]
        ) {
            // Highlight winning cells
            highlightWinningCells([a, b, c]);
            return true;
        }
        return false;
    });
}

// ========================================
// Check for Draw
// ========================================
function checkDraw() {
    return gameState.board.every(cell => cell !== '');
}

// ========================================
// Highlight Winning Cells
// ========================================
function highlightWinningCells(indices) {
    indices.forEach(index => {
        cells[index].classList.add('winning');
    });
}

// ========================================
// Handle Win
// ========================================
function handleWin() {
    gameState.isGameActive = false;
    gameState.scores[gameState.currentPlayer]++;
    updateScoreboard();
    
    setTimeout(() => {
        showModal(
            `Player ${gameState.currentPlayer} Wins!`,
            'Congratulations on your victory!',
            '🎉'
        );
    }, 800);
}

// ========================================
// Handle Draw
// ========================================
function handleDraw() {
    gameState.isGameActive = false;
    gameState.scores.ties++;
    updateScoreboard();
    
    setTimeout(() => {
        showModal(
            "It's a Draw!",
            'Well played! Try again for a winner.',
            '🤝'
        );
    }, 500);
}

// ========================================
// Switch Player
// ========================================
function switchPlayer() {
    gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
    updateTurnIndicator();
}

// ========================================
// Update Turn Indicator
// ========================================
function updateTurnIndicator() {
    currentPlayerSpan.textContent = gameState.currentPlayer;
    
    // Add pulse animation for visual feedback
    currentPlayerSpan.style.animation = 'none';
    setTimeout(() => {
        currentPlayerSpan.style.animation = 'pulse 2s ease-in-out infinite';
    }, 10);
}

// ========================================
// Update Scoreboard
// ========================================
function updateScoreboard() {
    scoreXElement.textContent = gameState.scores.X;
    scoreOElement.textContent = gameState.scores.O;
    scoreTiesElement.textContent = gameState.scores.ties;
}

// ========================================
// Show Modal
// ========================================
function showModal(title, message, icon) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modalIcon.textContent = icon;
    resultModal.classList.add('show');
}

// ========================================
// Close Modal
// ========================================
function closeModal() {
    resultModal.classList.remove('show');
}

// ========================================
// Reset Game
// ========================================
function resetGame() {
    // Reset game state
    gameState.board = ['', '', '', '', '', '', '', '', ''];
    gameState.currentPlayer = 'X';
    gameState.isGameActive = true;
    
    // Reset UI
    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'x', 'o', 'winning');
    });
    
    // Update turn indicator
    updateTurnIndicator();
}

// ========================================
// Initialize on Load
// ========================================
document.addEventListener('DOMContentLoaded', initGame);

// ========================================
// Keyboard Support (Enhancement)
// ========================================
document.addEventListener('keydown', (e) => {
    // Press 'R' to reset
    if (e.key.toLowerCase() === 'r') {
        resetGame();
        closeModal();
    }
    
    // Press 'Escape' to close modal
    if (e.key === 'Escape') {
        closeModal();
    }
    
    // Number keys 1-9 to select cells (if game is active)
    const num = parseInt(e.key);
    if (num >= 1 && num <= 9 && gameState.isGameActive) {
        handleCellClick(num - 1);
    }
});
