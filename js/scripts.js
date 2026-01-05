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

function reset(scoreIdOne, scoreIdTwo) {
    const scoreOne = document.getElementById(scoreIdOne);
    const scoreTwo = document.getElementById(scoreIdTwo);

    homeScoreCount = 0;
    guestScoreCount = 0;

    scoreOne.textContent = homeScoreCount;
    scoreTwo.textContent = guestScoreCount;
}