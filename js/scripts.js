let homeScoreCount = 0;
let guestScoreCount = 0;

function addOne(scoreId, count) {
    const score = document.getElementById(scoreId);   
    if (scoreId === "home-score") {
        homeScoreCount += count;
        score.textContent = homeScoreCount;
    } else {
        guestScoreCount += count;
        score.textContent = guestScoreCount;
    }
}