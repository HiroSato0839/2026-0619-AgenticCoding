// Game state
let gameState = {
    towers: [[], [], []],
    moves: 0,
    difficulty: 4,
    draggedRing: null,
    draggedFromTower: null,
    hintCount: 0,
    currentDifficulty: 'normal'
};

// Initialize game
function initGame() {
    // Clear towers
    gameState.towers = [[], [], []];
    gameState.moves = 0;
    gameState.hintCount = 0;
    gameState.draggedRing = null;
    gameState.draggedFromTower = null;

    // Set difficulty
    const difficulty = document.getElementById('difficulty').value;
    if (difficulty === 'easy') {
        gameState.difficulty = 3;
        gameState.currentDifficulty = 'easy';
    } else if (difficulty === 'normal') {
        gameState.difficulty = 4;
        gameState.currentDifficulty = 'normal';
    } else if (difficulty === 'hard') {
        gameState.difficulty = 5;
        gameState.currentDifficulty = 'hard';
    }

    // Initialize towers with rings
    for (let i = gameState.difficulty; i >= 1; i--) {
        gameState.towers[0].push(i);
    }

    // Clear message
    clearMessage();
    hideCongratulationes();

    // Render
    render();
}

// Render game
function render() {
    // Clear all rings
    for (let i = 0; i < 3; i++) {
        document.getElementById(`rings-${i}`).innerHTML = '';
    }

    // Render rings
    for (let towerIndex = 0; towerIndex < 3; towerIndex++) {
        const tower = gameState.towers[towerIndex];
        const container = document.getElementById(`rings-${towerIndex}`);

        for (let i = 0; i < tower.length; i++) {
            const ringSize = tower[i];
            const ring = createRingElement(ringSize, towerIndex);
            container.appendChild(ring);
        }
    }

    // Update moves
    document.getElementById('moves').textContent = gameState.moves;
}

// Create ring element
function createRingElement(size, towerIndex) {
    const ring = document.createElement('div');
    ring.className = `ring ring-size-${size}`;
    ring.draggable = true;
    ring.textContent = size;
    ring.dataset.size = size;
    ring.dataset.tower = towerIndex;

    ring.addEventListener('dragstart', (e) => {
        dragStart(e, towerIndex, size);
    });

    ring.addEventListener('dragend', dragEnd);

    return ring;
}

