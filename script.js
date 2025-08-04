const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreElement = document.getElementById("score");

let isJumping = false;
let score = 0;

document.addEventListener("keydown", function (e) {
  if (e.code === "Space" || e.code === "ArrowUp") {
    if (!isJumping) {
      isJumping = true;
      dino.classList.add("jump");
      setTimeout(() => {
        dino.classList.remove("jump");
        isJumping = false;
      }, 400);
    }
  }
});

function checkCollision() {
  const dinoRect = dino.getBoundingClientRect();
  const cactusRect = cactus.getBoundingClientRect();

  if (
    cactusRect.left < dinoRect.right &&
    cactusRect.right > dinoRect.left &&
    cactusRect.bottom > dinoRect.top
  ) {
    alert("Game Over! Your Score: " + score);
    score = 0;
  }
}

function updateScore() {
  score++;
  scoreElement.textContent = `Score: ${score}`;
}

setInterval(() => {
  checkCollision();
}, 10);

setInterval(updateScore, 100);
