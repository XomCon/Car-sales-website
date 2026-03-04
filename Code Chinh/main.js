const bikes = [
  // Toyota
  { name: "Toyota Land Cruiser 300", price: 4200000000, image: "image/21.webp" },
  { name: "Toyota Supra GR", price: 3800000000, image: "image/22.jpg" },

  // Volkswagen
  { name: "Volkswagen Touareg R", price: 3500000000, image: "image/23.png" },
  { name: "Volkswagen Arteon R-Line", price: 2800000000, image: "image/24.webp" },

  // Hyundai
  { name: "Hyundai Palisade Calligraphy", price: 2400000000, image: "image/25.webp" },
  { name: "Hyundai Ioniq 5 N", price: 2200000000, image: "image/26.webp" }
];


let users = JSON.parse(localStorage.getItem('users') || '[]');
let currentUser = localStorage.getItem('userLogin') || "";

function renderBikes(data) {
  const list = document.getElementById("bikeList");
  list.innerHTML = "";
  data.forEach(bike => {
    list.innerHTML += `
      <div class="col-md-4">
        <div class="card h-100">
          <img src="${bike.image}" class="card-img-top" alt="${bike.name}">
          <div class="card-body">
            <h5 class="card-title">${bike.name}</h5>
            <p class="card-text">Price: ${bike.price.toLocaleString()} VND</p>
            <button class="btn btn-success" onclick="buyBike('${bike.name}', ${bike.price}, '${bike.image}')">Buy Now</button>
          </div>
        </div>
      </div>
    `;
  });
}

function filterBikes() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const results = bikes.filter(b => b.name.toLowerCase().includes(keyword));
  renderBikes(results);
}

function buyBike(name, price, image) {
  if (!currentUser) {
    // Save pending product
    localStorage.setItem('pendingBuy', JSON.stringify({ name, price, image }));
    alert("Please log in to purchase.");
    // Show login modal
    new bootstrap.Modal(document.getElementById('loginModal')).show();
    return;
  }

  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(b => b.name === name);
  if (item) item.quantity++;
  else cart.push({ name, price, image, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} has been added to your cart.`);
}

function updateUserArea() {
  const userArea = document.getElementById("userArea");
  if (currentUser) {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link">Hello, ${currentUser}</a></li>
      <li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout</a></li>
      <li class="nav-item"><a class="nav-link" href="Account.html" onclick="Account()">Account</a></li>
    `;
  } else {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#registerModal">Register</a></li>
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a></li>
    `;
  }
}

function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  if (!username || !password) return alert("Please fill in all fields.");
  if (users.find(u => u.username === username)) return alert("Username already exists.");
  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));
  alert("Registration successful. Please log in.");

  // Đóng modal đăng ký và mở modal đăng nhập
  const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
  registerModal.hide();

  const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  loginModal.show();

  document.getElementById("regUsername").value = "";
  document.getElementById("regPassword").value = "";
}


function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const found = users.find(u => u.username === username && u.password === password);
  if (!found) return alert("Invalid username or password.");
  currentUser = username;
  localStorage.setItem('userLogin', username);
  updateUserArea();
  alert("Login successful.");

  // Đóng modal đăng nhập và chuyển về trang Home
  const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
  loginModal.hide();

  window.location.href = "index.html"; // chuyển về trang Home

  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
}


function logout() {
  localStorage.removeItem('userLogin');
  currentUser = "";
  updateUserArea();
  alert("You have logged out.");
}

function showContact() {
  alert("Contact us at: support@motorbikestore.com");
}

renderBikes(bikes);
updateUserArea();
