/*showing cat*/
function showCat() {
  const catImage = document.getElementById("catImage");
  catImage.style.display = "block";

  const hideBtn = document.getElementById("hidecatbtn");
  hideBtn.style.display = "block";

  const revealBtn = document.getElementById("revealCat");
  revealBtn.classList.add("activeBtn");
}
/*hiding cat and setting back to default*/
function hideCat() {
  const catImage = document.getElementById("catImage");
  catImage.style.display = "none";

  const hideBtn = document.getElementById("hidecatbtn");
  hideBtn.style.display = "none";

  const revealBtn = document.getElementById("revealCat");
  revealBtn.classList.remove("activeBtn");
}

/*showing dog*/
function showDog() {
  const dogImage = document.getElementById("dogImage");
  dogImage.style.display = "block";
  const hidedogbtn = document.getElementById("hidedogbtn");
  hidedogbtn.style.display = "block";
  const revealdogbtn = document.getElementById("revealDog");
  revealdogbtn.style.backgroundColor = "lightgreen";
  revealdogbtn.style.borderRadius = "5px";
}

/*hiding dog and setting back to default*/
function hideDog() {
  dogImage.style.display = "none";
  const hidedogbtn = document.getElementById("hidedogbtn");
  hidedogbtn.style.display = "none";
  const revealdogbtn = document.getElementById("revealDog");
  revealdogbtn.style.backgroundColor = "";
  revealdogbtn.style.borderRadius = "";
}

/*showing cow*/
function showCow() {
  const cowImage = document.getElementById("cowImage");
  cowImage.style.display = "block";
  const hidecowbtn = document.getElementById("hidecowbtn");
  hidecowbtn.style.display = "block";
  const revealcowbtn = document.getElementById("revealCow");
  revealcowbtn.style.backgroundColor = "lightgreen";
  revealcowbtn.style.borderRadius = "5px";
}

/*hiding cow and setting back to default*/
function hideCow() {
  cowImage.style.display = "none";
  const hidecowbtn = document.getElementById("hidecowbtn");
  hidecowbtn.style.display = "none";
  const revealcowbtn = document.getElementById("revealCow");
  revealcowbtn.style.backgroundColor = "";
  revealcowbtn.style.borderRadius = "";
}

/*reset zoo back to default*/
function resetZoo() {
  const catImage = document.getElementById("catImage");
  const dogImage = document.getElementById("dogImage");
  const cowImage = document.getElementById("cowImage");
  const hidecatbtn = document.getElementById("hidecatbtn");
  const hidedogbtn = document.getElementById("hidedogbtn");
  const hidecowbtn = document.getElementById("hidecowbtn");
  const revealcatbtn = document.getElementById("revealCat");
  const revealdogbtn = document.getElementById("revealDog");
  const revealcowbtn = document.getElementById("revealCow");
  catImage.style.display = "none";
  hidecatbtn.style.display = "none";
  dogImage.style.display = "none";
  hidedogbtn.style.display = "none";
  cowImage.style.display = "none";
  hidecowbtn.style.display = "none";
  revealcatbtn.style.backgroundColor = "";
  revealcatbtn.style.borderRadius = "";
  revealdogbtn.style.backgroundColor = "";
  revealdogbtn.style.borderRadius = "";
  revealcowbtn.style.backgroundColor = "";
  revealcowbtn.style.borderRadius = "";
  total = 0;
  display.textContent = total;
}

/*setting the animal counter up + functions for it*/

let total = 0;
const display = document.getElementById("animalsOnScreen");
const buttons = document.querySelectorAll(".clicked");

function countAnimals() {
  total++;
  display.textContent = total;
}

function decreaseAnimals() {
  total--;
  display.textContent = total;
}
