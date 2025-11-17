function loadCatalog() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "data/products.json", true);
  xhr.onload = function () {
    const products = JSON.parse(xhr.responseText);
    let html = '<div class="module"><h2>Product Catalog</h2>';
    products.forEach(p => {
      html += `<div>${p.name} - ₹${p.price} <button onclick="addToCart('${p.name}')">Add</button></div>`;
    });
    html += '</div>';
    document.getElementById("catalog").innerHTML = html;
  };
  xhr.send();
}
loadCatalog();