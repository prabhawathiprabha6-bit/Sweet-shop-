// IMPORTANT: Replace this number with your shop's WhatsApp number including country code.
const SHOP_WHATSAPP = ""; // Add your number with India country code, digits only. Example: 919876543210
const products = [
 {id:1,name:"Kaju Katli",category:"Traditional Sweets",price:480,unit:"250 g",desc:"A timeless cashew-rich classic.",img:"https://images.unsplash.com/photo-1605197161470-5d6e6c3e3f4f?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Motichoor Laddu",category:"Traditional Sweets",price:220,unit:"250 g",desc:"Soft, festive and full of flavour.",img:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Mysore Pak",category:"Traditional Sweets",price:260,unit:"250 g",desc:"A rich South Indian favourite.",img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Milk Peda",category:"Milk Sweets",price:240,unit:"250 g",desc:"Delicate, creamy and delicious.",img:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Badam Halwa",category:"Dry Fruit Sweets",price:360,unit:"250 g",desc:"A rich almond treat for special days.",img:"https://images.unsplash.com/photo-1606471191009-63994c53433b?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Mixture",category:"Savouries",price:160,unit:"250 g",desc:"A crunchy tea-time companion.",img:"https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Premium Gift Box",category:"Gift Boxes",price:699,unit:"500 g",desc:"A thoughtful assortment to share.",img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Festival Sweet Box",category:"Festival Specials",price:899,unit:"750 g",desc:"A celebratory mix for every occasion.",img:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80"}
];
let cart = JSON.parse(localStorage.getItem("sweetHouseCart") || "[]");
const $ = s => document.querySelector(s);
const money = n => "₹" + n.toLocaleString("en-IN");
function saveCart(){localStorage.setItem("sweetHouseCart",JSON.stringify(cart));renderCart();}
function renderProducts(category="All"){
 const shown=category==="All"?products:products.filter(p=>p.category===category);
 $("#productGrid").innerHTML=shown.map(p=>`<article class="product-card"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.opacity='.25'"><div class="product-info"><span class="product-category">${p.category} · ${p.unit}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+ Add</button></div></div></article>`).join("");
}
function renderCart(){
 const count=cart.reduce((s,i)=>s+i.qty,0), total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);$("#checkoutTotal").textContent=money(total);
 $("#cartItems").innerHTML=cart.length?cart.map(i=>`<div class="cart-row"><div><b>${i.name}</b><small>${i.unit} · ${money(i.price)} each</small><small>${money(i.price*i.qty)}</small></div><div class="qty-controls"><button data-qty="${i.id}" data-change="-1" aria-label="Decrease ${i.name} quantity">−</button><span>${i.qty}</span><button data-qty="${i.id}" data-change="1" aria-label="Increase ${i.name} quantity">+</button></div></div>`).join(""):'<p class="empty-cart">Your cart is waiting for something sweet.</p>';
}
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200);}
function openCart(){ $("#cartDrawer").classList.add("open");$("#cartBackdrop").classList.add("show");$("#cartDrawer").setAttribute("aria-hidden","false");$("#cartClose").focus();}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#cartBackdrop").classList.remove("show");$("#cartDrawer").setAttribute("aria-hidden","true");}
$("#productGrid").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});saveCart();showToast(`${p.name} added to your cart`);});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=Number(b.dataset.qty),item=cart.find(x=>x.id===id);item.qty+=Number(b.dataset.change);if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();});
$("#categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));renderProducts(b.dataset.category);});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#cartBackdrop").addEventListener("click",closeCart);
$("#checkoutBtn").addEventListener("click",()=>{if(!cart.length){showToast("Please add an item first");return;}closeCart();$("#checkoutDialog").showModal();});
$("#checkoutClose").addEventListener("click",()=>$("#checkoutDialog").close());
$("#checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){$("#formMessage").textContent="Your cart is empty.";return;}
 if(!/^\d{10,15}$/.test(SHOP_WHATSAPP)){ $("#formMessage").textContent="WhatsApp ordering is almost ready. Please add the shop WhatsApp number in script.js before accepting orders.";return;}
 const f=new FormData(e.currentTarget),name=f.get("customerName").trim(),phone=f.get("phone").trim(),method=f.get("fulfilment"),address=f.get("address").trim(),notes=f.get("notes").trim();
 if(method==="Local delivery"&&!address){$("#formMessage").textContent="Please enter your delivery address.";return;}
 const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const lines=cart.map(i=>`• ${i.name} (${i.unit}) × ${i.qty} = ${money(i.price*i.qty)}`).join("\n");
 const message=`Hello Sweets shop! I would like to place an order.\n\nName: ${name}\nCustomer phone: ${phone}\nOrder method: ${method}\n${method==="Local delivery"?"Address: "+address+"\n":""}\nItems:\n${lines}\n\nSubtotal: ${money(total)}\n${notes?"Notes: "+notes+"\n":""}\nPlease confirm availability and final charges. Thank you!`;
 window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener");
 $("#formMessage").textContent="WhatsApp order message prepared. Send it in WhatsApp to complete your request.";
 cart=[];saveCart();e.currentTarget.reset();
});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("show");$("#menuToggle").setAttribute("aria-expanded",String(open));});
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a")){$("#mainNav").classList.remove("show");$("#menuToggle").setAttribute("aria-expanded","false");}});
const contactWhatsApp = $("#contactWhatsApp");
if (/^\d{10,15}$/.test(SHOP_WHATSAPP)) {
 contactWhatsApp.href=`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent("Hello Sweets shop, I would like to know about your sweets and ordering.")}`;
} else {
 contactWhatsApp.href="#contact";
 contactWhatsApp.addEventListener("click", e=>{e.preventDefault();showToast("Shop WhatsApp number will be added soon");});
}
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCart();