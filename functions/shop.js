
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

// fetching products to render

fetch('../data/products.json')
.then( response =>{
  return response.json()
})

.then( products =>{
  
  const productContainer = document.getElementById('products')

  products.forEach(product =>{
    productContainer.innerHTML += `
    
    <div>
    
      <img src = "${product.image}" alt = "${product.image}">

      <h3>${product.name}</h3>

      

      <p>${product.price}</p>

      <button onclick="addToCart(${product.id})" style=" background-color: transparent; color: #fff;";><i class="fa-solid fa-cart-shopping" style=" font-weight: bold; font-size: 20px;"></i></button>
    
    
    
    
    </div>
    
    `
  })
})

let cartCount = 0;


function addToCart(){
  if(addToCart){
    cartCount++;

    document.querySelector('.cart-count').innerHTML = cartCount;
  }
}



