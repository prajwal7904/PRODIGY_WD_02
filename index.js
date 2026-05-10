let time = 0;
let timer;
const display = document.getElementById("display");
const lapList = document.getElementById("lapList");
document.getElementById("start").onclick = function () {
    timer = setInterval(function () {
    time++;
    let hours = Math.floor(time / 3600);
    let minutes = Math.floor((time % 3600) / 60);
    let seconds = time % 60;
    display.innerText =
      String(hours).padStart(2, "0") + ":" +
      String(minutes).padStart(2, "0") + ":" +
      String(seconds).padStart(2, "0");
  }, 1000);
};
document.getElementById("pause").onclick = function () {
  clearInterval(timer);
};
document.getElementById("reset").onclick = function () {
  clearInterval(timer);
  time = 0;
  display.innerText = "00:00:00";
  lapList.innerHTML = "";
};
document.getElementById("lap").onclick = function () {
  let li = document.createElement("li");
  li.innerText = display.innerText;
  lapList.appendChild(li);
};