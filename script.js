const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");

let width, height;

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    width = canvas.width;
    height = canvas.height;
}

window.addEventListener("resize", resize);
resize();

const messages = [
    "I love you",
    "Te amo",
    "Je t'aime",
    "Ti amo",
    "Ich liebe dich",
    "أحبك",
    "사랑해",
    "愛してる",
    "Я тебя люблю",
    "Eu te amo",
    "Volim te",
    "Seni seviyorum"
];

function heartPoint(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);

    const y = -(13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t));

    return { x, y };
}

function drawHeart(scale, offsetX, offsetY) {
    ctx.beginPath();

    for (let i = 0; i <= 400; i++) {
        const t = (i / 400) * Math.PI * 2;
        const p = heartPoint(t);

        const x = offsetX + p.x * scale;
        const y = offsetY + p.y * scale;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.closePath();
}

function drawText(scale, offsetX, offsetY) {
    ctx.save();

    drawHeart(scale, offsetX, offsetY);
    ctx.clip();

    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ff5577";
    ctx.shadowColor = "#ff1744";
    ctx.shadowBlur = 8;

    const spacing = 19;

    for (let y = -scale * 0.8; y < scale * 0.8; y += spacing) {
        const row = Math.round((y + scale) / spacing);

        let line = "";

        for (let i = 0; i < 10; i++) {
            line += messages[
                (row + i) % messages.length
            ] + "   ";
        }

        ctx.fillText(
            line,
            offsetX,
            offsetY + y
        );
    }

    ctx.restore();
}

function drawParticles(time) {
    for (let i = 0; i < 45; i++) {
        const angle = i * 2.4;
        const distance = 90 + (i % 12) * 13;

        const x = width / 2 +
            Math.cos(angle + time * 0.0003) * distance;

        const y = height / 2 +
            Math.sin(angle + time * 0.0003) * distance;

        ctx.beginPath();

        ctx.arc(x, y, 1.5, 0, Math.PI * 2);

        ctx.fillStyle = "#ff5577";
        ctx.shadowColor = "#ff1744";
        ctx.shadowBlur = 12;

        ctx.fill();
    }
}

function animate(time) {
    ctx.clearRect(0, 0, width, height);

    const pulse = 1 + Math.sin(time * 0.003) * 0.035;

    const scale = Math.min(
        width / 42,
        height / 32
    ) * 0.85 * pulse;

    const offsetX = width / 2;
    const offsetY = height / 2;

    drawParticles(time);

    ctx.save();

    ctx.shadowColor = "#ff1744";
    ctx.shadowBlur = 25;
    ctx.strokeStyle = "#ff5577";
    ctx.lineWidth = 2;

    drawHeart(scale, offsetX, offsetY);

    ctx.stroke();

    ctx.restore();

    drawText(scale, offsetX, offsetY);

    requestAnimationFrame(animate);
}

requestAnimationFrame(animate);