// Drag start
function dragStart(e, towerIndex, size) {
    // Check if this is the top ring
    const tower = gameState.towers[towerIndex];
    if (tower[tower.length - 1] !== size) {
        e.preventDefault();
        showMessage('一番上のリングだけ動かせます!');
        return;
    }

    gameState.draggedRing = size;
    gameState.draggedFromTower = towerIndex;
    e.target.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

// Drag end
function dragEnd(e) {
    e.target.classList.remove('dragging');
}

// Allow drop
function allowDrop(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

// Drop
function drop(e) {
    e.preventDefault();

    if (gameState.draggedRing === null || gameState.draggedFromTower === null) {
        return;
    }

    const targetTowerIndex = parseInt(e.currentTarget.id.split('-')[1]);

    // Check if move is valid
    if (targetTowerIndex === gameState.draggedFromTower) {
        showMessage('同じタワーです。別のタワーに移動してください!');
        return;
    }

    const targetTower = gameState.towers[targetTowerIndex];
    if (targetTower.length > 0 && targetTower[targetTower.length - 1] < gameState.draggedRing) {
        showMessage('小さいリングの上に大きいリングは置けません!');
        return;
    }

    // Move ring
    const sourceTower = gameState.towers[gameState.draggedFromTower];
    sourceTower.pop();
    targetTower.push(gameState.draggedRing);

    gameState.moves++;
    gameState.draggedRing = null;
    gameState.draggedFromTower = null;

    // Clear message
    clearMessage();

    // Render
    render();

    // Check if game is won
    if (checkWin()) {
        showCongratulations();
    }
}

// Check win condition
function checkWin() {
    // Goal: all rings in tower 2
    if (gameState.towers[2].length === gameState.difficulty) {
        return true;
    }
    return false;
}

// Show message
function showMessage(text) {
    const messageEl = document.getElementById('message');
    messageEl.textContent = text;
    messageEl.classList.remove('success');
}

// Clear message
function clearMessage() {
    const messageEl = document.getElementById('message');
    messageEl.textContent = '';
}

// Show congratulations
function showCongratulations() {
    const congratEl = document.getElementById('congratulations');
    congratEl.classList.remove('hidden');

    const minMoves = Math.pow(2, gameState.difficulty) - 1;
    const congratText = document.getElementById('congratulations-text');

    let message = '';
    if (gameState.moves === minMoves) {
        message = `完璧です!移動回数: ${gameState.moves}回 🌟`;
    } else if (gameState.moves <= minMoves + 5) {
        message = `すばらしい!移動回数: ${gameState.moves}回 (最小: ${minMoves}回)`;
    } else {
        message = `クリア!移動回数: ${gameState.moves}回 (最小: ${minMoves}回)
        もっと少ない回数でクリアできるかな?`;
    }

    congratText.textContent = message;

    // Save score to localStorage
    saveScore(gameState.currentDifficulty, gameState.moves);

    // Update ranking display
    showRankingByDifficulty(gameState.currentDifficulty);
}

// Hide congratulations
function hideCongratulationes() {
    const congratEl = document.getElementById('congratulations');
    congratEl.classList.add('hidden');
}

// Reset game
function resetGame() {
    hideCongratulationes();
    initGame();
}

// Change difficulty
function changeDifficulty(value) {
    resetGame();
}

// Show hint
function showHint() {
    gameState.hintCount++;
    const minMoves = Math.pow(2, gameState.difficulty) - 1;

    // Loop through hints (1-5, then back to 1)
    const hintLevel = ((gameState.hintCount - 1) % 5) + 1;

    let hint = '';

    if (hintLevel === 1) {
        // First hint: Basic information
        hint = `💡 ヒント1: 最少移動回数は ${minMoves} 回です。`;
    } else if (hintLevel === 2) {
        // Second hint: Strategy
        hint = '💡 ヒント2: 小さいリングから順に動かすことが大切です。';
    } else if (hintLevel === 3) {
        // Third hint: Detailed strategy
        hint = '💡 ヒント3: スタートから中間に最小限のリングを移動させて、一番大きいリングをゴールに移動させてください。';
    } else if (hintLevel === 4) {
        // Fourth hint: More specific
        const topRingTower0 = gameState.towers[0].length > 0 ? gameState.towers[0][gameState.towers[0].length - 1] : null;
        
        if (topRingTower0) {
            hint = `💡 ヒント4: 今、スタートの一番上は ${topRingTower0} 番。中間か別のタワーに移動させてみてください。`;
        } else {
            hint = `💡 ヒント4: スタートのリングをすべて別のタワーに移動させたら、一番大きいリングをゴールに移動させてください。`;
        }
    } else if (hintLevel === 5) {
        // Fifth hint: Encouragement
        hint = `💡 ヒント5: 頑張ってください!もう少しです! 🌟`;
    }

    showMessage(hint);
}

// LocalStorage functions for ranking
function saveScore(difficulty, moves) {
    // Get existing scores
    let scores = JSON.parse(localStorage.getItem('hanoi_scores') || '{}');
    
    if (!scores[difficulty]) {
        scores[difficulty] = [];
    }

    // Add new score
    const now = new Date();
    const dateStr = now.toLocaleString('ja-JP');
    
    scores[difficulty].push({
        moves: moves,
        date: dateStr,
        timestamp: now.getTime()
    });

    // Sort by moves (ascending)
    scores[difficulty].sort((a, b) => a.moves - b.moves);

    // Keep only top 10
    if (scores[difficulty].length > 10) {
        scores[difficulty] = scores[difficulty].slice(0, 10);
    }

    // Save to localStorage
    localStorage.setItem('hanoi_scores', JSON.stringify(scores));
}

function getRanking(difficulty) {
    const scores = JSON.parse(localStorage.getItem('hanoi_scores') || '{}');
    return scores[difficulty] || [];
}

function showRankingByDifficulty(difficulty) {
    // Update active tab
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target?.classList.add('active');

    // Get ranking data
    const ranking = getRanking(difficulty);
    const rankingList = document.getElementById('ranking-list');

    if (ranking.length === 0) {
        rankingList.innerHTML = '<div class="ranking-empty">まだ記録がありません。ゲームをクリアしてランキングに登録しましょう!</div>';
        return;
    }

    let html = '';
    ranking.forEach((item, index) => {
        const rank = index + 1;
        let rankClass = '';
        let rankSymbol = rank;

        if (rank === 1) {
            rankClass = 'gold';
            rankSymbol = '🥇';
        } else if (rank === 2) {
            rankClass = 'silver';
            rankSymbol = '🥈';
        } else if (rank === 3) {
            rankClass = 'bronze';
            rankSymbol = '🥉';
        }

        html += `
            <div class="ranking-item">
                <div class="ranking-rank ${rankClass}">${rankSymbol}</div>
                <div class="ranking-info">
                    <div class="ranking-moves">${item.moves} 回</div>
                    <div class="ranking-date">${item.date}</div>
                </div>
            </div>
        `;
    });

    rankingList.innerHTML = html;
}

function clearRanking() {
    if (confirm('本当にランキングを削除しますか?')) {
        localStorage.removeItem('hanoi_scores');
        showRankingByDifficulty('normal');
        showMessage('✅ ランキングを削除しました。');
    }
}

function showRankingTab(difficulty) {
    // Update active tab
    document.querySelectorAll('.ranking-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');

    // Show ranking for this difficulty
    showRankingByDifficulty(difficulty);
}

// Start game on load
window.addEventListener('DOMContentLoaded', () => {
    initGame();
    showRankingByDifficulty('normal');
});
