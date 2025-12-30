let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItemsDiv = document.getElementById("cartItems");
let totalDiv = document.getElementById("total");

let totalPrice = 0;

if (cart.length === 0) {
  cartItemsDiv.innerHTML = "<p>Your cart is empty</p>";
} else {

  cart.forEach((item, index) => {
    totalPrice += item.price * item.quantity;

    cartItemsDiv.innerHTML += `
      <div class="col">
        <img src="${item.image}" width="200">
        <p>
          ${item.name}<br>
          <strong>₹${item.price}</strong><br>
          Quantity: ${item.quantity}
        </p>
        <button onclick="removeItem(${index})" id="btn">Remove</button>
      </div>
    `;
  });
}

totalDiv.innerHTML = "Total Price: ₹" + totalPrice;

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

function clearCart() {
  localStorage.removeItem("cart");
  location.reload();
}
