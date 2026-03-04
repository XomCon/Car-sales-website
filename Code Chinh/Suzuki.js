// Danh sách xe Hyundai
const bikes = [
  { name: "Hyundai Elantra", price: 750000000, image: "image/1.webp" },
  { name: "Hyundai Santa Fe", price: 1200000000, image: "image/2.webp" },
  { name: "Hyundai Tucson", price: 950000000, image: "image/3.png" },
  { name: "Hyundai Accent", price: 500000000, image: "image/4.webp" },
  { name: "Hyundai Sonata", price: 1100000000, image: "image/5.jpg" },
  { name: "Hyundai Palisade", price: 2000000000, image: "image/6.webp" },
  { name: "Hyundai i20", price: 600000000, image: "image/7.avif" },
  { name: "Hyundai i10", price: 400000000, image: "image/8.webp" },
  { name: "Hyundai Kona", price: 800000000, image: "image/9.jpg" },
  { name: "Hyundai Venue", price: 700000000, image: "image/10.jpg" }
];

// Lấy dữ liệu người dùng
let users = JSON.parse(localStorage.getItem('users') || '[]');
let currentUser = localStorage.getItem('userLogin') || "";

// Hiển thị danh sách xe
function renderBikes(data = bikes) {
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

// Lọc xe theo từ khóa
function filterBikes() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const results = bikes.filter(b => b.name.toLowerCase().includes(keyword));
  renderBikes(results);
}

// Mua xe
function buyBike(name, price, image) {
  if (!currentUser) {
    alert("Please log in to purchase.");
    return;
  }
  let cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(b => b.name === name);
  if (item) {
    item.quantity++;
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} has been added to your cart.`);
}

// Cập nhật phần user
function updateUserArea() {
  const userArea = document.getElementById("userArea");
  if (currentUser) {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link">Hello, ${currentUser}</a></li>
      <li class="nav-item"><a class="nav-link" href="#" onclick="logout()">Logout</a></li>
      <li class="nav-item"><a class="nav-link" href="Account.html">Account</a></li>
    `;
  } else {
    userArea.innerHTML = `
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#registerModal">Register</a></li>
      <li class="nav-item"><a class="nav-link" href="#" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a></li>
    `;
  }
}

// Đăng ký
function register() {
  const username = document.getElementById("regUsername").value.trim();
  const password = document.getElementById("regPassword").value.trim();
  if (!username || !password) return alert("Please fill in all fields.");
  if (users.find(u => u.username === username)) return alert("Username already exists.");
  users.push({ username, password });
  localStorage.setItem('users', JSON.stringify(users));
  alert("Registration successful.");
  document.getElementById("regUsername").value = "";
  document.getElementById("regPassword").value = "";
}

// Đăng nhập
function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const found = users.find(u => u.username === username && u.password === password);
  if (!found) return alert("Invalid username or password.");
  currentUser = username;
  localStorage.setItem('userLogin', username);
  updateUserArea();
  alert("Login successful.");
  document.getElementById("loginUsername").value = "";
  document.getElementById("loginPassword").value = "";
}

// Đăng xuất
function logout() {
  localStorage.removeItem('userLogin');
  currentUser = "";
  updateUserArea();
  alert("You have logged out.");
}

// Liên hệ
function showContact() {
  alert("Contact us at: support@motorbikestore.com");
}

// Khởi tạo khi tải trang
document.addEventListener("DOMContentLoaded", () => {
  renderBikes();
  updateUserArea();
});
