let unlock = parseInt(localStorage.getItem("unlock")) || 1;
let playerName = localStorage.getItem("player") || "Player";

// Display welcome message
document.getElementById("welcome").innerHTML = `Welcome, <strong>${playerName}</strong>! You have unlocked up to Level ${unlock}`;

// Generate level buttons
let div = document.getElementById("levels");

for(let i = 0; i < puzzles.length; i++) {
    let levelBtn = document.createElement("div");
    levelBtn.className = "level-card";
    
    const puzzle = puzzles[i];
    const isUnlocked = (i + 1) <= unlock;
    
    // Difficulty color
    let difficultyClass = puzzle.difficulty.toLowerCase();
    
    levelBtn.innerHTML = `
        <div class="level-number">Level ${i + 1}</div>
        <div class="level-difficulty ${difficultyClass}">${puzzle.difficulty}</div>
        <div class="level-category">${puzzle.category}</div>
        <div class="level-question">${puzzle.q.substring(0, 50)}...</div>
        ${isUnlocked ? '<div class="unlocked-badge">✓ Unlocked</div>' : '<div class="locked-badge">🔒 Locked</div>'}
    `;
    
    if(isUnlocked) {
        levelBtn.style.cursor = "pointer";
        levelBtn.onclick = function() {
            localStorage.setItem("level", i);
            window.location = "game.html";
        }
    } else {
        levelBtn.classList.add("locked");
    }
    
    div.appendChild(levelBtn);
}

// Display stats
let scores = JSON.parse(localStorage.getItem("scores")) || [];
if(scores.length > 0) {
    let totalScore = scores.reduce((sum, s) => sum + s.score, 0);
    let avgScore = Math.round(totalScore / scores.length);
    let totalTime = scores.reduce((sum, s) => sum + s.time, 0);
    
    document.getElementById("stats").innerHTML = `
        <div class="stat-box">
            <div class="stat-label">Levels Completed</div>
            <div class="stat-value">${scores.length}/${puzzles.length}</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Average Score</div>
            <div class="stat-value">${avgScore}%</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Total Time</div>
            <div class="stat-value">${totalTime}s</div>
        </div>
    `;
}