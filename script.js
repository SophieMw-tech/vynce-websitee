const products = [
  {id:1, name:"Sneakers", price:50, image:"images/sneakers.jpg"},
  {id:2, name:"Dress", price:80, image:"images/dress.jpg"},
  {id:3, name:"Necklace", price:30, image:"images/jewelery.jpg"},
  {id:4, name:"Hoodie", price:60, image:"images/hoodie.jpg"},
  {id:5, name:"Bracelet", price:25, image:"images/bracelet.jpg"},
  {id:6, name:"Heels", price:70, image:"images/heels.jpg"},
  {id:7, name:"T-Shirt", price:20, image:"images/t-shirt.jpg"},
  {id:8, name:"Jacket", price:100, image:"images/jacket.jpg"}
];


function displayProducts() {
 const container = document.getElementById('products');
  if (!container) return;
  products.forEach(p => {
    const item = document.createElement('div');
    item.innerHTML = `
      <img src="${p.image}" alt="${p.name}" style="width:150px;height:auto;">
      <p>${p.name} - $${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    container.appendChild(item);
  });
}

function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

displayProducts();
