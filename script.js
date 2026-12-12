let h4 = document.querySelector("#h4");
const btns = document.querySelectorAll(".btns");
let gameSeq = [];
let userSeq = [];
let lvl = 0;
let started = false;
let randBtn = null;
const lvlUp = () => {
  lvl++;
  userSeq = [];
  h4.textContent = `LEVEL ${lvl}`;
  let idx = Math.floor(Math.random() * 4);
  randBtn = btns[idx];
  gameSeq.push(randBtn);
  console.log(gameSeq);
};

const btnFlash = (btn) => {
  if (!btn.classList.contains("white-bg")) {
    btn.classList.add("white-bg");
  }
  setTimeout((e) => {
    btn.classList.remove("white-bg");
  }, 250);
};

window.addEventListener("keypress", (e) => {
  if (started == false) {
    started = true;
    lvlUp();
    btnFlash(randBtn);
  }
});

for (let btn of btns) {
  btn.addEventListener("click", function (e) {
    let clickedBtn = this;
    btnFlash(clickedBtn);
    userSeq.push(clickedBtn);
    check();
  });
}

const resetGame = () => {
  started = false;
  lvl = 0;
  gameSeq = [];
  userSeq = [];
};

const check = () => {
  let currIdx = userSeq.length - 1;
  if (gameSeq[currIdx] === userSeq[currIdx]) {
    if (gameSeq.length === userSeq.length) {
      setTimeout(() => {
        lvlUp();
        btnFlash(randBtn);
      }, 1000);
    }
  } else {
    h4.innerHTML = `Oops Game Over!.<b>YOUR SCORE WAS ${lvl}</b> <br> Press any key to restart`;
    document.querySelector("body").style.background = "rgb(240, 93, 93)";
    setTimeout(() => {
      document.querySelector("body").style.background =
        "linear-gradient(135deg, #f8fafc, #eef2ff)";
    }, 200);
    resetGame();
  }
};
