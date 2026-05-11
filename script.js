function startQuestions(){
  document.getElementById("questionsBox").classList.remove("hidden");
}

function answer(msg){
  alert("Awww 🥺 " + msg);
}

let heart = document.getElementById("heart");
let score = document.getElementById("score");

let points = 0;

heart.addEventListener("click", () => {
  points++;
  score.innerText = points;

  let x = Math.random() * 300;
  let y = Math.random() * 300;

  heart.style.left = x + "px";
  heart.style.top = y + "px";
});
/* Love Letter */

function openLetter(){
  document.getElementById("letterBox").classList.remove("hidden");
}

function closeLetter(){
  document.getElementById("letterBox").classList.add("hidden");
}

/* Countdown Timer */

let birthday = new Date("Dec 25, 2026 00:00:00").getTime();

let timer = setInterval(function(){

  let now = new Date().getTime();

  let distance = birthday - now;

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));

  let hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));

  let minutes = Math.floor((distance % (1000*60*60)) / (1000*60));

  let seconds = Math.floor((distance % (1000*60)) / 1000);

  document.getElementById("countdown").innerHTML =
  days + "d " + hours + "h "
  + minutes + "m " + seconds + "s ";

},1000);

/* Love Game */

function yesLove(){
  alert("YAYYY ❤️ I LOVE YOU TOO 😘");
}

function moveButton(){

  let button = document.getElementById("noBtn");

  let x = Math.random() * 300;

  let y = Math.random() * 300;

  button.style.left = x + "px";
  button.style.top = y + "px";
}