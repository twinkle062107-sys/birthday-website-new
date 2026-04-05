function showPhotos() {
    document.getElementById("photos").style.display = "block";
}

let canvas;
let ctx;
let confetti = [];

function startConfetti() {

    canvas = document.getElementById("confetti");
    ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    confetti = [];

    for (let i = 0; i < 100; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 6 + 2,
            d: Math.random() * 50,
            color: "hsl(" + Math.random() * 360 + ",100%,50%)"
        });
    }

    setInterval(drawConfetti, 20);
}

function drawConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < confetti.length; i++) {

        let c = confetti[i];

        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fillStyle = c.color;
        ctx.fill();

        c.y += 2;

        if (c.y > canvas.height) {
            c.y = 0;
        }
    }
}