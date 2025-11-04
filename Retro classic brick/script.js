const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ตั้งค่าขนาดและความเร็ว
const paddleWidth = 60;
const paddleHeight = 8;
let paddleX = (canvas.width - paddleWidth) / 2;

const ballRadius = 5;
let x = canvas.width / 2;
let y = canvas.height - 30;
let dx = 2;
let dy = -2;

let rightPressed = false;
let leftPressed = false;

// สร้างบล็อกแบบ Retro
const brickRowCount = 6;
const brickColumnCount = 8;
const brickWidth = 30;
const brickHeight = 12;
const brickPadding = 4;
const brickOffsetTop = 40;
const brickOffsetLeft = 8;

let score = 0;
let lives = 3;

// สร้างบล็อกทั้งหมด
let bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
  bricks[c] = [];
  for (let r = 0; r < brickRowCount; r++) {
    bricks[c][r] = { x: 0, y: 0, status: 1 };
  }
}

// ควบคุมปุ่ม
document.addEventListener("keydown", keyDownHandler);
document.addEventListener("keyup", keyUpHandler);

function keyDownHandler(e) {
  if (e.key === "Right" || e.key === "ArrowRight") rightPressed = true;
  else if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = true;
}
function keyUpHandler(e) {
  if (e.key === "Right" || e.key === "ArrowRight") rightPressed = false;
  else if (e.key === "Left" || e.key === "ArrowLeft") leftPressed = false;
}

function drawBricks() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      if (bricks[c][r].status === 1) {
        const brickX =
          c * (brickWidth + brickPadding) + brickOffsetLeft;
        const brickY =
          r * (brickHeight + brickPadding) + brickOffsetTop;
        bricks[c][r].x = brickX;
        bricks[c][r].y = brickY;

        ctx.fillStyle = "#0f0";
        ctx.fillRect(brickX, brickY, brickWidth, brickHeight);
      }
    }
  }
}

function collisionDetection() {
  for (let c = 0; c < brickColumnCount; c++) {
    for (let r = 0; r < brickRowCount; r++) {
      const b = bricks[c][r];
      if (b.status === 1) {
        if (
          x > b.x &&
          x < b.x + brickWidth &&
          y > b.y &&
          y < b.y + brickHeight
        ) {
          dy = -dy;
          b.status = 0;
          score++;
          if (score === brickRowCount * brickColumnCount) {
            alert("🏆 คุณชนะแล้ว! คะแนนเต็ม!");
            document.location.reload();
          }
        }
      }
    }
  }
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#0f0";
  ctx.fill();
  ctx.closePath();
}

function drawPaddle() {
  ctx.fillStyle = "#0f0";
  ctx.fillRect(paddleX, canvas.height - paddleHeight - 10, paddleWidth, paddleHeight);
}

function drawScore() {
  ctx.font = "12px Courier New";
  ctx.fillStyle = "#0f0";
  ctx.fillText("คะแนน: " + score, 8, 20);
}

function drawLives() {
  ctx.font = "12px Courier New";
  ctx.fillText("ชีวิต: " + lives, canvas.width - 70, 20);
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBricks();
  drawBall();
  drawPaddle();
  drawScore();
  drawLives();
  collisionDetection();

  // ชนขอบ
  if (x + dx > canvas.width - ballRadius || x + dx < ballRadius) dx = -dx;
  if (y + dy < ballRadius) dy = -dy;
  else if (y + dy > canvas.height - ballRadius - paddleHeight - 10) {
    if (x > paddleX && x < paddleX + paddleWidth) {
      dy = -dy;
    } else if (y + dy > canvas.height) {
      lives--;
      if (!lives) {
        alert("💀 เกมจบ! คะแนนของคุณ: " + score);
        document.location.reload();
      } else {
        x = canvas.width / 2;
        y = canvas.height - 30;
        dx = 2;
        dy = -2;
        paddleX = (canvas.width - paddleWidth) / 2;
      }
    }
  }

  // ควบคุมแพดเดิล
  if (rightPressed && paddleX < canvas.width - paddleWidth) paddleX += 4;
  else if (leftPressed && paddleX > 0) paddleX -= 4;

  x += dx;
  y += dy;

  requestAnimationFrame(draw);
}

draw();
