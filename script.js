let yesBtn = document.getElementById("yesb");
let noBtn = document.getElementById("nob");
let message = document.getElementById("message");

function makeYesBig() {
  // Grow button
  yesBtn.classList.add("big");

  // Show message
  message.style.display = "block";
  message.innerHTML = "Okey Shuttu 😄 Njan Varaam";

  // 1 second later → shrink + hide message
  setTimeout(() => {
    yesBtn.classList.remove("big");
    message.style.display = "none";
  }, 1000);
}

yesBtn.addEventListener("click", makeYesBig);
noBtn.addEventListener("click", makeYesBig);
