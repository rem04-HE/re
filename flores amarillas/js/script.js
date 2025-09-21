const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function Particle(x, y, color) {
  this.x = x;
  this.y = y;
  this.color = color;
  this.radius = random(2, 4);
  this.speedX = random(-3, 3);
  this.speedY = random(-3, 3);
  this.alpha = 1;
}

Particle.prototype.update = function() {
  this.x += this.speedX;
  this.y += this.speedY;
  this.alpha -= 0.01;
};

Particle.prototype.draw = function() {
  ctx.globalAlpha = this.alpha;
  ctx.fillStyle = this.color;
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
  ctx.fill();
};

function createFireworks(x, y) {
  const colors = ["yellow", "gold", "white"];
  for (let i = 0; i < 50; i++) {
    particles.push(new Particle(x, y, colors[Math.floor(Math.random() * colors.length)]));
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.update();
    p.draw();
    if (p.alpha <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}

canvas.addEventListener("click", (e) => {
  createFireworks(e.clientX, e.clientY);
});

animate();
