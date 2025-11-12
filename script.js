let products = [];
let cart = [];

// Fetch products from JSON
fetch('products.json')
    .then(response => response.json())
    .then(data => {
        products = data;
        renderProducts();
    });

// Render products
function renderProducts() {
    const productGrid = document.querySelector('#product-grid');
    productGrid.innerHTML = '';
    products.forEach(product => {
        const productCard = `
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                <div class="relative">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover" loading="lazy">
                    <span class="absolute top-2 left-2 bg-${product.brand === 'Nike' ? 'nike-orange' : 'adidas-blue'} text-white px-2 py-1 text-sm rounded">${product.brand}</span>
                </div>
                <div class="p-4">
                    <h3 class="font-semibold text-lg mb-2">${product.name}</h3>
                    <p class="text-gray-600 text-sm mb-3">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-gray-900">$${product.price}</span>
                        <button class="add-to-cart-btn bg-${product.brand === 'Nike' ? 'nike-black' : 'adidas-blue'} hover:bg-gray-800 text-white px-4 py-2 rounded transition duration-300" data-product-id="${product.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        productGrid.innerHTML += productCard;
    });

    // Add event listeners to the new buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            addToCart(productId);
        });
    });
}

// Navigation handler
function handleNavigation(event) {
    event.preventDefault();
    const linkText = event.target.textContent;
    alert("Navigating to: " + linkText);
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === parseInt(productId));
    if (product) {
        cart.push(product);
        updateCartCount();
        alert(product.name + " added to cart!");
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.fa-shopping-cart').nextElementSibling;
    cartCount.textContent = cart.length;
}

// Newsletter subscription
const newsletterForm = document.querySelector('input[type="email"]');
if (newsletterForm) {
    newsletterForm.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const email = this.value;
            if (email && email.includes('@')) {
                alert("Thank you for subscribing with: " + email);
                this.value = "";
            } else {
                alert("Please enter a valid email address");
            }
        }
    });
}
