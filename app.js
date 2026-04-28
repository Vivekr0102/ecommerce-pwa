// app.js
const products = [
  { id: 1, name: "Wireless Headphones", price: "$49" },
  { id: 2, name: "Leather Wallet", price: "$29" },
  { id: 3, name: "Running Shoes", price: "$89" },
  { id: 4, name: "Smart Watch", price: "$99" }
];

const container = document.getElementById("products");

products.forEach(product => {
  container.innerHTML += `
    <div class="card">
      <h3>${product.name}</h3>
      <p>${product.price}</p>
      <button onclick="addToCart('${product.name}')">Add to Cart</button>
    </div>
  `;
});

function addToCart(name){
  alert(name + " added to cart");
}

// Register Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch(error => console.log(error));
}