let level = parseInt(localStorage.getItem("level")) || 0;
let currentScore = 0;
let hintsUsed = 0;
let startTime = Date.now();

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
  updateDisplay();
  setupEventListeners();
  updateProgress();
});

function updateProgress() {
  const progress = ((level) / puzzles.length) * 100;
  document.getElementById("progress").style.width = progress + "%";
}

function updateDisplay() {
  const puzzle = puzzles[level];
  
  document.getElementById("level").innerHTML = 
    `Level ${level + 1} <span class="difficulty ${puzzle.difficulty}">${puzzle.difficulty}</span> - ${puzzle.category}`;
  document.getElementById("question").innerHTML = puzzle.q;
  document.getElementById("hint-text").innerHTML = puzzle.hint;
  document.getElementById("explanation-text").innerHTML = "";
  document.getElementById("ans").value = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").className = "";
  hintsUsed = 0;
  document.getElementById("hint-btn").disabled = false;
  startTime = Date.now();
}

function setupEventListeners() {
  // Submit on Enter key
  document.getElementById("ans").addEventListener('keypress', function(e) {
    if(e.key === 'Enter' && e.ctrlKey) {
      check();
    }
  });
}

function normalizeSQL(sql) {
  // Remove extra spaces, newlines, and normalize for comparison
  // Semicolon is REQUIRED
  return sql
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),])\s*/g, '$1');
}

function check() {
  let userAns = document.getElementById("ans").value.toLowerCase().trim();
  const puzzle = puzzles[level];
  
  // Check if this is a transaction command (semicolon is optional)
  const isTransactionCommand = userAns.match(/^(begin|commit|start\s+transaction|rollback)/i);
  
  // For transaction commands, semicolon is optional - but still normalize
  if (isTransactionCommand) {
    userAns = userAns.replace(/;+$/, ''); // Remove trailing semicolons for comparison
  }
  
  // Normalize SQL (remove extra spaces, etc)
  userAns = userAns
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),])\s*/g, '$1');
  
  const validAnswers = puzzle.a.map(a => {
    let normalized = a.toLowerCase().trim();
    if (isTransactionCommand) {
      normalized = normalized.replace(/;+$/, '');
    }
    return normalized
      .replace(/\s+/g, ' ')
      .replace(/\s*([(),])\s*/g, '$1');
  });
  
  const resultDiv = document.getElementById("result");
  const explanationDiv = document.getElementById("explanation-text");
  
  // Debug: Log what's being compared
  console.log("Your answer (normalized):", userAns);
  console.log("Expected answers (normalized):", validAnswers);
  
  if(validAnswers.includes(userAns)) {
    resultDiv.innerHTML = "✓ Correct! Well Done!";
    resultDiv.className = "result correct";
    explanationDiv.innerHTML = `<strong>Explanation:</strong> ${puzzle.explanation}`;
    
    // Update unlock and score
    let unlock = parseInt(localStorage.getItem("unlock")) || 1;
    if(level + 2 > unlock) {
      localStorage.setItem("unlock", level + 2);
    }
    
    // Save score (prevent duplicates - only save once per level)
    currentScore = 100 - (hintsUsed * 10);
    if(currentScore < 0) currentScore = 0;
    
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    
    // Check if this level was already completed - if so, only update if score is better
    let existingScoreIndex = scores.findIndex(s => s.level === level + 1);
    
    if(existingScoreIndex !== -1) {
      // Level already completed - only update if new score is better
      if(currentScore > scores[existingScoreIndex].score) {
        scores[existingScoreIndex].score = currentScore;
        scores[existingScoreIndex].time = Math.round((Date.now() - startTime) / 1000);
      }
    } else {
      // New level - add it
      scores.push({level: level + 1, score: currentScore, time: Math.round((Date.now() - startTime) / 1000)});
    }
    
    localStorage.setItem("scores", JSON.stringify(scores));
    
    // Show next button
    document.getElementById("next-btn").style.display = "inline-block";
  } else {
    resultDiv.innerHTML = `✗ Incorrect. Try again!<br><small style="color:#94a3b8; margin-top:10px; display:block;">Hint: Remember to include semicolon (;) at the end</small>`;
    resultDiv.className = "result wrong";
    explanationDiv.innerHTML = "";
  }
}

function showHint() {
  const puzzle = puzzles[level];
  document.getElementById("hint-text").innerHTML = `<strong>💡 Hint:</strong> ${puzzle.hint}`;
  document.getElementById("hint-text").style.color = "#fbbf24";
  hintsUsed++;
  document.getElementById("hint-btn").disabled = true;
}

function nextLevel() {
  if(level + 1 < puzzles.length) {
    level++;
    localStorage.setItem("level", level);
    updateProgress();
    updateDisplay();
    document.getElementById("next-btn").style.display = "none";
  } else {
    // Game completed
    localStorage.setItem("completedAt", new Date().toLocaleString());
    window.location = "summary.html";
  }
}

function skipLevel() {
  nextLevel();
}