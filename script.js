
const canvas = document.getElementById("art");
const ctx = canvas.getContext("2d");

const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const openGift = document.getElementById("openGift");

const message = document.getElementById("message");
const replay = document.getElementById("replay");

const W = 480;
const H = 320;

let start = performance.now();
let elapsed = 0;

let animationStarted = false;

const colors = [
    {
        petal: "#ff176d",
        light: "#ff8ab7",
        dark: "#a9004c",
        center: "#ffe600"
    },
    {
        petal: "#ff3bdb",
        light: "#ff9df0",
        dark: "#9c20a5",
        center: "#ffef39"
    },
    {
        petal: "#a32bff",
        light: "#d59aff",
        dark: "#5420a8",
        center: "#fff12b"
    },
    {
        petal: "#00e5ff",
        light: "#9affff",
        dark: "#0077bd",
        center: "#fff45c"
    },
    {
        petal: "#ff8c00",
        light: "#ffdb68",
        dark: "#b93224",
        center: "#fff82b"
    }
];

const stars = Array.from({ length: 90 }, () => ({
    x: Math.random() * W,
    y: Math.random() * 205,
    phase: Math.random() * 6,
    size: Math.random() > .7 ? 2 : 1
}));

const sparks = Array.from({ length: 45 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    phase: Math.random() * 10,
    speed: .3 + Math.random() * .7
}));

const smallFlowers = Array.from({ length: 32 }, (_, i) => ({
    x: Math.random() * W,
    y: 235 + Math.random() * 75,
    scale: .35 + Math.random() * .5,
    color: colors[i % colors.length]
}));

function clamp(x) {
    return Math.max(0, Math.min(1, x));
}

function ease(x) {
    x = clamp(x);
    return x * x * (3 - 2 * x);
}

function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
}

function background(t) {

    stars.forEach(s => {

        const a = .3 + Math.sin(t * 2 + s.phase) * .3;

        ctx.globalAlpha = a;

        rect(s.x, s.y, s.size, s.size, "#ffffff");

    });

    ctx.globalAlpha = 1;

    rect(385, 42, 22, 22, "#ffe65a");
    rect(391, 36, 10, 34, "#ffe65a");
    rect(397, 40, 12, 10, "#a28aff");

    for (let i = 0; i < 3; i++) {

        let x = ((t * 7 + i * 190) % 550) - 70;
        let y = 70 + i * 35;

        rect(x, y, 35, 8, "#7461a4");
        rect(x + 8, y - 7, 28, 8, "#9980c7");
        rect(x + 15, y + 8, 25, 5, "#574a8e");

    }

    rect(0, 205, 480, 115, "#24384c");

    for (let x = 0; x < 480; x += 8) {

        let h = Math.sin(x * .04) * 8;

        rect(x, 198 + h, 8, 120, "#315044");

    }

    rect(0, 242, 480, 78, "#244e3b");
    rect(0, 250, 480, 70, "#386947");

    for (let i = 0; i < 100; i++) {

        let x = (i * 43) % 480;
        let y = 250 + (i * 17) % 65;

        rect(
            x,
            y,
            3,
            5,
            i % 2 ? "#75be56" : "#a3d85a"
        );

    }
}

function seed(t) {

    let p = ease(t / 1.3);
    let pulse = 1 + Math.sin(t * 6) * .2;

    ctx.save();

    ctx.translate(240, 252);
    ctx.scale(p, p);

    ctx.shadowColor = "#ff4db6";
    ctx.shadowBlur = 18;

    rect(
        -4 * pulse,
        -4 * pulse,
        8 * pulse,
        8 * pulse,
        "#ffb3e1"
    );

    ctx.restore();
}

function stem(t) {

    let p = ease((t - 1) / 2.8);

    if (p <= 0) return;

    let sway = Math.sin(t * 1.4) * 2;
    let length = 132 * p;

    ctx.lineWidth = 6;
    ctx.lineCap = "square";
    ctx.strokeStyle = "#35b65c";

    ctx.beginPath();

    ctx.moveTo(240, 252);
    ctx.lineTo(240 + sway, 252 - length);

    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#8dff83";

    ctx.stroke();
}

function leaf(x, y, angle, p) {

    if (p <= 0) return;

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(p, p);

    rect(0, 0, 8, 5, "#28d45f");
    rect(8, -5, 12, 5, "#28d45f");
    rect(20, -10, 12, 5, "#55f28b");
    rect(30, -5, 7, 5, "#55f28b");
    rect(12, 0, 20, 5, "#28a94e");

    rect(4, 4, 25, 2, "#a0ff91");

    ctx.restore();
}

