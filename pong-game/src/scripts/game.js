// game.js: controla o loop principal do jogo

const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');

const paddleWidth = 15, paddleHeight = 100, paddleSpeed = 7;
const ballSpeed = 5;

// Barras
const leftPaddle = new Paddle(20, (canvas.height - paddleHeight) / 2, paddleWidth, paddleHeight, 'white', paddleSpeed);
const rightPaddle = new Paddle(canvas.width - paddleWidth - 20, (canvas.height - paddleHeight) / 2, paddleWidth, paddleHeight, 'white', paddleSpeed);

// Bolinha com imagem
const ball = new Ball(
    canvas.width / 2,
    canvas.height / 2,
    60,
    'https://www.clashroyaledicas.com/wp-content/uploads/2020/10/esqueleto-eletrico-do-clash-royale-art-ilustration-electro-spirit.png',
    ballSpeed
);

const pointSound = new Audio('sounds/hihiha.mp3');

let leftScore = 0;
let rightScore = 0;

// Controles
document.addEventListener('keydown', (e) => {
    if (e.key === 'w') leftPaddle.dy = -paddleSpeed;
    if (e.key === 's') leftPaddle.dy = paddleSpeed;
    if (e.key === 'ArrowUp') rightPaddle.dy = -paddleSpeed;
    if (e.key === 'ArrowDown') rightPaddle.dy = paddleSpeed;
});
document.addEventListener('keyup', (e) => {
    if (e.key === 'w' || e.key === 's') leftPaddle.dy = 0;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') rightPaddle.dy = 0;
});

function drawScore() {
    ctx.font = '40px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Esquerda
    ctx.beginPath();
    ctx.arc(canvas.width / 4, 50, 35, 0, Math.PI * 2);
    ctx.fillStyle = '#5ca0b4ff'; // Mais escuro
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'white'; // Borda branca
    ctx.stroke();
    ctx.closePath();

    ctx.fillStyle = 'white';
    ctx.fillText(leftScore, canvas.width / 4, 50);

    // Direita
    ctx.beginPath();
    ctx.arc(canvas.width * 3 / 4, 50, 35, 0, Math.PI * 2);
    ctx.fillStyle = '#643939ff'; // Mais escuro
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'white'; // Borda branca
    ctx.stroke();
    ctx.closePath();

    ctx.fillStyle = 'white';
    ctx.fillText(rightScore, canvas.width * 3 / 4, 50);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenha meio
    ctx.fillStyle = 'gray';
    ctx.fillRect(canvas.width / 2 - 2, 0, 4, canvas.height);

    drawScore();
    ball.draw(ctx);
    leftPaddle.draw(ctx);
    rightPaddle.draw(ctx);
}

function update() {
    leftPaddle.move(canvas);
    rightPaddle.move(canvas);
    ball.update(canvas, leftPaddle, rightPaddle, (winner) => {
        pointSound.currentTime = 0; // Reinicia o áudio
        pointSound.play();          // Toca o áudio
        if (winner === 'left') leftScore++;
        else rightScore++;
    });
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

ball.reset(canvas);
loop();