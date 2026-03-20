document.addEventListener('DOMContentLoaded', function() {
    displaySummary();
});

function displaySummary() {
    const playerName = localStorage.getItem("player") || "Player";
    const scores = JSON.parse(localStorage.getItem("scores")) || [];

    document.getElementById("player-name").innerHTML = `${playerName}`;

    if(scores.length === 0) {
        document.getElementById("feedback").innerHTML = "<p>No levels completed yet.</p>";
        return;
    }

    // Calculate stats
    const totalLevels = puzzles.length;
    const completedLevels = scores.length;
    const totalScore = scores.reduce((sum, s) => sum + s.score, 0);
    const avgScore = Math.round(totalScore / scores.length);
    const totalTime = scores.reduce((sum, s) => sum + s.time, 0);
    const perfectCount = scores.filter(s => s.score === 100).length;

    // Display stats
    document.getElementById("levels-completed").innerHTML = `${completedLevels}/${totalLevels}`;
    document.getElementById("avg-score").innerHTML = `${avgScore}%`;
    document.getElementById("total-time").innerHTML = formatTime(totalTime);
    document.getElementById("perfect-count").innerHTML = perfectCount;

    // Generate feedback message
    let feedback = '';
    let feedbackEmoji = '';
    
    if(avgScore >= 90) {
        feedback = 'You absolutely crushed it! SQL master mode unlocked! 🔥';
        feedbackEmoji = '⭐';
    } else if(avgScore >= 80) {
        feedback = 'Excellent work! Your SQL skills are really solid!';
        feedbackEmoji = '🌟';
    } else if(avgScore >= 70) {
        feedback = 'Great job! You\'re getting the hang of SQL!';
        feedbackEmoji = '👍';
    } else if(avgScore >= 60) {
        feedback = 'Good effort! Keep practicing and you\'ll get better!';
        feedbackEmoji = '💪';
    } else {
        feedback = 'Nice try! Review the concepts and give it another shot!';
        feedbackEmoji = '🎯';
    }
    
    document.getElementById("feedback").innerHTML = `
        <div class="achievement-message">
            <span class="emoji">${feedbackEmoji}</span>
            <p>${feedback}</p>
        </div>
    `;
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if(minutes > 0) {
        return `${minutes}m ${secs}s`;
    }
    return `${secs}s`;
}

function retryGame() {
    localStorage.setItem("unlock", 1);
    localStorage.setItem("level", 0);
    localStorage.setItem("scores", JSON.stringify([]));
    window.location = "levels.html";
}

function goToHome() {
    localStorage.clear();
    window.location = "index.html";
}


