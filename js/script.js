const products = [
  {id:1,name:"Apple",category:"fruits",price:2,img:"https://images.pexels.com/photos/39803/pexels-photo-39803.jpeg"},
  {id:2,name:"Bananas",category:"fruits",price:2.2,img:"https://images.pexels.com/photos/461208/pexels-photo-461208.jpeg"},
  {id:5,name:"Orange",category:"fruits",price:2.5,img:"https://c1.peakpx.com/wallpaper/896/853/251/mandarins-oranges-fruit-nature-wallpaper.jpg"},
  {id:7,name:"Mango",category:"fruits",price:3,img:"https://tse2.mm.bing.net/th/id/OIP.rFZNR7wOAEbwfKU_fwBTbwHaE4?pid=Api&P=0&h=180"},
  {id:8,name:"Strawberry",category:"fruits",price:4,img:"https://a-z-animals.com/media/2022/08/iStock-600992808-1024x714.jpg"},
  {id:9,name:"Grapes",category:"fruits",price:2.8,img:"https://tse2.mm.bing.net/th/id/OIP.5TCZVd6NM7i782RvFtkfhwHaE7?pid=Api&P=0&h=180"},
  {id:10,name:"Pineapple",category:"fruits",price:3.5,img:"https://cdn.pixabay.com/photo/2020/04/29/12/47/pineapple-5108775_1280.jpg"},
  {id:11,name:"Watermelon",category:"fruits",price:5,img:"https://feeds.abplive.com/onecms/images/uploaded-images/2022/03/13/1368370080abb710cc3577479e52c606_original.jpg"},
  {id:12,name:"Papayas",category:"fruits",price:3.2,img:"https://tse3.mm.bing.net/th/id/OIP.JPDc2VJWQo38DldOwvR3AQHaE2?pid=Api&P=0&h=180"},
  {id:13,name:"Blueberry",category:"fruits",price:6,img:"https://tse1.mm.bing.net/th/id/OIP.6lqhYDjXyG2NQn9RTESFagHaE8?pid=Api&P=0&h=180"},
  {id:3,name:"Carrots",category:"vegetables",price:2.5,img:"https://tse2.mm.bing.net/th/id/OIP.LMUg3PHpKVPDYI76OYXwDgHaE7?pid=Api&P=0&h=180"},
  {id:4,name:"Tomatoes",category:"vegetables",price:2,img:"https://tse4.mm.bing.net/th/id/OIP.mrQpA0QUrP80zYDNumav-QHaE8?pid=Api&P=0&h=180"},
  {id:6,name:"Cucumber",category:"vegetables",price:2.8,img:"https://tse1.mm.bing.net/th/id/OIP.bpN5qCxCHHZwkRxFvU61zQHaEo?pid=Api&P=0&h=180"},
  {id:14,name:"Spinach",category:"vegetables",price:2,img:"https://tse3.mm.bing.net/th/id/OIP.LAiDSADCqakUuZ9a2NSnHgHaE8?pid=Api&P=0&h=180"},
  {id:15,name:"Broccolis",category:"vegetables",price:2.5,img:"https://tse1.mm.bing.net/th/id/OIP.Iwpd-0C3ziKGXuYSTMATxgHaE6?pid=Api&P=0&h=180"},
  {id:16,name:"Cauliflower",category:"vegetables",price:2,img:"https://tse2.mm.bing.net/th/id/OIP.IoGVtyNEwJVNfCsVE3N-7QHaE6?pid=Api&P=0&h=180"},
  {id:17,name:"Potatoes",category:"vegetables",price:3.2,img:"https://tse3.mm.bing.net/th/id/OIP.-hl0EI-PURFiuJAcse6LmAHaE5?pid=Api&P=0&h=180"},
  {id:18,name:"Onions",category:"vegetables",price:3,img:"https://cdn.pixabay.com/photo/2016/06/02/01/35/vegetables-1430062_1280.jpg"},
  {id:19,name:"Bell Peppers",category:"vegetables",price:2.3,img:"https://tse2.mm.bing.net/th/id/OIP.5TTALfE3ogtJDVUXomgfVgHaE8?pid=Api&P=0&h=180"},
  {id:20,name:"Cabbage",category:"vegetables",price:2,img:"https://tse2.mm.bing.net/th/id/OIP.QW6PdCh3S_gXafAMMS6SAAHaEJ?pid=Api&P=0&h=180"},
  {id:21,name:"Guavas",category:"fruits",price:2.4,img:"https://www.health.com/thmb/XlWTD8TZF5574DVtMEfD-XSj5Lg=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Guava-15d1050d22034909bfca038ef1f8aaa2.jpg"},
  {id:22,name:"Lady's Fingers",category:"vegetables",price:2,img:"https://khetose.com/wp-content/uploads/2025/06/lady-finger.webp"},
  {id:24,name:"Dragon Fruit",category:"fruits",price:2.8,img:"https://www.bhg.com/thmb/zzTjnCIn2KIU3iSo5hZDqF8giBY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sliced-dragon-fruit-0822-26e01e3150fe4a629da202651a82369a.jpg"},
  {id:23,name:"Green Beans",category:"vegetables",price:2.3,img:"https://www.thespruceeats.com/thmb/9TomfdbjBFrHfr7fpfAAQtKnK9w=/2038x1471/filters:fill(auto,1)/GettyImages-183245863-5948a9235f9b58d58a920edb.jpg"},
  {id:25,name:"Garlic",categor:"vegetables",price:1.5,img:"https://i.guim.co.uk/img/media/43442656c722147e053264b6b914b3258642db2e/0_37_3812_2290/master/3812.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=24943c703401dec3d0e8e0da56fec7aa"},
  {id:26,name:"Pomegranate",category:"fruits",price:2,img:"https://images.stockcake.com/public/e/0/1/e01ede9f-e42d-4db1-8e6b-9e806b3bf3e6_large/ripe-pomegranate-halves-stockcake.jpg"},
  {id:28,name:"lemon",category:"fruits",price:1.8,img:"https://www.thewasabicompany.co.uk/cdn/shop/files/meyer-lemons.webp?v=1743506369"},
  {id:27,name:"Beet Root",category:"vegetables",price:2.4,img:"https://www.shutterstock.com/image-photo/red-beetroot-cross-section-isolated-600nw-2445739343.jpg"}
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];


