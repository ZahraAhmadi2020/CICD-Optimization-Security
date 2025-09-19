import './style.css';

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreElement = document.getElementById("score");
const gameOverElement = document.getElementById("gameOver");
const finalScoreElement = document.getElementById("finalScore");

canvas.width = 800;
canvas.height = 600;

let score = 0;
let gameRunning = true;

// basket 
 const basket = {
  x: canvas.width / 2 - 50,
  y: canvas.height - 50,
  width: 100,
  height: 20,
  speed: 10,
};

// starts
const stars = [];
function createStar() {
  return {
    x: Math.random() * (canvas.width - 20),
    y: -20,
    radius: 10,
    speed: 2 + Math.random() * 3,
  };
}

// حرکت سبد با ماوس
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  basket.x = e.clientX - rect.left - basket.width / 2;
  if (basket.x < 0) basket.x = 0;
  if (basket.x + basket.width > canvas.width) basket.x = canvas.width - basket.width;
});

 setInterval(() => {
  if (gameRunning) stars.push(createStar());
}, 1000);

 function update() {
  if (!gameRunning) return;

  stars.forEach((star, index) => {
    star.y += star.speed;

     if (
      star.y + star.radius > basket.y &&
      star.x > basket.x &&
      star.x < basket.x + basket.width
    ) {
      score += 1;
      scoreElement.textContent = `امتیاز: ${score}`;
      stars.splice(index, 1);
    }

     if (star.y > canvas.height) {
      gameRunning = false;
      gameOverElement.classList.remove("hidden");
      finalScoreElement.textContent = score;
    }
  });
}


function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // basket
  ctx.fillStyle = "#00d4ff";
  ctx.fillRect(basket.x, basket.y, basket.width, basket.height);

  // starts 
  stars.forEach((star) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#ffd700";
    ctx.fill();
    ctx.closePath();
  });

  requestAnimationFrame(() => {
    update();
    draw();
  });
}

draw();