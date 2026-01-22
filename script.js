let count = 0;

const counterDisplay = document.getElementById("counter-display");
const incrementBtn = document.getElementById("increment-btn");
const decrementBtn = document.getElementById("decrement-btn");

incrementBtn.addEventListener("click", function() {
    count++;
    counterDisplay.textContent = count;
});

decrementBtn.addEventListener("click", function() {
    count--;
    counterDisplay.textContent = count;
});
