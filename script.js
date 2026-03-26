document.addEventListener("DOMContentLoaded", () => {
  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const checkoutButton = document.getElementById("checkout-btn");
  const totalPriceDisplay = document.getElementById("total-price");

  const products = [
    { id: 1, name: "Car", price: 29.99 },
    { id: 2, name: "Bike", price: 19.99 },
    { id: 3, name: "Aeroplane", price: 59.9999 },
  ];
  const cart = [];

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
       <span>${product.name} - $${product.price.toFixed(2)} </span>
       <button data-id="${product.id}">Add to Cart</button>`;

    productList.appendChild(productDiv);
  });
  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productId);
      addToCart(product);
    }
  });

  function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1; // increment if already in cart
    } else {
      cart.push({ ...product, quantity: 1 }); // add fresh with quantity 1
    }

    renderCart();
  }
    function removeFromCart(index) {
        cart.splice(index, 1);
        
        renderCart();
        
    }
    
    
cartItems.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const index = parseInt(e.target.getAttribute("data-index"));
    const action = e.target.getAttribute("data-action");

    if (action === "remove") {
      removeFromCart(index);
    } else if (action === "increase") {
      cart[index].quantity += 1;
      renderCart();
    } else if (action === "decrease") {
      if (cart[index].quantity > 1) {
        cart[index].quantity -= 1; // decrement if more than 1
      } else {
        removeFromCart(index); // remove if quantity hits 0
      }
      renderCart();
    }
  }
});
  function renderCart() {
    cartItems.innerText = "";
    let totalPrice = 0;
    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalPrice += item.price * item.quantity;
        const cartItem = document.createElement("div");

        cartItem.innerHTML = `
        ${item.name} - $${item.price.toFixed(2)} 
        <button data-action="decrease" data-index="${index}">-</button>
        ${item.quantity}
        <button data-action="increase" data-index="${index}">+</button>
        <button data-action="remove" data-index="${index}">Remove</button>`;


          cartItems.appendChild(cartItem);
          
        totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;
      });
    } else {
      emptyCartMessage.classList.remove("hidden");
      totalPriceDisplay.textContent = `$0`;
    }
  }

  checkoutButton.addEventListener("click", () => {
    cart.length = 0;
    alert("Checkout Successful");
    renderCart();
  });
});
