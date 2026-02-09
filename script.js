let cart = [];

const foodData = {
  lazy: [
    { name:"Burger", imgs:["https://i.imgur.com/7c1XKHa.png","https://i.imgur.com/9w5gYzE.png"], price:5 },
    { name:"Fries", imgs:["https://i.imgur.com/qb9gRzi.png","https://i.imgur.com/3B4OaL0.png"], price:3 }
  ],
  study: [
    { name:"Coffee", imgs:["https://i.imgur.com/ME4lR8L.png","https://i.imgur.com/4JkTg8t.png"], price:2 },
    { name:"Sandwich", imgs:["https://i.imgur.com/Xn1D0Xc.png","https://i.imgur.com/7mOi5Zl.png"], price:4 }
  ],
  date: [
    { name:"Pizza", imgs:["https://i.imgur.com/OfJ1cBt.png","https://i.imgur.com/J3mFb9T.png"], price:6 },
    { name:"Cake", imgs:["https://i.imgur.com/V9wI0Yx.png","https://i.imgur.com/wm9t5Jg.png"], price:4 }
  ],
  party: [
    { name:"Fried Chicken", imgs:["https://i.imgur.com/1o2vPzg.png","https://i.imgur.com/6xG7pP1.png"], price:7 },
    { name:"Tacos", imgs:["https://i.imgur.com/2kgYl6r.png","https://i.imgur.com/8kQ0Fjl.png"], price:5 }
  ]
};

function showFood() {
  const mood = document.getElementById("mood").value;
  const result = document.getElementById("result");
  result.innerHTML = "";

  if(!mood){ result.innerHTML="<p>Please select a mood 😅</p>"; return; }

  const foods = foodData[mood];

  foods.forEach(food => {
    const imgUrl = food.imgs[Math.floor(Math.random()*food.imgs.length)];
    const card = document.createElement("div");
    card.className = "card";

    // Updated button → go to order.html with query string
    card.innerHTML = `
      <img src="${imgUrl}" alt="${food.name}">
      <h3>${food.name} - $${food.price}</h3>
      <p>Perfect choice for your mood 🍽️</p>
      <button onclick="goToOrder('${food.name}', ${food.price}, this)">Add to Cart</button>
    `;
    result.appendChild(card);
  });
}

// New function: navigate to order.html on Add to Cart
function goToOrder(name, price, btn){
  showEmojiPop(btn); // keep the emoji pop
  // redirect to order.html with query parameters
  window.location.href = `order.html?item=${encodeURIComponent(name)}&price=${price}`;
}

// Old cart + emoji pop functionality (optional, you can keep or remove)
function addToCart(name, price, btn){
  cart.push({name, price});
  updateCart();
  showEmojiPop(btn);
}

function updateCart(){
  const cartDiv = document.getElementById("cart");
  const cartItems = document.getElementById("cart-items");
  const totalPrice = document.getElementById("total-price");

  if(!cartDiv) return; // in case cart div not present

  cartDiv.style.display="block";
  cartItems.innerHTML="";

  let total=0;
  cart.forEach(item=>{
    const li=document.createElement("li");
    li.textContent=`${item.name} - $${item.price}`;
    cartItems.appendChild(li);
    total+=item.price;
  });

  totalPrice.textContent=`Total: $${total}`;
}

function checkout(){
  if(cart.length===0){ alert("Your cart is empty 😅"); return; }

  let msg="✅ Your Order:\n";
  cart.forEach(item=>{ msg+=`- ${item.name} : $${item.price}\n`; });
  const total=cart.reduce((sum,item)=>sum+item.price,0);
  msg+=`Total: $${total}\n\nEnjoy your meal! 🍔`;

  alert(msg);

  cart=[];
  updateCart();
  const cartDiv = document.getElementById("cart");
  if(cartDiv) cartDiv.style.display="none";
}

// Emoji pop effect
function showEmojiPop(btn){
  const emoji = document.createElement("span");
  emoji.className = "emoji-pop";
  emoji.textContent = "🍴";
  const rect = btn.getBoundingClientRect();
  const containerRect = document.querySelector(".container").getBoundingClientRect();
  emoji.style.left = (rect.left - containerRect.left + rect.width/2 -10) + "px";
  emoji.style.top = (rect.top - containerRect.top - 20) + "px";
  document.querySelector(".container").appendChild(emoji);
  setTimeout(()=> emoji.remove(), 800);
}
