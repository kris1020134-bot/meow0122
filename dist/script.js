const gameArea = document.getElementById("gameArea");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

let score = 0;
let timeLeft = 10;
let timer;
let box;

startBtn.addEventListener("click", startGame);

function startGame() {
    score = 0;
    timeLeft = 10;
    scoreText.textContent = score;
    timeText.textContent = timeLeft;

    if (box) box.remove();

    box = document.createElement("div");
    box.className = "box";
    gameArea.appendChild(box);

    box.addEventListener("click", () => {
        score++;
        scoreText.textContent = score;
        moveBox();
    });

    moveBox();

    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timeText.textContent = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            box.remove();
            alert("遊戲結束！你的分數是：" + score);
        }
    }, 1000);
}

function moveBox() {
    const maxX = gameArea.clientWidth - 50;
    const maxY = gameArea.clientHeight - 50;

    box.style.left = Math.random() * maxX + "px";
    box.style.top = Math.random() * maxY + "px";
}