function petal(rotation, p, color, t) {

    if (p <= 0) return;

    ctx.save();

    ctx.translate(240, 120);

    ctx.rotate(
        rotation + Math.sin(t * 1.3) * .025
    );

    ctx.scale(p, p);

    ctx.shadowColor = color.light;
    ctx.shadowBlur = 12;

    rect(-6, -67, 12, 10, color.petal);
    rect(-13, -57, 26, 12, color.petal);
    rect(-19, -45, 38, 15, color.petal);
    rect(-19, -30, 38, 15, color.petal);
    rect(-13, -15, 26, 10, color.petal);
    rect(-6, -5, 12, 7, color.dark);

    rect(-5, -58, 8, 12, color.light);
    rect(-12, -43, 9, 8, color.light);

    rect(12, -30, 7, 12, color.dark);
    rect(5, -15, 9, 8, color.dark);

    ctx.restore();
}


function flower(t) {

    leaf(240, 205, -.5, ease((t - 3) / 1));
    leaf(240, 180, 3.5, ease((t - 3.5) / 1));

    for (let i = 0; i < 12; i++) {

        let p = ease((t - (4.6 + i * .23)) / 1.1);

        petal(
            i * Math.PI / 6,
            p,
            colors[0],
            t
        );

    }

    for (let i = 0; i < 8; i++) {

        let p = ease((t - (7.5 + i * .14)) / .9);

        ctx.save();

        ctx.translate(240, 120);
        ctx.rotate(i * Math.PI / 4);
        ctx.scale(p, p);

        ctx.shadowColor = "#ff72d2";
        ctx.shadowBlur = 10;

        rect(-8, -35, 16, 12, "#ff77d8");
        rect(-12, -23, 24, 12, "#ff35a4");
        rect(-8, -11, 16, 10, "#db188e");
        rect(-3, -30, 6, 8, "#ffd4ff");

        ctx.restore();

    }

    let center = ease((t - 9) / 1);

    ctx.save();

    ctx.translate(240, 120);
    ctx.scale(center, center);

    ctx.shadowColor = "#ffe800";
    ctx.shadowBlur = 20;

    rect(-13, -13, 26, 26, "#ffdb00");
    rect(-8, -18, 16, 5, "#fff58a");
    rect(-18, -8, 5, 16, "#ffef68");
    rect(13, -8, 5, 16, "#ffef68");
    rect(-8, 13, 16, 5, "#fff58a");

    rect(-5, -5, 10, 10, "#fff9ae");

    ctx.restore();
}

function tinyFlowers(t) {

    let p = ease((t - 10) / 3);

    smallFlowers.forEach((f, i) => {

        ctx.save();

        ctx.translate(f.x, f.y);
        ctx.scale(f.scale * p, f.scale * p);

        let sway = Math.sin(t * 2 + i) * 2;

        ctx.translate(sway, 0);

        rect(-2, -18, 4, 18, "#42c86a");

        for (let j = 0; j < 4; j++) {

            ctx.save();

            ctx.rotate(j * Math.PI / 2);

            rect(-5, -29, 10, 10, f.color.petal);
            rect(-3, -27, 5, 5, f.color.light);

            ctx.restore();

        }

        rect(-4, -24, 8, 8, "#ffe83d");

        ctx.restore();

    });
}

function sparkles(t) {

    let p = ease((t - 8) / 2);

    sparks.forEach(s => {

        s.y -= s.speed;

        if (s.y < 100) {
            s.y = 315;
        }

        let alpha = (
            .3 + Math.sin(t * 4 + s.phase) * .3
        ) * p;

        ctx.globalAlpha = alpha;

        ctx.shadowColor = "#ffccf0";
        ctx.shadowBlur = 9;

        rect(s.x, s.y, 3, 3, "#fff6b2");

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}

function animate(now) {

    elapsed = (now - start) / 1000;

    ctx.clearRect(0, 0, W, H);

    background(elapsed);
    seed(elapsed);
    stem(elapsed);
    flower(elapsed);
    tinyFlowers(elapsed);
    sparkles(elapsed);

    if (animationStarted && elapsed > 10.5) {

        message.classList.add("show");

    }

    if (animationStarted && elapsed > 14) {

        replay.classList.add("show");

    }

    requestAnimationFrame(animate);
}

openGift.addEventListener("click", () => {

    if (animationStarted) return;

    openGift.disabled = true;

    envelope.classList.add("open");

    openGift.textContent = "OPENING YOUR GIFT... ♡";

    setTimeout(() => {

        intro.classList.add("hide");

        start = performance.now();

        animationStarted = true;

        message.classList.remove("show");
        replay.classList.remove("show");

    }, 1000);

});

replay.addEventListener("click", () => {

    start = performance.now();

    sparks.forEach(s => {
        s.y = Math.random() * H;
    });

    message.classList.remove("show");
    replay.classList.remove("show");

});

requestAnimationFrame(animate);
