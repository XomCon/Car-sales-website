let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  const cartBody = document.getElementById("cartBody");
  const totalPrice = document.getElementById("totalPrice");
  cartBody.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const subtotal = item.price * item.quantity;
    total += subtotal;

    cartBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>
          <input type="number" min="1" value="${item.quantity}" onchange="updateQuantity(${index}, this.value)">
        </td>
        <td>$${subtotal.toFixed(2)}</td>
        <td>
          <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">Remove</button>
        </td>
      </tr>
    `;
  });

  totalPrice.textContent = `$${total.toFixed(2)}`;
  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateQuantity(index, value) {
  const newQty = parseInt(value);
  if (newQty > 0) {
    cart[index].quantity = newQty;
    renderCart();
  }
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase!");
  cart = [];
  renderCart();
}

window.onload = renderCart;
