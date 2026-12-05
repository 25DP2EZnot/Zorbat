const canvas = document.getElementById("canvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext('2d');

window.addEventListener('resize', () => {
    init();
});

const amountOfCircles = 10000;
const maxRadius = 3;
const maxXSpeed = 1;
const maxYSpeed = 1;

class Circle {
    constructor(x, y, dx, dy, r) {
        this.x = x;
        this.originalX = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.r = r;
    }

    drow() {
        ctx.fillStyle = "rgba(255, 245, 220, 0.5)";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2, false);
        ctx.fill();
    }

    update() {
    if (
        this.x - this.r > canvas.width ||
        this.x + this.r < 0 ||
        this.y + this.r > canvas.height
    ){
        this.y = 0 - this.r;
        this.x = this.originalX;
    }

        this.x += this.dx;
        this.y += this.dy;
    }
}

let circles = [];



const init = () => {
    circles = [];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < amountOfCircles; i++) {
    const randomR = Math.random() * maxRadius;
    const randomY = Math.random() * (canvas.height -2 * randomR) + randomR;; 
    const randomX = Math.random() * (canvas.width -2 * randomR) + randomR;
    const randomXSpeed = (Math.random() - 0.5) * maxXSpeed;
    const randomYSpeed = Math.random() * maxYSpeed;
    circles.push(
        new Circle(randomX, randomY, randomXSpeed, randomYSpeed, randomR 
    ));
}
};


const animate = () => {
    requestAnimationFrame(animate);

    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    circles.forEach(circle => {
        circle.drow();
        circle.update();
    });
};

init();
animate();