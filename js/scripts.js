//showing cat
function showCat() {
  const catImage = document.getElementById("catImage");

  if (catImage.style.display === "block") return; // already shown

  catImage.style.display = "block";

  const hideBtn = document.getElementById("hidecatbtn");
  hideBtn.style.display = "block";

  const revealBtn = document.getElementById("revealCat");
  revealBtn.classList.add("activeBtn");

  document.querySelector(".catCard").classList.add("activeCard");

  countAnimals(); 
}

//hiding cat and setting back to default
function hideCat() {
  const catImage = document.getElementById("catImage");

  if (catImage.style.display === "none") return;

  catImage.style.display = "none";

  const hideBtn = document.getElementById("hidecatbtn");
  hideBtn.style.display = "none";

  const revealBtn = document.getElementById("revealCat");
  revealBtn.classList.remove("activeBtn");
 
  document.querySelector(".catCard").classList.remove("activeCard");

  decreaseAnimals();
}

//showing dog
function showDog() {
  const dogImage = document.getElementById("dogImage");

  if (dogImage.style.display === "block") return; // prevent double count

  dogImage.style.display = "block";

  const hideBtn = document.getElementById("hidedogbtn");
  hideBtn.style.display = "block";

  const revealBtn = document.getElementById("revealDog");
  revealBtn.classList.add("activeBtn");

  document.querySelector(".dogCard").classList.add("activeCard");

  countAnimals();
}

// hiding dog 
function hideDog() {
  const dogImage = document.getElementById("dogImage");

  if (dogImage.style.display === "none") return;

  dogImage.style.display = "none";

  const hideBtn = document.getElementById("hidedogbtn");
  hideBtn.style.display = "none";

  const revealBtn = document.getElementById("revealDog");
  revealBtn.classList.remove("activeBtn");

  document.querySelector(".dogCard").classList.remove("activeCard");
  
  decreaseAnimals();
}

// showing cow 
function showCow() {
  const cowImage = document.getElementById("cowImage");

  if (cowImage.style.display === "block") return;

  cowImage.style.display = "block";

  const hideBtn = document.getElementById("hidecowbtn");
  hideBtn.style.display = "block";

  const revealBtn = document.getElementById("revealCow");
  revealBtn.classList.add("activeBtn");

  document.querySelector(".cowCard").classList.add("activeCard");

  countAnimals();
}

// hiding cow
function hideCow() {
  const cowImage = document.getElementById("cowImage");

  if (cowImage.style.display === "none") return;

  cowImage.style.display = "none";

  const hideBtn = document.getElementById("hidecowbtn");
  hideBtn.style.display = "none";

  const revealBtn = document.getElementById("revealCow");
  revealBtn.classList.remove("activeBtn");

  document.querySelector(".cowCard").classList.remove("activeCard");

  decreaseAnimals();
}

//reset zoo back to default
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

  const catCard = document.querySelector(".catCard");
  const dogCard = document.querySelector(".dogCard");
  const cowCard = document.querySelector(".cowCard");

  catImage.style.display = "none";
  dogImage.style.display = "none";
  cowImage.style.display = "none";

  hidecatbtn.style.display = "none";
  hidedogbtn.style.display = "none";
  hidecowbtn.style.display = "none";

  revealcatbtn.classList.remove("activeBtn");
  revealdogbtn.classList.remove("activeBtn");
  revealcowbtn.classList.remove("activeBtn");

  catCard.classList.remove("activeCard");
  dogCard.classList.remove("activeCard");
  cowCard.classList.remove("activeCard");

  total = 0;
  display.textContent = total;
}

//setting the animal counter up + functions for it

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
