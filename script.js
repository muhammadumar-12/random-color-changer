let btn = document.querySelector("#random-color");
let body = document.querySelector("body");

btn.addEventListener("click", () => {

  let redInput = document.getElementById("red");
  let greenInput = document.getElementById("green");
  let blueInput = document.getElementById("blue");

  let red = redInput.value;
  let green = greenInput.value;
  let blue = blueInput.value;

  if (red === "" && green === "" && blue === "") {

    let r = Math.floor(Math.random() * 255);
    let g = Math.floor(Math.random() * 255);
    let b = Math.floor(Math.random() * 255);

    body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

  } else {

    body.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

    // Clear inputs
    redInput.value = "";
    greenInput.value = "";
    blueInput.value = "";
  }

});