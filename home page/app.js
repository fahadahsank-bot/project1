/* ------------------ FOOD ITEMS LIST ------------------ */
const foodItems = [
  { name: "Burger", price: 120, img: "https://uxwing.com/wp-content/themes/uxwing/download/food-drink/burger-fries-icon.png" },
  { name: "Pizza", price: 250, img: "https://pngate.com/product/3d-icons-street-food-pizza-donut-fries-and-burger-free-png/191px-3d-pizza-icon.png" },
  { name: "Fries", price: 90, img: "https://uxwing.com/wp-content/themes/uxwing/download/food-drink/french-fries-icon.png" },
  { name: "Donut", price: 70, img: "https://pngate.com/product/3d-icons-street-food-pizza-donut-fries-and-burger-free-png/191px-3d-donut-icon.png" },
  { name: "Ice Cream", price: 60, img: "https://creativetacos.com/wp-content/uploads/2019/12/ice-cream-icon.png" },
  { name: "Coffee", price: 80, img: "https://creativetacos.com/wp-content/uploads/2019/12/coffee-icon.png" },
  { name: "Sandwich", price: 110, img: "https://creativetacos.com/wp-content/uploads/2019/12/sandwich-icon.png" },
  { name: "Taco", price: 150, img: "https://creativetacos.com/wp-content/uploads/2019/12/taco-icon.png" },
  { name: "Noodles", price: 140, img: "https://creativetacos.com/wp-content/uploads/2019/12/noodles-icon.png" },
  { name: "Cake", price: 190, img: "https://creativetacos.com/wp-content/uploads/2019/12/cake-icon.png" },
  { name: "Soda", price: 50, img: "https://creativetacos.com/wp-content/uploads/2019/12/soda-icon.png" },
  { name: "Ice Pop", price: 65, img: "https://creativetacos.com/wp-content/uploads/2019/12/ice-pop-icon.png" },
  { name: "Hot Dog", price: 150, img: "https://creativetacos.com/wp-content/uploads/2019/12/hot-dog-icon.png" },
  { name: "Pizza Slice", price: 200, img: "https://creativetacos.com/wp-content/uploads/2019/12/pizza-slice-icon.png" },
  { name: "Chole Bhature", price: 160, img: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Chole_Bhature.jpg" },
  { name: "Dosa", price: 140, img: "https://upload.wikimedia.org/wikipedia/commons/4/43/Masala_Dosa.jpg" },
  { name: "Samosa", price: 30, img: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Samosachutney.jpg" },
  { name: "Tandoori Chicken", price: 280, img: "https://upload.wikimedia.org/wikipedia/commons/3/34/Tandoori_Chicken.JPG" },
  { name: "Paneer Tikka", price: 200, img: "https://upload.wikimedia.org/wikipedia/commons/3/39/Paneer_Tikka.JPG" },
  { name: "Milkshake", price: 130, img: "https://images.pexels.com/photos/4144746/pexels-photo-4144746.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" }
];

/* ------------------ DISPLAY FOOD ------------------ */
const list = document.getElementById("foodList");

function displayFood(items) {
  list.innerHTML = "";
  items.forEach(food => {
    list.innerHTML += `
      <div class="card">
        <img src="${food.img}" alt="${food.name}">
        <h3>${food.name}</h3>
        <p>₹${food.price}</p>
        <button onclick="addToCart('${food.name}', ${food.price}, '${food.img}')">Add to Cart</button>
      </div>`;
  });
}
displayFood(foodItems);

/* ------------------ CART SYSTEM ------------------ */
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartIcon();

function addToCart(name, price, img) {
  const item = cart.find(i => i.name === name);
  if (item) item.qty++;
  else cart.push({ name, price, img, qty: 1 });
  saveCart();
}

function changeQty(i, step) {
  cart[i].qty += step;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  saveCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartIcon();
  renderCart();
}

function updateCartIcon() {
  document.getElementById("cartCount").innerText = cart.reduce((a, b) => a + b.qty, 0);
}

document.getElementById("cartIcon").onclick = () => {
  document.getElementById("cartModal").style.display = "flex";
  renderCart();
};

function closeCart() {
  document.getElementById("cartModal").style.display = "none";
}

function renderCart() {
  const display = document.getElementById("cartItems");
  display.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    display.innerHTML = "<p style='text-align:center;opacity:0.7'>Your cart is empty 🛒</p>";
  }

  cart.forEach((item, i) => {
    total += item.qty * item.price;
    display.innerHTML += `
      <div class="cart-card">
        <img src="${item.img}" alt="${item.name}">
        <p>${item.name}<br>₹${item.price}</p>
        <div class="qty-box">
          <button class="qty-btn" onclick="changeQty(${i}, -1)">−</button>
          ${item.qty}
          <button class="qty-btn" onclick="changeQty(${i}, 1)">+</button>
        </div>
        <span class="remove" onclick="removeItem(${i})">✖</span>
      </div>`;
  });
  document.getElementById("cartTotal").innerText = total;
}

function checkout() {
  if (cart.length === 0) return alert("Your cart is empty!");
  alert("Order placed successfully! 🚚");
  cart = [];
  saveCart();
}

/* ------------------ SEARCH ------------------ */
function searchFood() {
  const text = document.getElementById("foodInput").value.toLowerCase();
  const result = foodItems.filter(food => food.name.toLowerCase().includes(text));
  displayFood(result);
}

/* ------------------ DARK MODE ------------------ */
let isDark = localStorage.getItem("dark") === "true";
document.body.classList.toggle("dark", isDark);

const themeToggle = document.createElement("i");
themeToggle.id = "themeToggle";
themeToggle.className = isDark ? "fa-solid fa-sun theme-toggle" : "fa-solid fa-moon theme-toggle";
document.getElementById("header").appendChild(themeToggle);

themeToggle.onclick = () => {
  isDark = !isDark;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("dark", isDark);
  themeToggle.className = isDark ? "fa-solid fa-sun theme-toggle" : "fa-solid fa-moon theme-toggle";
};
