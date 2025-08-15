class Ball {
    constructor(x, y, size, imageSrc, speed) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speed = speed;
        this.dx = speed;
        this.dy = speed;
        this.image = new Image();
        this.image.src = imageSrc; // Aqui você coloca o link da imagem
    }

    reset(canvas) {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.dx = (Math.random() > 0.5 ? 1 : -1) * this.speed;
        this.dy = (Math.random() > 0.5 ? 1 : -1) * this.speed;
    }

    draw(ctx) {
        ctx.drawImage(
            this.image,
            this.x - this.size / 2,
            this.y - this.size / 2,
            this.size,
            this.size
        );
    }

    update(canvas, leftPaddle, rightPaddle, onScore) {
        this.x += this.dx;
        this.y += this.dy;

        // Rebater nas bordas superior/inferior
        if (this.y - this.size / 2 < 0 || this.y + this.size / 2 > canvas.height) {
            this.dy = -this.dy;
        }

        // Rebater nas barras
        if (this.collides(leftPaddle) && this.dx < 0) {
            this.dx = -this.dx;
        }
        if (this.collides(rightPaddle) && this.dx > 0) {
            this.dx = -this.dx;
        }

        // Pontuação
        if (this.x - this.size / 2 < 0) {
            onScore('right');
            this.reset(canvas);
        }
        if (this.x + this.size / 2 > canvas.width) {
            onScore('left');
            this.reset(canvas);
        }
    }

    collides(paddle) {
        return (
            this.x - this.size / 2 < paddle.x + paddle.width &&
            this.x + this.size / 2 > paddle.x &&
            this.y + this.size / 2 > paddle.y &&
            this.y - this.size / 2 < paddle.y + paddle.height
        );
    }
}

window.Ball = Ball;