// ====== PRODUCTS DATA ======
const products = [
  {
    id: 1,
    name: "Men's T-Shirt",
    price: 799,
    image: "images/mens_tshirt.jpg" // Add product image (men's tshirt)
  },
  {
    id: 2,
    name: "Women's Jacket",
    price: 1499,
    image: "images/womens_jacket.jpg" // Add product image (women's jacket)
  },
  {
    id: 3,
    name: "Sneakers",
    price: 1999,
    image: "images/sneakers.jpg" // Add product image (shoes)
  },
  {
    id: 4,
    name: "Wrist Watch",
    price: 999,
    image: "images/watch.jpg" // Add product image (watch)
  }
];

let cart = [];

// ====== RENDER PRODUCTS ======
const productList = document.getElementById("product-list");
products.forEach(product => {
  const div = document.createElement("div");
  div.classList.add("product");
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}"> <!-- Add relevant image -->
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// ====== ADD TO CART ======
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// ====== UPDATE CART ======
function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartCount = document.getElementById("cart-count");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - ₹${item.price} 
      <button onclick="removeFromCart(${index})">Remove</button></p>
    `;
    cartItems.appendChild(div);
  });

  cartCount.innerText = cart.length;
  cartTotal.innerText = total;
}

// ====== REMOVE FROM CART ======
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// ====== CHECKOUT ======
document.getElementById("checkout-btn").addEventListener("click", () => {
  document.getElementById("checkout").classList.remove("hidden");
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Order placed successfully!");
  cart = [];
  updateCart();
  document.getElementById("checkout").classList.add("hidden");
});
