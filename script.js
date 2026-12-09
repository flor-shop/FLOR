const products = [
 {id:1,name:"Нежное утро",description:"Розовые розы и сезонные цветы",price:5200,category:"Нежные",tag:"Бестселлер",image:"https://sun9-8.vkuserphoto.ru/s/v1/ig2/3-yr0dNWE-uZVM0auY7H-PtNs50xAGVo0UOuER7E5wi2ONiqWM5zhWFZhVtpqbbBXWlxbbj89b_xkHuf92a6f5uw.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,736x981&from=bu&u=E-NjDx30W_9O-ufeDD9SEPS-N_r4fvEHoWhgwi-Vh1A&cs=736x0"},
 {id:2,name:"Пудровый сад",description:"Пионовидные розы в нежной гамме",price:6100,category:"Нежные",tag:"",image:"https://sun9-54.vkuserphoto.ru/s/v1/ig2/tp5wSqEwufG2HIN_qYqDimXISof9QwohqzpqGwW2XWmbSeXOmjZeBINIwMqatpAtB_cUK7DOdhplNq1xNtIQ1V0VjOJ22w.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440&from=bu&u=Tro0aaXGmgBx1jGEb9T5bZsXc5-IqwVo9Sk4mP0Q_Ik&cs=1080x0"},
 {id:3,name:"Яркий момент",description:"Микс из сезонных ярких цветов",price:4900,category:"Яркие",tag:"Новинка",image:"https://sun9-47.vkuserphoto.ru/s/v1/ig2/OCXfdEiCOkODK0L50wlR3j4imYjVeBBOmQPylotaOdc7GYgzP_iZThS1SH4yuQ_Wt3-25QL7lH3AHFqT2FJi_mxSkmGiuA.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&u=Sg6ngSC2wBERphzXkSXQ0t9tA6xyflamQRU-4bV67wk&cs=1200x0"},
 {id:4,name:"Белая классика",description:"Белые розы и лаконичная упаковка",price:5700,category:"Классика",tag:"",image:"https://sun9-68.vkuserphoto.ru/s/v1/ig2/vTXctKU12hmmsabP2HLUYE8govl7XmiAM-wFCiwJClId9M00uxWhPl0N-yD20D5UZ3GEPqGY7WhFGQJJBOZpRT3r5FEGdA.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1062x1416&from=bu&u=UGrPXfVdapLd2VxE19zoRYvJ6amXjzqXi083AzeipaM&cs=1062x0"},
 {id:5,name:"Розовый шёлк",description:"Воздушный букет в розовых оттенках",price:4500,category:"Нежные",tag:"",image:"https://sun9-9.vkuserphoto.ru/s/v1/ig2/RkRdqgO4YkHfSgQ7_M6xu2nB6DuGGdLpwrBFrMAo19KRtvqkp5_3B2uObOyg8Jx2PG2FJEiJkCvbJtmIiuVizpuar4Lcxg.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440&from=bu&u=Jvh-l1bhNfzUMrC99-UICxf-P5Sb-A95rmsDzp6s3E4&cs=1080x0"},
 {id:6,name:"Солнечный день",description:"Жёлтые и кремовые сезонные цветы",price:5300,category:"Яркие",tag:"",image:"https://sun9-7.vkuserphoto.ru/s/v1/ig2/3WqmxXZKp2zhE4ly1uN7KzIhiMabtrdujWDSVvNJIj5gbWT51bXyYwV0bykcOWBddmkNMkN05OqeZYD2g4duETT2.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x959,956x1274&from=bu&u=PREIUh5alOLxyGSgtHpgHzERRVoDCXWyMumo53v_e-k&cs=956x0"},
 {id:7,name:"Ванильный крем",description:"Светлая композиция для особого дня",price:6800,category:"Классика",tag:"",image:"https://sun9-63.vkuserphoto.ru/s/v1/ig2/kf36fDnRBnV6clHBzN52dXgC-GvaAGyhbK-LS0amltd-wMCAydeBS7VL5_uSY_NBXZItPRB6wloDE873jV4pe6aKU7O3JA.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1062x1416&from=bu&cs=1062x0"},
 {id:8,name:"Цветочный комплимент",description:"Небольшой букет с большим настроением",price:3200,category:"Нежные",tag:"",image:"https://sun9-87.vkuserphoto.ru/s/v1/ig2/6C5J2CbqyKsqH9x49GDVHVAS4G3Pfqe7ooNKtFiE7GIYIrb7crxXdIv-x7xciVHwePSE_YbcfEknBtWJMqrB_sSQKQ9a9w.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440,1200x1600&from=bu&cs=1200x0"}
];
const money = n => new Intl.NumberFormat("ru-RU").format(n) + " ₽";
let cart = JSON.parse(localStorage.getItem("florCart") || "[]");
const grid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const toast = document.getElementById("toast");

