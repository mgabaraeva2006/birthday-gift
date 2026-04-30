const canvas = document.getElementById('space');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function createStars() {
  stars = [];
  const numStars = 120;
  const width = canvas.width / (window.devicePixelRatio || 1);
  const height = canvas.height / (window.devicePixelRatio || 1);
  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.8 + 0.2,
      speed: Math.random() * 0.5 + 0.1,
      drift: Math.random() * 0.02 - 0.01,
      phase: Math.random() * Math.PI * 2
    });
  }
}

function drawStars() {
  const width = canvas.width / (window.devicePixelRatio || 1);
  const height = canvas.height / (window.devicePixelRatio || 1);
  ctx.clearRect(0, 0, width, height);
  stars.forEach(star => {
    star.y += star.speed;
    star.x += star.drift;
    star.phase += 0.02;
    star.alpha = 0.3 + 0.5 * Math.sin(star.phase);

    if (star.y > height + 20) star.y = -20;
    if (star.x < -20) star.x = width + 20;
    if (star.x > width + 20) star.x = -20;

    const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.radius * 2);
    gradient.addColorStop(0, `rgba(255, 222, 120, ${star.alpha})`);
    gradient.addColorStop(1, 'rgba(255, 222, 120, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius * 2, 0, Math.PI * 2);
    ctx.fill();
  });
}

function animate() {
  drawStars();
  requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  createStars();
});

resizeCanvas();
createStars();
animate();

const envelope = document.querySelector('.envelope');
if (envelope) {
  envelope.addEventListener('click', () => {
    window.location.href = 'video.html';
  });
}