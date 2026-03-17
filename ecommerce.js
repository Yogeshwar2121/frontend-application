const products = [
    
    { name: "Wireless Headphones", price: 99, cat: "electronics", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { name: "Smart Watch", price: 199, cat: "electronics", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400" },
    { name: "Laptop Pro", price: 1299, cat: "electronics", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" },
    
    
    { name: "Denim Jacket", price: 59, cat: "clothes", img: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=400" },
    { name: "Cotton T-Shirt", price: 25, cat: "clothes", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
    { name: "Running Shoes", price: 85, cat: "clothes", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400" },

    
    { name: "Coffee Maker", price: 45, cat: "appliances", img: "https://images.unsplash.com/photo-1520970014086-2208d157c9e2?w=400" },
    { name: "Air Purifier", price: 150, cat: "appliances", img: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400" },
    { name: "Electric Kettle", price: 30, cat: "appliances", img: "https://images.unsplash.com/photo-1594212699903-ec8a3ecc50f1?w=400" }
];

const display = document.getElementById('product-display');
const cartCount = document.getElementById('cart-count');
let count = 0;

function filterProducts(category) {
    
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    
    display.innerHTML = "";
    const filtered = category === 'all' ? products : products.filter(p => p.cat === category);

    filtered.forEach(p => {
        display.innerHTML += `
            <div class="card">
                <img src="${p.img}" alt="${p.name}">
                <span class="category-tag">${p.cat}</span>
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <button class="add-btn" onclick="addOne()">Add to Cart</button>
            </div>
        `;
    });
}

function addOne() {
    count++;
    cartCount.innerText = count;
}


filterProducts('all');