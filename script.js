const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

const sparks = Array.from({length: 50}, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  vx: (Math.random() - 0.5) * 2,
  vy: -1 - Math.random() * 2,
  r: 1 + Math.random() * 2
}));

let t = 0;

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    for (let x = 0; x <= canvas.width; x += 4) {
      const y = canvas.height * 0.45 +
                Math.sin(x * 0.01 + t + i) * (35 + 10 * i);
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = `rgba(255,60,60,${0.25 - i * 0.05})`;
    ctx.lineWidth = 18 - i * 4;
    ctx.shadowColor = "#ff3030";
    ctx.shadowBlur = 20;
    ctx.stroke();
  }

  ctx.shadowBlur = 0;
  for (const s of sparks) {
    s.x += s.vx;
    s.y += s.vy;
    if (s.y < -10) {
      s.x = Math.random() * canvas.width;
      s.y = canvas.height + 10;
    }
    ctx.fillStyle = "#ffb0b0";
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }

  t += 0.03;
  requestAnimationFrame(animate);
}

animate();