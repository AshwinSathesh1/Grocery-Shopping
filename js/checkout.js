document.getElementById("checkout").innerHTML = `
  <div class="module">
    <h2>Checkout</h2>
    <button onclick="checkout()">Place Order</button>
  </div>
`;

function checkout() {
  alert("Order placed!");
  cart = [];
  renderCart();
}