const modeBtn = document.getElementById('modeToggle');
if(modeBtn){
    modeBtn.addEventListener('click', ()=>{
        document.body.classList.toggle('bg-dark');
        document.body.classList.toggle('text-light');
        modeBtn.textContent = document.body.classList.contains('bg-dark') ? 'Light Mode' : 'Dark Mode';
    });
}


function displayProducts(list){
    const container = document.getElementById('product-list');
    if(!container) return;
    container.innerHTML = '';
    list.forEach(p=>{
        container.innerHTML += `
        <div class="col-sm-6 col-md-4 col-lg-3 mb-4">
            <div class="card h-100 shadow-sm">
                <img src="${p.img}" class="card-img-top" alt="${p.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text">$${p.price}</p>
                    <div class="mt-auto">
                        <input type="number" min="1" value="1" class="form-control mb-2 quantity-input" id="qty-${p.id}">
                        <button class="btn btn-success w-100" onclick="addToCart(${p.id})">Add to Cart</button>
                    </div>
                </div>
            </div>
        </div>`;
    });
}


function addToCart(id){
    const qty = parseInt(document.getElementById(`qty-${id}`).value);
    const product = products.find(p=>p.id === id);
    const existing = cart.find(item => item.id === id);
    if(existing){
        existing.quantity += qty;
    } else {
        cart.push({...product, quantity: qty});
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} added to cart`);
}

function updateCartCount(){
    const count = document.getElementById('cart-count');
    if(count){
        let totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
        count.textContent = totalQty;
    }
}


const categoryFilter = document.getElementById('categoryFilter');
if(categoryFilter){
    categoryFilter.addEventListener('change', ()=>{
        const val = categoryFilter.value;
        displayProducts(val === 'all' ? products : products.filter(p=>p.category===val));
    });
}


const searchInput = document.getElementById('searchInput');
if(searchInput){
    searchInput.addEventListener('input', ()=>{
        const val = searchInput.value.toLowerCase();
        displayProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
    });
}


const checkoutContainer = document.getElementById('checkout-items');
if(checkoutContainer){
    let total = 0;
    if(cart.length === 0) checkoutContainer.innerHTML = '<div class="mb-3">Cart is empty.</div>';
    cart.forEach((item, i)=>{
        total += item.price * item.quantity;
        checkoutContainer.innerHTML += `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <div>
                <b>${item.name}</b> x ${item.quantity}
            </div>
            <div>$${(item.price*item.quantity).toFixed(2)}</div>
        </div>`;
    });
    document.getElementById('total-price').textContent = total.toFixed(2);

    document.getElementById('place-order').addEventListener('click', ()=>{
        if(cart.length>0){
            orders.push(...cart);
            localStorage.setItem('orders', JSON.stringify(orders));
            cart = [];
            localStorage.setItem('cart', JSON.stringify(cart));
            alert('Order placed successfully!');
            window.location.href = "orders.html";
        } else alert('Cart is empty');
    });
}

const orderList = document.getElementById('order-list');
if(orderList){
    if(orders.length === 0){
        orderList.innerHTML = `<li class="list-group-item">No orders yet</li>`;
    } else {
        orders.forEach(o=>{
            orderList.innerHTML += `<li class="list-group-item">${o.name} x ${o.quantity} - $${(o.price*o.quantity).toFixed(2)}</li>`;
        });
    }
}


displayProducts(products);
updateCartCount();