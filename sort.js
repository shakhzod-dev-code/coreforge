const button = document.getElementById("sort-button");
const message = document.getElementById("sort-message");
let lowFirst = true;

function price(card) {
  const text = card.querySelector(".product-meta span").textContent;
  return Number(text.replace("£", ""));
}

button.addEventListener("click", function () {
  document.querySelectorAll(".products-grid").forEach(function (grid) {
    const cards = Array.from(grid.children);
    cards.sort(function (a, b) {
      return lowFirst ? price(a) - price(b) : price(b) - price(a);
    });
    cards.forEach(function (card) {
      grid.appendChild(card);
    });
  });
  message.textContent = lowFirst ? "Lowest price first in each category" : "Highest price first in each category";
  button.textContent = lowFirst ? "Sort by price: high to low" : "Sort by price: low to high";
  lowFirst = !lowFirst;
});

button.hidden = false;