function renderProducts(filter="all"){
  const list = filter==="all" ? products : products.filter(p=>p.category===filter);
  grid.innerHTML = list.map(p=>`<article class="product-card">
    ${p.tag?`<span class="tag">${p.tag}</span>`:""}
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="product-info"><h3>${p.name}</h3><p>${p.description}</p>
      <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Добавить ${p.name}">+</button></div>
    </div></article>`).join("");
}
function saveCart(){localStorage.setItem("florCart",JSON.stringify(cart));renderCart();}
function addToCart(item){const found=cart.find(x=>x.key===item.key);if(found)found.qty++;else cart.push({...item,qty:1});saveCart();showToast("Добавлено в корзину");}
function renderCart(){
  const count=cart.reduce((s,x)=>s+x.qty,0), total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  document.getElementById("cartCount").textContent=count;
  document.getElementById("cartTotal").textContent=money(total);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-line">
    <div><b>${x.name}</b><small>${money(x.price)} за шт.</small><button class="remove" data-remove="${x.key}">Удалить</button></div>
    <div class="qty"><button data-minus="${x.key}">−</button><span>${x.qty}</span><button data-plus="${x.key}">+</button></div>
    </div>`).join(""):'<p class="muted">Корзина пока пуста. Выберите букет, который вам нравится.</p>';
}
function showToast(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200);}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");}
function builderTotal(){
  let sum=0;document.querySelectorAll(".flower-option input").forEach(i=>sum+=Math.max(0,Number(i.value)||0)*Number(i.dataset.price));
  sum+=Number(document.getElementById("wrapping").value);
  document.getElementById("builderTotal").textContent=money(sum);return sum;
}
document.addEventListener("click",e=>{
  const add=e.target.closest("[data-add]");if(add){const p=products.find(x=>x.id===Number(add.dataset.add));addToCart({key:"product-"+p.id,name:p.name,price:p.price});}
  const plus=e.target.closest("[data-plus]");if(plus){const x=cart.find(x=>x.key===plus.dataset.plus);if(x)x.qty++;saveCart();}
  const minus=e.target.closest("[data-minus]");if(minus){const x=cart.find(x=>x.key===minus.dataset.minus);if(x)x.qty--;cart=cart.filter(x=>x.qty>0);saveCart();}
  const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.key!==remove.dataset.remove);saveCart();}
});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter);});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.querySelectorAll(".flower-option input").forEach(i=>i.addEventListener("input",builderTotal));
document.getElementById("wrapping").addEventListener("change",builderTotal);
document.getElementById("addCustom").addEventListener("click",()=>{
  const parts=[];document.querySelectorAll(".flower-option input").forEach(i=>{const n=Math.max(0,Number(i.value)||0);if(n)parts.push(`${i.dataset.name}: ${n} шт.`);});
  if(!parts.length){showToast("Добавьте хотя бы один цветок");return;}
  const wrap=document.getElementById("wrapping");if(Number(wrap.value))parts.push(wrap.options[wrap.selectedIndex].text);
  addToCart({key:"custom-"+Date.now(),name:"Индивидуальный букет",details:parts.join(", "),price:builderTotal()});
});
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){showToast("Сначала добавьте букет в корзину");return;}
  closeCart();document.getElementById("checkoutDialog").showModal();
});
document.getElementById("closeCheckout").addEventListener("click",()=>document.getElementById("checkoutDialog").close());
document.getElementById("checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());
  const order={customer:data.customer,phone:data.phone,address:data.address,comment:data.comment,items:cart,total:cart.reduce((s,x)=>s+x.price*x.qty,0)};
  console.log("Демонстрационный заказ:",order);
  document.getElementById("checkoutDialog").close();cart=[];saveCart();e.target.reset();
  showToast("Демо-заказ оформлен! Данные выведены в консоль браузера.");
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();builderTotal();




    