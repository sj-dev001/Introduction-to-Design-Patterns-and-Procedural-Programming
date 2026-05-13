# Shopping Cart — Design Patterns & Procedural Programming

A simple JavaScript shopping cart system implemented first with procedural programming, then refactored using the Module design pattern.

## Features

- Add items to the cart (name, quantity, price)
- View all items with individual totals and grand total
- Remove an item by name
- Clear the entire cart

## Tech Stack

- JavaScript (Node.js or browser)

## Files

| File             | Description                                    |
| ---------------- | ---------------------------------------------- |
| `procedural.js`  | Procedural version — uses global variables      |
| `refactored.js`  | Module pattern version — encapsulated via IIFE  |
| `reflection.md`  | Reflection report on the refactoring process    |

## Usage

### Procedural version

```js
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();
// Apple (x2) - 3.00 TND
// Orange (x3) - 6.00 TND
// Total: 9.00 TND

removeItem("Apple");
viewCart();
// Orange (x3) - 6.00 TND
// Total: 6.00 TND
```

### Module pattern version

```js
ShoppingCart.addItem("Apple", 2, 1.5);
ShoppingCart.addItem("Orange", 3, 2.0);
ShoppingCart.viewCart();
ShoppingCart.removeItem("Apple");
ShoppingCart.viewCart();
ShoppingCart.clearCart();
```

## Running the code

**Node.js:**
```bash
node procedural.js
node refactored.js
```

**Browser:** Open the file in your browser console and paste the code.

## Folder Structure

```
.
├── procedural.js
├── refactored.js
├── reflection.md
└── README.md
```
