const fproducts = document.getElementById('featured-products');

window.addEventListener('load', () => {
  document.querySelector('.hero-img').classList.add('animate');
});



const elements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, {
    threshold: 0.2
});

elements.forEach(el => observer.observe(el));




let cart = [];
let cartCount = 0;

// FETCH PRODUCTS
fetch('../data/carts.json')
.then(res => res.json())
.then(products => {
  const pContainer = document.getElementById('products');

  products.forEach(product => {
    pContainer.innerHTML += `
      <div>
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <button onclick='addToCart(${JSON.stringify(product)})'>
          🛒
        </button>
      </div>
    `;
  });
});

// ADD TO CART
function addToCart(product){
  cart.push(product);
  cartCount++;

  document.querySelector('.cart-count').innerText = cartCount;

  renderCart();
}

// SHOW / HIDE CHECKOUT
function toggleCheckout(){
  document.getElementById('checkout').classList.toggle('hidden');
}

// RENDER CART ITEMS
function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const totalPriceEl = document.getElementById('total-price');

  cartItems.innerHTML = '';

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    //  FORCE price to be a number (handles "$20" or "20")
    let price = parseFloat(cart[i].price.toString().replace(/[^0-9.]/g, ''));

    total += price;

    cartItems.innerHTML += `
      <div>
        <h4>${cart[i].name}</h4>
        <p>$${price}</p>
      </div>
    `;
  }

  //  FINAL TOTAL (always correct)
  totalPriceEl.innerText = total.toFixed(2);
}






