
const products = [
    {
        id: 1,
        name: "Nike Air Max 270",
        description: "Lightweight sneakers with responsive cushioning.",
        price: 125000,
        quantity: 12,
        image: "images/nike_Air_Max_black_sneakers.avif"
    },
    {
        id: 2,
        name: "Adidas Ultraboost 22",
        description: "Comfortable running shoes with soft cushioning.",
        price: 145000,
        quantity: 8,
        image: "images/adidas-ultraboost-22.jpg"
    },
    {
        id: 3,
        name: "Nike Air Force 1",
        description: "Classic everyday sneakers with timeless style.",
        price: 110000,
        quantity: 15,
        image: "images/nike-air-force-1.avif"
    },
    {
        id: 4,
        name: "Puma RS-X",
        description: "Bold retro sneakers with a chunky silhouette.",
        price: 98000,
        quantity: 10,
        image: "images/puma-rs-x.avif"
    },
    {
        id: 5,
        name: "New Balance 574",
        description: "Versatile lifestyle sneakers for everyday wear.",
        price: 115000,
        quantity: 7,
        image: "images/new-balance-574.jpg"
    },
    {
        id: 6,
        name: "Adidas Superstar",
        description: "Iconic sneakers with a distinctive shell toe.",
        price: 95000,
        quantity: 14,
        image: "images/adidas-superstar.jfif"
    },
    {
        id: 7,
        name: "Nike Dunk Low",
        description: "Streetwear sneakers with a clean retro design.",
        price: 135000,
        quantity: 9,
        image: "images/nike-dunk-low.jfif"
    },
    {
        id: 8,
        name: "Converse Chuck Taylor",
        description: "Classic canvas sneakers for casual outfits.",
        price: 65000,
        quantity: 20,
        image: "images/converse-chuck-taylor.jfif"
    },
    {
        id: 9,
        name: "Vans Old Skool",
        description: "Skate-inspired sneakers with signature side stripes.",
        price: 78000,
        quantity: 11,
        image: "images/vans-old-skool.jfif"
    },
    {
        id: 10,
        name: "Reebok Classic Leather",
        description: "Minimal leather sneakers with a clean finish.",
        price: 88000,
        quantity: 6,
        image: "images/reebok-classic-leather.jfif"
    },
    {
        id: 11,
        name: "Nike Revolution 6",
        description: "Everyday running shoes with breathable comfort.",
        price: 72000,
        quantity: 13,
        image: "images/nike-revolution-6.jfif"
    },
    {
        id: 12,
        name: "Adidas Forum Low",
        description: "Retro basketball-inspired sneakers for daily wear.",
        price: 120000,
        quantity: 5,
        image: "images/adidas-forum-low.jfif"
    },
    {
        id: 13,
        name: "New Balance 327",
        description: "Modern retro sneakers with a distinctive profile.",
        price: 130000,
        quantity: 4,
        image: "images/new-balance-327.jfif"
    },
    {
        id: 14,
        name: "Puma Suede Classic",
        description: "Soft suede sneakers with a timeless casual look.",
        price: 85000,
        quantity: 16,
        image: "images/puma-suede-classic.jfif"
    },
    {
        id: 15,
        name: "Nike Pegasus 40",
        description: "Responsive running shoes built for daily training.",
        price: 140000,
        quantity: 3,
        image: "images/nike-pegasus-40.jfif"
    }
];

let cart = JSON.parse(localStorage.getItem("solemate-cart")) || [];

const productGrid = document.querySelector(".product-grid");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const noProductsMessage = document.querySelector("#no-products");
const cartItemsContainer = document.querySelector(".cart-items");
const cartTotal = document.querySelector(".cart-total");

function displayProducts(productList = products) {
    productGrid.innerHTML = "";
    if (productList.length === 0) {
        noProductsMessage.hidden = false;
    }
    else {
        noProductsMessage.hidden = true;
    }

    productList.forEach(function (product) {
        productGrid.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">₦${product.price.toLocaleString()}</p>
                <button class="add-to-cart" data-id="${product.id}"> Add to Cart </button>
            </div>
        </div>
    `;
    });
}

function updateProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    let filteredProducts = products.filter(function (product) {
        return product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
    });

    const sortValue = sortSelect.value;
    if (sortValue === "name-asc") {
        filteredProducts.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    }
    else if (sortValue === "name-desc") {
        filteredProducts.sort(function (a, b) {
            return b.name.localeCompare(a.name);
        });
    }
    else if (sortValue === "price-asc") {
        filteredProducts.sort(function (a, b) {
            return a.price - b.price;
        });
    }
    else if (sortValue === "price-desc") {
        filteredProducts.sort(function (a, b) {
            return b.price - a.price;
        });
    }
    displayProducts(filteredProducts);
}

searchInput.addEventListener("input", function () {
    updateProducts();
});

sortSelect.addEventListener("change", function () {
    updateProducts();
});

productGrid.addEventListener("click", function (event) {
    if (event.target.classList.contains("add-to-cart")) {
        const productId = Number(event.target.dataset.id);

        const selectedProduct = products.find(function (product) {
            return product.id === productId;
        });

        const cartItem = cart.find(function (item) {
            return item.id === productId;
        });

        if (cartItem && cartItem.quantity >= selectedProduct.quantity) {
            return;
        }

        if (cartItem) {
            // Product already exists in cart
            cartItem.quantity++;
        } else {
            // Product is not yet in cart
            cart.push({
                id: selectedProduct.id,
                name: selectedProduct.name,
                price: selectedProduct.price,
                image: selectedProduct.image,
                quantity: 1
            });
        }
        displayCart();
    }
});
cartItemsContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("increase-quantity")) {
        const productId = Number(event.target.dataset.id);
        const cartItem = cart.find(function (item) {
            return item.id === productId;
        });
        const selectedProduct = products.find(function (product) {
            return product.id === productId;
        });
        if (cartItem.quantity < selectedProduct.quantity) {
            cartItem.quantity++;
        }
        displayCart();
    }

    if (event.target.classList.contains("decrease-quantity")) {
        const productId = Number(event.target.dataset.id);

        const cartItem = cart.find(function (item) {
            return item.id === productId;
        });

        if (cartItem.quantity > 1) {
            cartItem.quantity--;
        }

        displayCart();
    }

    if (event.target.classList.contains("remove-item")) {
        const productId = Number(event.target.dataset.id);

        cart = cart.filter(function(item) {
            return item.id !== productId;
        });

        displayCart();
    }

});
updateProducts();

function displayCart() {
    cartItemsContainer.innerHTML = "";
    localStorage.setItem("solemate-cart", JSON.stringify(cart));

    if (cart.length === 0) {
        cartItemsContainer.textContent = "Your cart is empty.";
        cartTotal.textContent = "Total: ₦0";
        return;
    }

    cart.forEach(function (item) {
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>₦${item.price.toLocaleString()}</p>
                <div class="quantity-controls">
                    <button class="decrease-quantity" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="increase-quantity" data-id="${item.id}">+</button>
                </div>
                <button class="remove-item" data-id="${item.id}">Remove</button>
                <p>Subtotal: ₦${(item.price * item.quantity).toLocaleString()}</p>
            </div>
        `;
    });
    const total = cart.reduce(function (sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);
    cartTotal.textContent = `Total: ₦${total.toLocaleString()}`;
}

updateProducts();
displayCart();