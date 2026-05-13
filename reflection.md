# Reflection Report

## What challenges did you face during the refactor?

The main challenge was deciding which design pattern to apply. The procedural version is straightforward — the cart is a global array and every function directly mutates it. During the refactor, I had to think carefully about how to encapsulate the cart state without breaking the existing interface. In the Module pattern, ensuring that the private `cart` variable was truly inaccessible from outside the closure required understanding how IIFEs and closure scope work in JavaScript. Another challenge was keeping the public API identical so that the behavior remained the same after refactoring.

## How did using a design pattern improve the code?

The Module pattern eliminated global variables entirely. In the procedural version, any part of the code could accidentally overwrite the `cart` array or one of its functions. With the Module pattern, the cart data is private and only accessible through the returned public methods. This prevents unintended side effects and makes the code more predictable and easier to debug. The API surface is also explicit — consumers know exactly which operations are available (`addItem`, `viewCart`, `removeItem`, `clearCart`) without worrying about internal implementation details.

## When would you choose a design pattern over procedural code?

Design patterns are useful when a program grows beyond a few functions or when multiple developers work on the same codebase. Procedural code works well for small scripts or prototypes where simplicity and speed matter most. However, as complexity increases — for example, when state needs to be protected, or when the code needs to be tested in isolation — a design pattern like Module or Singleton becomes valuable. Patterns provide a shared vocabulary for structuring code and help enforce boundaries that prevent bugs. I would choose a design pattern whenever the cost of future maintenance outweighs the initial overhead of setting up the pattern.
