let cart = [];

function addToCart(item) {
  cart.push(item);
  renderCart();
}

function renderCart() {
  let html = '<div class="module"><h2>Cart</h2>';
  cart.forEach((item, i) => {
    html += `<div>${item} <button onclick="removeFromCart(${i})">Remove</button></div>`;
  });
  html += '</div>';
  document.getElementById("cart").innerHTML = html;
}