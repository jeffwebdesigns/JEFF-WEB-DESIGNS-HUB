const products = [
    { id: 1, name: "Logo Design", price: 1500, img: "images/logo.png" },
    { id: 2, name: "Poster Design", price: 800, img: "images/poster.jpeg" },
    { id: 3, name: "Business Card", price: 500, img: "images/business-card.jpg" },
    { id: 4, name: "Social Media Banner", price: 1000, img: "images/banner.png" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Load products into products.html
function loadProducts() {
    const container = document.getElementById("products-container");
    if(!container) return;
    container.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="">
            <h3>${p.name}</h3>
            <p>KES ${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product.name + " added to cart!");
}

// Load cart items in cart.html
function loadCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalBox = document.getElementById("cart-total");
    if(!cartContainer || !totalBox) return;

    cartContainer.innerHTML = cart.map((item,index) => `
        <div class="cart-item">
            <p>${item.name} — KES ${item.price}</p>
            <button onclick="removeItem(${index})">Remove</button>
        </div>
    `).join("");

    let total = cart.reduce((sum,item) => sum + item.price,0);
    totalBox.innerHTML = `<p>Total: KES ${total}</p><a href="payment.html" class="checkout-btn">Proceed to Checkout</a>`;
}

// Remove item from cart
function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

loadProducts();
loadCart();
