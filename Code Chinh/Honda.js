const cars = [
  // Toyota (10 models)
  { name: "Toyota Camry", price: 1200000000, image: "image/31.webp" },
  { name: "Toyota Corolla", price: 900000000, image: "image/32.jpg" },
  { name: "Toyota Land Cruiser", price: 4200000000, image: "image/33.jpg" },
  { name: "Toyota Fortuner", price: 1100000000, image: "image/34.jpg" },
  { name: "Toyota Hilux", price: 850000000, image: "image/35.jpg" },
  { name: "Toyota Yaris", price: 650000000, image: "image/36.png" },
  { name: "Toyota Vios", price: 550000000, image: "image/37.jpg" },
  { name: "Toyota Avalon", price: 1500000000, image: "image/38.jpg" },
  { name: "Toyota RAV4", price: 1300000000, image: "image/39.jpg" },
  { name: "Toyota Prius", price: 1000000000, image: "image/40.avif" }
];

let currentUser = localStorage.getItem('userLogin') || "";
let users = JSON.parse(localStorage.getItem('users') || '[]');

// Render cars list
function renderBikes(data) {
  const list = document.getElementById("bikeList");
  list.innerHTML = "";
  data.forEach(car => {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card h-100">
          <img src="${car.image}" class="card-img-top" alt="${car.name}">
          <div class="card-body">
            <h5 class="card-title">${car.name}</h5>
            <p class="card-text">Price: ${car.price.toLocaleString()} VND</p>
            <button class="btn btn-success" onclick="buyBike('${car.name}', ${car.price}, '${car.image}')">Buy Now</button>
          </div>
        </div>
      </div>
    `;
  });
}

// Filter cars by keyword
function filterBikes() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const results = cars.filter(c => c.name.toLowerCase().includes(keyword));
  renderBikes(results);
}

// Add car to cart
function buyBike(name, price, image) {
  if (!currentUser) {
    alert("Please log in to purchase.");
    return;
  }

  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  let item = cart.find(c => c.name === name);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} has been added to your cart.`);
}

// Update user display area
function updateUserArea() {
  const userArea = document.getElementById("userArea");
  if (currentUser) {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link">Hello, ${currentUser}</a></li>
      <li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout</a></li>
      <li class="nav-item"><a class="nav-link" href="account.html">Account</a></li>
    `;
  } else {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#registerModal">Register</a></li>
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a></li>
    `;
  }
}

// Register new user
function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  if (!username || !password) return alert("Please fill in all fields.");

  if (users.find(u => u.username === username)) {
    return alert("Username already exists.");
  }

  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));
  alert("Registration successful.");
  document.getElementById("regUsername").value = "";
  document.getElementById("regPassword").value = "";
}

// Login
function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  const found = users.find(u => u.username === username && u.password === password);
  if (!found) return alert("Incorrect username or password.");

  currentUser = username;
  localStorage.setItem('userLogin', username);
  updateUserArea();
  alert("Login successful.");
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
}

// Logout
function logout() {
  localStorage.removeItem('userLogin');
  currentUser = "";
  updateUserArea();
  alert("You have been logged out.");
}

// Contact alert
function showContact() {
  alert("Contact: support@carstore.com");
}

// Initialize page
renderBikes(cars);
updateUserArea();
