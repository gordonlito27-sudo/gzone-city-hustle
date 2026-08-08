const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let W, H;
let running = false;
let keys = {};

let money = 0;
let health = 100;
let wanted = 0;
let mission = 0;
let missionDone = 0;

const world = {
    width: 3000,
    height: 3000
};

const player = {
    x: 1500,
    y: 1500,
    size: 18,
    speed: 3.5,
    inCar: false,
    car: null
};

let camera = {
    x: 0,
    y: 0
};

let cars = [];
let police = [];
let bullets = [];

const buildings = [];
const keysDown = {};


// ==============================
// RESIZE
// ==============================

function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();


// ==============================
// CITY
// ==============================

function createCity() {

    buildings.length = 0;

    const block = 300;
    const road = 100;

    for (let x = 100; x < world.width - 200; x += block) {

        for (let y = 100; y < world.height - 200; y += block) {

            buildings.push({
                x: x + road,
                y: y + road,
                w: block - road - 20,
                h: block - road - 20
            });
        }
    }
}

createCity();


// ==============================
// CARS
// ==============================

function createCars() {

    cars = [];

    for (let i = 0; i < 25; i++) {

        cars.push({
            x: 150 + Math.random() * (world.width - 300),
            y: 150 + Math.random() * (world.height - 300),
            w: 42,
            h: 24,
            speed: 0,
            occupied: false,
            color: Math.random() > 0.5 ? "#e63946" : "#3498db"
        });
    }
}

createCars();


// ==============================
// POLICE
// ==============================

function spawnPolice() {

    const angle = Math.random() * Math.PI * 2;

    police.push({
        x: player.x + Math.cos(angle) * 500,
        y: player.y + Math.sin(angle) * 500,
        size: 18,
        speed: 2
    });
}


// ==============================
// INPUT
// ==============================

window.addEventListener("keydown", e => {

    keysDown[e.key.toLowerCase()] = true;

    if (e.key === "e") {
        enterCar();
    }

    if (e.key === " ") {
        shoot();
    }
});

window.addEventListener("keyup", e => {
    keysDown[e.key.toLowerCase()] = false;
});


// ==============================
// MOBILE CONTROLS
// ==============================

function holdButton(id, key) {

    const button = document.getElementById(id);

    button.addEventListener("touchstart", e => {
        e.preventDefault();
        keysDown[key] = true;
    });

    button.addEventListener("touchend", e => {
        e.preventDefault();
        keysDown[key] = false;
    });

    button.addEventListener("mousedown", () => {
        keysDown[key] = true;
    });

    button.addEventListener("mouseup", () => {
        keysDown[key] = false;
    });

    button.addEventListener("mouseleave", () => {
        keysDown[key] = false;
    });
}

holdButton("up", "w");
holdButton("down", "s");
holdButton("left", "a");
holdButton("right", "d");

document.getElementBy
