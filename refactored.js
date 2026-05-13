// Refactored Shopping Cart - Module Pattern
// Encapsulates cart logic in an IIFE closure to avoid global scope pollution

const ShoppingCart = (function () {
  const cart = [];

  function addItem(name, quantity, price) {
    cart.push({ name, quantity, price });
  }

  function viewCart() {
    if (cart.length === 0) {
      console.log("The cart is empty.");
      return;
    }

    let total = 0;
    for (const item of cart) {
      const itemTotal = item.quantity * item.price;
      total += itemTotal;
      console.log(`${item.name} (x${item.quantity}) - ${itemTotal.toFixed(2)} TND`);
    }
    console.log(`Total: ${total.toFixed(2)} TND`);
  }

  function removeItem(name) {
    const index = cart.findIndex(item => item.name === name);
    if (index !== -1) {
      cart.splice(index, 1);
    }
  }

  function clearCart() {
    cart.length = 0;
  }

  return {
    addItem,
    viewCart,
    removeItem,
    clearCart,
  };
})();

// Example usage:
// ShoppingCart.addItem("Apple", 2, 1.5);
// ShoppingCart.addItem("Orange", 3, 2.0);
// ShoppingCart.viewCart();
// ShoppingCart.removeItem("Apple");
// ShoppingCart.viewCart();
// ShoppingCart.clearCart();
