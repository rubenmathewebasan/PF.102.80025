const upbutton = document.getElementById("up");
const leftbutton = document.getElementById("left");
const rightbutton = document.getElementById("right");
const downbutton = document.getElementById("down");
const fandacharacter = document.getElementById("fanda");

let x = 0;
let y = 0;

fandacharacter.style.position = "absolute";
fandacharacter.style.left = x + "px";
fandacharacter.style.top = y + "px";

function movefandacharacter(direction) {
    const step = 100;

    switch (direction) {
        case "up":
            y -= step;
            break;
        case "down":
            y += step;
            break;
        case "left":
            x -= step;
            fandacharacter.style.transform = "scaleX(1)";
            break;
        case "right":
            x += step;
            fandacharacter.style.transform = "scaleX(-1)";
            break;
    }

    fandacharacter.style.left = x + "px";
    fandacharacter.style.top = y + "px";
}


upbutton.onclick = () => movefandacharacter("up");
downbutton.onclick = () => movefandacharacter("down");
leftbutton.onclick = () => movefandacharacter("left");
rightbutton.onclick = () => movefandacharacter("right");
