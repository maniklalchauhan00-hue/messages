let step = 0;
const screens = document.querySelectorAll(".screen");

function nextStep() {
  if(step < screens.length-1){
    screens[step].classList.remove("active");
    step++;
    screens[step].classList.add("active");
  }
}

