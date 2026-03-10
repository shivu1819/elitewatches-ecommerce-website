const products = [
{ id:1, name:"Rolex Submariner", price:55000, image:"images/watches/rolex.jpg", description:"Luxury diving watch." },
{ id:2, name:"Omega Speedmaster", price:48000, image:"images/watches/omega.jpg", description:"Classic chronograph watch." },
{ id:3, name:"Titan Edge", price:12000, image:"images/watches/titan.jpg", description:"Ultra slim elegant watch." },
{ id:4, name:"Fossil Chronograph", price:9000, image:"images/watches/fossil.jpg", description:"Modern stylish watch." },
{ id:5, name:"Casio GShock", price:7000, image:"images/watches/casio.jpg", description:"Durable sports watch." }
];

function getCart(){
return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart){
localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
}

function addToCart(id){
const cart = getCart();
const product = products.find(p => p.id === id);
const existing = cart.find(item => item.id === id);

if(existing){
existing.qty += 1;
}else{
cart.push({
id:product.id,
name:product.name,
price:product.price,
qty:1
});
}

saveCart(cart);
alert(product.name + " added to cart");
}

function loadProduct(){
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));
const product = products.find(p => p.id === id);
if(!product) return;

document.getElementById("product-image").src = product.image;
document.getElementById("product-name").innerText = product.name;
document.getElementById("product-price").innerText = "₹" + product.price;
document.getElementById("product-desc").innerText = product.description;

document.getElementById("add-btn").onclick = function(){
addToCart(product.id);
};
}

function loadCart(){
const cart = getCart();
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

if(!cartItems) return;

cartItems.innerHTML = "";
let total = 0;

cart.forEach(item => {
const itemTotal = item.price * item.qty;
total += itemTotal;

cartItems.innerHTML += `
<div>
<strong>${item.name}</strong><br>
Price: ₹${item.price}<br>
Quantity: ${item.qty}<br>
Subtotal: ₹${itemTotal}
</div>
`;
});

totalEl.innerText = "₹" + total;
}

function updateCartCount(){
const count = getCart().reduce((sum,item)=>sum+item.qty,0);
document.querySelectorAll("#cart-count").forEach(el=>{
el.innerText = count;
});
}

updateCartCount();