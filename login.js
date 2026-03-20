function start() {
    let name = document.getElementById("name").value.trim();
    
    if(!name) {
        alert("Please enter your name to continue!");
        return;
    }
    
    // Initialize game state
    localStorage.setItem("player", name);
    localStorage.setItem("unlock", 1);
    localStorage.setItem("level", 0);
    localStorage.setItem("scores", JSON.stringify([]));
    
    // Start game
    window.location = "levels.html";
}

// Allow Enter key to start
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("name").addEventListener('keypress', function(e) {
        if(e.key === 'Enter') {
            start();
        }
    });
});