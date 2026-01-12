const minusBtn = document.getElementById("minus");
const plusBtn = document.getElementById("plus");
const valueEl = document.getElementById("value");

let count = 0;

function updateValue() {
  valueEl.textContent = count;
  valueEl.classList.add("animate");

  setTimeout(() => {
    valueEl.classList.remove("animate");
  }, 300);

  minusBtn.disabled = count === 0;
}

plusBtn.onclick = () => {
  count++;
  updateValue();
};

minusBtn.onclick = () => {
  if (count > 0) {
    count--;
    updateValue();
  }
};

updateValue();
