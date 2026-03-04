// Danh sách xe Volkswagen
const volkswagenCars = [
  { name: "Volkswagen Golf", price: 800000000, image: "image/11.avif" },
  { name: "Volkswagen Passat", price: 950000000, image: "image/12.avif" },
  { name: "Volkswagen Touareg", price: 2500000000, image: "image/13.jpg" },
  { name: "Volkswagen Polo", price: 700000000, image: "image/14.webp" },
  { name: "Volkswagen Tiguan", price: 1800000000, image: "image/15.jpg" },
  { name: "Volkswagen Arteon", price: 2000000000, image: "image/16.avif" },
  { name: "Volkswagen T-Roc", price: 1200000000, image: "image/17.jpg" },
  { name: "Volkswagen ID.4", price: 1600000000, image: "image/18.jpg" },
  { name: "Volkswagen Jetta", price: 850000000, image: "image/19.webp" },
  { name: "Volkswagen Passat CC", price: 1350000000, image: "image/20.webp" }
];

// Lấy thông tin người dùng
let users = JSON.parse(localStorage.getItem('users') || '[]');
let currentUser = localStorage.getItem('userLogin') || "";

// Hiển thị danh sách xe
function renderBikes(data = volkswagenCars) {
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

// Lọc xe theo từ khóa tìm kiếm
function filterBikes() {
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const results = volkswagenCars.filter(b => b.name.toLowerCase().includes(keyword));
  renderBikes(results);
}

// Thêm xe vào giỏ hàng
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

// Cập nhật giao diện người dùng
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

// Thông tin liên hệ
function showContact() {
  alert("Contact us at: support@motorbikestore.com");
}

// Khởi tạo
document.addEventListener("DOMContentLoaded", () => {
  renderBikes();
  updateUserArea();
});
