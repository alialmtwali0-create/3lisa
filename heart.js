const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function heartFunction(t) {
  let x = 16 * Math.pow(Math.sin(t), 3);
  let y = -(
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t)
  );
  return { x, y };
}

let particles = [];

for (let i = 0; i < 1200; i++) {
  let t = Math.random() * Math.PI * 2;
  let p = heartFunction(t);
  particles.push({
    x: p.x * 10 + canvas.width / 2,
    y: p.y * 10 + canvas.height / 2,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    alpha: Math.random()
  });
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let p of particles) {
    ctx.fillStyle = `rgba(255,0,0,${p.alpha})`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fill();

    p.x += p.vx;
    p.y += p.vy;
  }

  requestAnimationFrame(animate);
}

animate();