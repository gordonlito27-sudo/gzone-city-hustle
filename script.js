const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let gameRunning = false;

let player = {
    x: 1500,
    y: 1500,
    speed: 4,
    size: 18
};

let money = 0;
let health = 100;
let wanted = 0;

let keys = {};

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);


// Keyboard controls
document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});


// START BUTTON
document.getElementById("startButton").addEventListener("click", function() {

    console.log("GAME STARTED");

    document.getElementById("startScreen").style.display = "none";

    gameRunning = true;

    health = 100;
    money = 0;
    wanted = 0;

    updateHUD();

    gameLoop();
});


// RESTART BUTTON
document.getElementById("restartButton").addEventListener("click", function() {

    location.reload();

});


// HUD
function updateHUD() {

    document.getElementById("health").textContent =
        health;

    document.getElementById("money").textContent =
        money;

    document.getElementById("wanted").textContent =
        wanted;
}


// PLAYER
function updatePlayer() {

    if (!gameRunning) return;

    if (keys["w"] || keys["arrowup"]) {
        player.y -= player.speed;
    }

    if (keys["s"] || keys["arrowdown"]) {
        player.y += player.speed;
    }

    if (keys["a"] || keys["arrowleft"]) {
        player.x -= player.speed;
    }

    if (keys["d"] || keys["arrowright"]) {
        player.x += player.speed;
    }
}


// DRAW
function drawGame() {

    ctx.fillStyle = "#6d8f57";

    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Roads
    ctx.fillStyle = "#333";

    for (
        let x = -100;
        x < canvas.width;
        x += 300
    ) {

        ctx.fillRect(
            x,
            0,
            100,
            canvas.height
        );
    }


    for (
        let y = -100;
        y < canvas.height;
        y += 300
    ) {

        ctx.fillRect(
            0,
            y,
            canvas.width,
            100
        );
    }


    // Buildings
    ctx.fillStyle = "#222";

    for (
        let x = 120;
        x < canvas.width;
        x += 300
    ) {

        for (
            let y = 120;
            y < canvas.height;
            y += 300
        ) {

            ctx.fillRect(
                x,
                y,
                160,
                160
            );
        }
    }


    // Player
    ctx.fillStyle = "#00e5ff";

    ctx.beginPath();

    ctx.arc(
        canvas.width / 2,
        canvas.height / 2,
        player.size,
        0,
        Math.PI * 2
    );

    ctx.fill();
}


// GAME LOOP
function gameLoop() {

    if (!gameRunning) return;

    updatePlayer();

    drawGame();

    requestAnimationFrame(gameLoop);
}


// Initial screen
drawGame();
