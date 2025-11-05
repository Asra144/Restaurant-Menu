document.querySelectorAll('.nav-link').forEach(tab => {
    tab.addEventListener('click', () => {
      console.log(`Switched to ${tab.textContent} section`);
    });
  });
 
// Initialize an empty cart array to store items
let cart = [];

// Function to add an item to the cart
function addToCart(name, price) {
  // Ensure price is a valid number
  const priceValue = parseFloat(price);
  
  // If price is not a valid number, return and do nothing
  if (isNaN(priceValue)) {
    alert('Invalid price');
    return;
  }

  const item = { name: name, price: priceValue, quantity: 1 };

  // Check if the item already exists in the cart
  let existingItem = cart.find(cartItem => cartItem.name === item.name);

  if (existingItem) {
    // If item exists, increase quantity
    existingItem.quantity += 1;
  } else {
    // If item doesn't exist, add to cart
    cart.push(item);
  }

  updateCartUI();
}

// Function to update the cart UI
function updateCartUI() {
  const cartItemsDiv = document.getElementById('cart-items');
  const cartTotalDiv = document.getElementById('cart-total');
  const cartBadge = document.getElementById('cart-badge');
  const cartContainer = document.getElementById('cart-container');

  // Clear current cart items
  cartItemsDiv.innerHTML = '';

  let total = 0;
  let totalItems = 0;

  // Loop through cart items and display them
  cart.forEach(item => {
    const cartItemDiv = document.createElement('div');
    cartItemDiv.classList.add('cart-item');
    // Calculate total for this item (price * quantity)
    const itemTotal = (item.price * item.quantity).toFixed(2);
    cartItemDiv.innerHTML = `${item.name} (x${item.quantity}) - $${itemTotal}`;
    cartItemsDiv.appendChild(cartItemDiv);

    // Sum up the total price and quantity
    total += item.price * item.quantity;
    totalItems += item.quantity;
  });

  // Display the total price (with 2 decimal places)
  cartTotalDiv.innerHTML = `Total: $${total.toFixed(2)}`;

  // Show the cart container if there are items in the cart
  if (cart.length > 0) {
    cartContainer.style.display = 'block';
    cartBadge.style.display = 'block'; // Show the cart badge
    cartBadge.innerText = totalItems; // Update badge with number of items
  } else {
    cartContainer.style.display = 'none';
    cartBadge.style.display = 'none'; // Hide the cart badge if no items
  }
}

// Add event listeners to "Add to Cart" buttons
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
  button.addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = this.getAttribute('data-price');
    addToCart(name, price);
  });
});

// Show/hide the cart when the cart button is clicked
document.getElementById('cart-btn').addEventListener('click', function () {
  const cartContainer = document.getElementById('cart-container');
  cartContainer.style.display = cartContainer.style.display === 'none' ? 'block' : 'none';
});

// Checkout functionality (optional for now)
document.getElementById('checkout-btn').addEventListener('click', function () {
  alert('Checkout functionality not implemented yet!');
});
// Handle search button click
document.getElementById('search-btn').addEventListener('click', function() {
  const query = document.getElementById('search-input').value;
  if (query) {
    alert(`Searching for: ${query}`);
    // You can implement actual search functionality here
  } else {
    alert('Please enter a search term');
  }
});

// Optional: Handle "Enter" key press for search
document.getElementById('search-input').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    document.getElementById('search-btn').click();
  }
});

  