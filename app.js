// let task = document.querySelector("input");
// let addBtn = document.querySelector("button");
// let ul = document.querySelector("ul");

// let addTask = () => {
//     let li = document.createElement("li");
//     li.innerText = task.value;

//     let delBtn = document.createElement("button");
//     delBtn.innerText = "Delete";
//     delBtn.classList.add("delete");

//     li.appendChild(delBtn);
//     ul.appendChild(li);
//     task.value = "";
// };

// addBtn.addEventListener("click", addTask);

// ul.addEventListener("click", function (event) {
//     if (event.target.nodeName == "BUTTON") {
//         let listTask = event.target.parentElement;
//         listTask.remove();
//     }
// });


let gameSeq = [];
let userSeq = [];

let btns = ["one", "two", "three", "four"];

let h3 = document.querySelector("h3");

let level = 0;
let started = false;

document.addEventListener("keypress", () => {
    if (started == false) {
        started = true;
        console.log("game is started");
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("gameFlash");

    setTimeout(function () {
        btn.classList.remove("gameFlash");
    }, 230);
};

function userFlash(btn) {
    btn.classList.add("userFlash");

    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 230);
};

function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    // random button
    let randomIdx = Math.floor(Math.random() * 4);
    let randomBox = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomBox}`);
    // Flash button
    gameSeq.push(randomBox);
    console.log(gameSeq);
    gameFlash(randomBtn);
};

function checkAns(idx) {

    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        let body = document.querySelector("body");
        setTimeout(function () {
            h3.innerHTML = `Game over! Your score was <b>${level}</b><br> please press any key to restart`;
            body.classList.add("gameOver");
        }, 400);

        setTimeout(function () {
            body.classList.remove("gameOver");
            reset();
        }, 600);
        
    }
};

function btnPress() {
    let btn = this;
    userFlash(btn);
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
};

let allBtns = document.querySelectorAll(".btn");
for(const btn of allBtns) {
    btn.addEventListener("click", btnPress);
};

function reset() {
    started = false;
    level = 0;
    gameSeq = [];
    userSeq = [];
}