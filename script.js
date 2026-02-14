let increaseBtn = document.querySelector("#incr");
let decreaseBtn = document.querySelector("#decr");
let reserBtn = document.querySelector("#reset");
let h1 = document.querySelector("h1");

let counter = 0;

increaseBtn.addEventListener("click", function () {
  counter++;
  h1.innerHTML = counter;
});

decreaseBtn.addEventListener("click", function () {
  counter--;
  h1.innerHTML = counter;
});

reserBtn.addEventListener("click", function () {
  let count = 0;
  h1.innerHTML = count;
});
