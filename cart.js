function loadCart() {
  axios.get("https://restaurant.stepprojects.ge/api/Baskets/GetAll")
    .then(response => {
      const basket = response.data;
      renderCart(basket);
    })
    .catch(err => console.error("Error loading cart:", err));
}

function renderCart(basket) {
  const container = document.getElementById("cart-items");
  container.innerHTML = "";
  let total = 0;

  basket.forEach(item => {
    total += item.product.price * item.quantity;

    const row = document.createElement("div");
    row.className = "d-flex justify-content-between align-items-center border-bottom py-2";

    row.innerHTML = `
      <div>
      <img src="${item.product.image}" class="img-thumbnail" width="100px" height="100px">
      <strong>${item.product.name}</strong> - $${item.product.price} × 
        <input type="number" min="1" value="${item.quantity}" class="form-control d-inline-block w-auto ms-2" onchange="updateQuantity(${item.product.id}, this.value)">
      </div>
      <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.product.id})">Remove</button>
    `;

    container.appendChild(row);
  });

  document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;
}

function updateQuantity(productId, newQty) {
  axios.put("https://restaurant.stepprojects.ge/api/Baskets/UpdateBasket", {
    productId: productId,
    quantity: parseInt(newQty)
  })
    .then(() => loadCart())
    .catch(err => console.error("Error updating quantity:", err));
}

function removeFromCart(productId) {
  axios.delete(`https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/${productId}`)
    .then(() => loadCart())
    .catch(err => console.error("Error deleting item:", err));
}

document.addEventListener("DOMContentLoaded", loadCart);