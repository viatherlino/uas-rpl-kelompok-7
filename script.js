// ============================================================
// RUMMY PIZZA - Sistem Pre Order Pizza
// Front-end prototype UAS: HTML, CSS, JavaScript + LocalStorage
// ============================================================
const PIZZA_PRICE = 25000;
const ADMIN_EMAIL = "admin@rummypizza.com";
const ADMIN_PASSWORD = "admin123";

const DEFAULT_MENU = [
  {id:1,name:"Cheesy BOLOGNAISE Delight",category:"cheese",emoji:"🍕",image:"images/pizza-bolognaise.jpg",description:"Saus bolognaise, sosis iris, parutan cheddar, dan mayonaise."},
  {id:2,name:"Cheesy Meat Overload",category:"cheese",emoji:"🍕",image:"images/pizza-meat-overload.jpg",description:"Saus keju, saus bolognaise, cheddar, daging cincang, pepperoni, mayonaise, dan saus tomat."},
  {id:3,name:"Cheesy PEPPERONI Drift",category:"cheese",emoji:"🍕",image:"images/pizza-pepperoni.jpg",description:"Saus keju, parutan cheddar, pepperoni, dan mayonaise."},
  {id:4,name:"Jazukaze",category:"classic",emoji:"🌽",image:"images/pizza-jazukaze.jpg",description:"Jagung manis, saus krim, dan parutan cheddar."}
];
const ADDONS = [
  {id:"sosis",name:"Sosis",price:4000},{id:"jamur",name:"Jamur",price:4000},
  {id:"daging",name:"Daging",price:6000},{id:"mozzarella",name:"Keju mozzarella",price:6000},
  {id:"bbq",name:"Saus BBQ",price:3000},{id:"smoked",name:"Smoked beef",price:6000}
];
let menu = readStore("rummy_menu", DEFAULT_MENU).map(item=>({...item,image:item.image||DEFAULT_MENU.find(base=>base.id===item.id)?.image||""}));
let orders = readStore("rummy_orders", []);
let cart = readStore("rummy_cart", []);
let activeFilter = "all";
let adminAuthenticated = false;

function readStore(key, fallback) {
  try { const value=localStorage.getItem(key); return value ? JSON.parse(value) : JSON.parse(JSON.stringify(fallback)); }
  catch(error) { console.warn("Tidak dapat membaca penyimpanan:",error); return JSON.parse(JSON.stringify(fallback)); }
}
function persist() {
  localStorage.setItem("rummy_menu",JSON.stringify(menu));
  localStorage.setItem("rummy_orders",JSON.stringify(orders));
  localStorage.setItem("rummy_cart",JSON.stringify(cart));
}
function rupiah(value) { return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value); }
function safe(value) { return String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function toast(message) {
  const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400);
}
function goPage(page) {
  document.querySelectorAll(".page").forEach(el=>el.classList.add("hidden"));
  const target=document.getElementById("page-"+page); if(target) target.classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(el=>el.classList.toggle("active",el.dataset.page===page));
  if(page==="tracking") renderHistory();
  if(page==="admin") renderAdmin();
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>goPage(btn.dataset.page)));
document.querySelectorAll("[data-page-link]").forEach(btn=>btn.addEventListener("click",e=>{e.preventDefault();goPage("home")}));
document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>goPage(btn.dataset.go)));
document.getElementById("goCart").addEventListener("click",()=>goPage("checkout"));
document.getElementById("backToMenu").addEventListener("click",()=>goPage("menu"));

// ---------- Menu display and search/filter ----------
function productCard(item) {
  return `<article class="product-card"><div class="product-visual">${item.image?`<img src="${safe(item.image)}" alt="${safe(item.name)}" loading="lazy">`:`<span class="fallback-emoji">${safe(item.emoji||"🍕")}</span>`}<span class="size-label">PERSONAL · 18 CM</span></div>
    <div class="product-info"><h3>${safe(item.name)}</h3><p>${safe(item.description)}</p>
    <div class="product-bottom"><span class="product-price">${rupiah(PIZZA_PRICE)}</span><button class="add-btn" data-add-pizza="${item.id}">＋ Tambah</button></div></div></article>`;
}
function renderProducts() {
  const keyword=(document.getElementById("menuSearch")?.value||"").toLowerCase().trim();
  const filtered=menu.filter(item=>(activeFilter==="all"||item.category===activeFilter)&&(`${item.name} ${item.description}`).toLowerCase().includes(keyword));
  const html=filtered.map(productCard).join("")||'<div class="empty">Menu tidak ditemukan.</div>';
  const grid=document.getElementById("menuGrid"); if(grid) grid.innerHTML=html;
  const featured=document.getElementById("featuredGrid"); if(featured) featured.innerHTML=menu.slice(0,4).map(productCard).join("");
  document.querySelectorAll("[data-add-pizza]").forEach(btn=>btn.addEventListener("click",()=>addPizza(Number(btn.dataset.addPizza))));
}
document.getElementById("menuSearch").addEventListener("input",renderProducts);
document.querySelectorAll("[data-filter]").forEach(btn=>btn.addEventListener("click",()=>{
  activeFilter=btn.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach(chip=>chip.classList.toggle("active",chip===btn));
  renderProducts();
}));

// ---------- Cart and add-on topping ----------
function addPizza(id) {
  const item=menu.find(p=>p.id===id); if(!item) return;
  cart.push({key:"C"+Date.now()+Math.random().toString(16).slice(2,6),pizzaId:id,name:item.name,emoji:item.emoji,addons:[],quantity:1});
  persist(); renderCart(); toast(item.name+" masuk ke keranjang");
}
function addonTotal(line) { return line.addons.reduce((sum,id)=>sum+(ADDONS.find(a=>a.id===id)?.price||0),0); }
function lineTotal(line) { return (PIZZA_PRICE+addonTotal(line))*line.quantity; }
function cartTotal() { return cart.reduce((sum,line)=>sum+lineTotal(line),0); }
function updateCartCount() {
  document.getElementById("cartCount").textContent=cart.reduce((sum,line)=>sum+line.quantity,0);
}
function renderCart() {
  const holder=document.getElementById("cartLines");
  if(!cart.length) holder.innerHTML='<div class="empty">🍕<br>Keranjang masih kosong.<br>Pilih pizza favoritmu dari menu.</div>';
  else holder.innerHTML=cart.map(line=>`
    <div class="cart-product">
      <div class="cart-product-head"><b>${safe(line.emoji)} ${safe(line.name)}</b><strong>${rupiah(lineTotal(line))}</strong></div>
      <div class="cart-product-meta">Pizza 18 cm · ${rupiah(PIZZA_PRICE)} / buah ${line.addons.length? "· + topping":" "}</div>
      <div class="cart-controls"><button class="qty-btn" data-qty="-1" data-key="${line.key}">−</button><b>${line.quantity}</b><button class="qty-btn" data-qty="1" data-key="${line.key}">+</button><button class="remove-btn" data-remove="${line.key}">Hapus item</button></div>
      <div class="addon-title">TAMBAH TOPPING (OPSIONAL)</div>
      <div class="addon-grid">${ADDONS.map(a=>`<label class="addon-option"><input type="checkbox" data-addon="${a.id}" data-key="${line.key}" ${line.addons.includes(a.id)?"checked":""}>${a.name}<small>+${rupiah(a.price).replace("Rp","Rp")}</small></label>`).join("")}</div>
    </div>`).join("");
  holder.querySelectorAll("[data-qty]").forEach(btn=>btn.addEventListener("click",()=>changeQty(btn.dataset.key,Number(btn.dataset.qty))));
  holder.querySelectorAll("[data-remove]").forEach(btn=>btn.addEventListener("click",()=>{cart=cart.filter(x=>x.key!==btn.dataset.remove);persist();renderCart()}));
  holder.querySelectorAll("[data-addon]").forEach(box=>box.addEventListener("change",()=>{
    const line=cart.find(x=>x.key===box.dataset.key); if(!line)return;
    if(box.checked&&!line.addons.includes(box.dataset.addon))line.addons.push(box.dataset.addon);
    if(!box.checked)line.addons=line.addons.filter(x=>x!==box.dataset.addon);
    persist();renderCart();
  }));
  document.getElementById("cartTotal").textContent=rupiah(cartTotal());
  updateCartCount();
}
function changeQty(key,delta) {
  const line=cart.find(x=>x.key===key);if(!line)return;
  line.quantity+=delta;if(line.quantity<=0)cart=cart.filter(x=>x.key!==key);
  persist();renderCart();
}

// ---------- Checkout and order creation ----------
const todayLocal=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
document.getElementById("orderDate").min=todayLocal();
document.getElementById("fulfillment").addEventListener("change",()=>{
  const delivery=document.getElementById("fulfillment").value==="Diantar";
  document.getElementById("addressWrap").classList.toggle("hidden",!delivery);
  document.getElementById("deliveryAddress").required=delivery;
});
function makeOrderCode(){return "RMP-"+Date.now().toString().slice(-8);}
document.getElementById("orderForm").addEventListener("submit",event=>{
  event.preventDefault();
  if(!cart.length){toast("Keranjang masih kosong. Pilih pizza terlebih dahulu.");return;}
  const name=document.getElementById("customerName").value.trim();
  const phone=document.getElementById("customerPhone").value.trim();
  const date=document.getElementById("orderDate").value;
  const time=document.getElementById("orderTime").value;
  const fulfillment=document.getElementById("fulfillment").value;
  const address=document.getElementById("deliveryAddress").value.trim();
  if(!name||!phone||!date||!time){toast("Lengkapi data pemesanan terlebih dahulu.");return;}
  if(!/^[0-9+\-\s]{9,16}$/.test(phone)){toast("Nomor WhatsApp tidak valid.");return;}
  if(date<todayLocal()){toast("Tanggal pre-order tidak boleh di masa lalu.");return;}
  if(fulfillment==="Diantar"&&!address){toast("Alamat pengantaran wajib diisi.");return;}
  const items=cart.map(line=>({name:line.name,quantity:line.quantity,unitPrice:PIZZA_PRICE,addons:line.addons.map(id=>{const a=ADDONS.find(x=>x.id===id);return {id:a.id,name:a.name,price:a.price}}),total:lineTotal(line)}));
  const order={code:makeOrderCode(),customer:name,phone,date,time,fulfillment,address:fulfillment==="Diantar"?address:"Ambil di toko",payment:document.getElementById("paymentMethod").value,note:document.getElementById("orderNote").value.trim(),items,total:cartTotal(),status:"Pesanan Diterima",createdAt:new Date().toISOString()};
  orders.unshift(order);cart=[];persist();renderCart();renderHistory();renderAdmin();
  document.getElementById("orderForm").reset();document.getElementById("addressWrap").classList.add("hidden");document.getElementById("deliveryAddress").required=false;
  document.getElementById("orderFeedback").innerHTML=`<div class="success"><b>Yeay! Pre-order berhasil dibuat.</b><br>Kode pesanan: <b>${safe(order.code)}</b><br>Simpan kode ini untuk mengecek status pesananmu.</div>`;
  toast("Pre-order berhasil disimpan!");
});

// ---------- Customer tracking / order history ----------
function statusClass(status){return status==="Pesanan Diterima"?"received":status==="Sedang Diproses"?"process":status==="Telah Selesai"?"done":"rejected";}
function orderMarkup(order){
  const itemText=order.items.map(i=>`${safe(i.name)} × ${i.quantity}${i.addons.length?" ("+i.addons.map(a=>safe(a.name)).join(", ")+")":""}`).join("<br>");
  return `<article class="order-card"><div><b>${safe(order.code)} · ${safe(order.customer)}</b><p>${itemText}<br>${safe(order.date)} · ${safe(order.time)}<br>${safe(order.fulfillment)}${order.address&&order.fulfillment==="Diantar"?" · "+safe(order.address):""}<br>Pembayaran: ${safe(order.payment)}</p></div><div class="order-right"><span class="status ${statusClass(order.status)}">${safe(order.status)}</span><p><b>${rupiah(order.total)}</b></p></div></article>`;
}
function renderHistory(){
  document.getElementById("orderHistory").innerHTML=orders.length?orders.map(orderMarkup).join(""):'<div class="empty">Belum ada riwayat pesanan di browser ini.</div>';
}
document.getElementById("lookupButton").addEventListener("click",()=>{
  const code=document.getElementById("lookupCode").value.trim().toUpperCase();
  const order=orders.find(o=>o.code.toUpperCase()===code);
  document.getElementById("lookupResult").innerHTML=order?`<div class="surface" style="margin:14px 0"><span class="eyebrow dark">ORDER FOUND</span>${orderMarkup(order)}</div>`:'<div class="info-note">Pesanan tidak ditemukan. Periksa kembali kode pesanan dan pastikan menggunakan browser/perangkat yang sama.</div>';
});

// ---------- Admin authentication and dashboard ----------
function setAdminState(loggedIn){
  adminAuthenticated=loggedIn;
  document.getElementById("adminLoginBox").classList.toggle("hidden",loggedIn);
  document.getElementById("adminLogged").classList.toggle("hidden",!loggedIn);
  document.getElementById("adminContent").classList.toggle("hidden",!loggedIn);
  document.getElementById("adminLoginHint").classList.toggle("hidden",loggedIn);
  if(loggedIn)renderAdmin();
}
document.getElementById("adminLogin").addEventListener("click",()=>{
  const email=document.getElementById("adminEmail").value.trim().toLowerCase();
  const password=document.getElementById("adminPassword").value;
  if(email===ADMIN_EMAIL && password===ADMIN_PASSWORD){
    setAdminState(true);
    toast("Login admin berhasil");
  } else {
    toast("Email atau password admin salah");
  }
});
document.getElementById("adminLogout").addEventListener("click",()=>setAdminState(false));
document.getElementById("statusFilter").addEventListener("change",renderAdmin);
function renderAdmin(){
  if(!adminAuthenticated)return;
  const finished=orders.filter(o=>o.status==="Telah Selesai").length;
  const active=orders.filter(o=>o.status==="Pesanan Diterima"||o.status==="Sedang Diproses").length;
  document.getElementById("adminStats").innerHTML=`<div class="stat-card"><strong>${orders.length}</strong><span>Total pesanan</span></div><div class="stat-card"><strong>${active}</strong><span>Pesanan aktif</span></div><div class="stat-card"><strong>${finished}</strong><span>Pesanan selesai</span></div>`;
  const filter=document.getElementById("statusFilter").value;
  const shown=orders.filter(o=>filter==="all"||o.status===filter);
  document.getElementById("adminEmpty").classList.toggle("hidden",shown.length>0);
  document.getElementById("adminOrders").innerHTML=shown.map(o=>`<tr><td><b>${safe(o.code)}</b><br>${safe(o.customer)}<br>${safe(o.phone)}</td><td>${o.items.map(i=>safe(i.name)+" × "+i.quantity+(i.addons.length?"<br><small>+ "+i.addons.map(a=>safe(a.name)).join(", ")+"</small>":"")).join("<br>")}</td><td>${safe(o.date)}<br>${safe(o.time)}<br>${safe(o.fulfillment)}</td><td><b>${rupiah(o.total)}</b></td><td><span class="status ${statusClass(o.status)}">${safe(o.status)}</span></td><td><select data-order-status="${safe(o.code)}">${["Pesanan Diterima","Sedang Diproses","Telah Selesai","Ditolak"].map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></td></tr>`).join("");
  document.querySelectorAll("[data-order-status]").forEach(select=>select.addEventListener("change",()=>{
    const order=orders.find(o=>o.code===select.dataset.orderStatus);if(order){order.status=select.value;persist();renderAdmin();renderHistory();toast("Status pesanan diperbarui");}
  }));
  renderAdminMenu();
}
function renderAdminMenu(){
  document.getElementById("adminMenuList").innerHTML=menu.map(item=>`<div class="admin-menu-row"><span>${safe(item.emoji)} <b>${safe(item.name)}</b> <small>· ${rupiah(PIZZA_PRICE)}</small></span><span><button data-edit-menu="${item.id}">Edit</button> <button data-delete-menu="${item.id}">Hapus</button></span></div>`).join("");
  document.querySelectorAll("[data-edit-menu]").forEach(btn=>btn.addEventListener("click",()=>{
    const item=menu.find(x=>x.id===Number(btn.dataset.editMenu));if(!item)return;
    document.getElementById("editMenuId").value=item.id;document.getElementById("editMenuName").value=item.name;document.getElementById("editMenuDesc").value=item.description;document.getElementById("editMenuEmoji").value=item.emoji;
    document.getElementById("editMenuName").focus();
  }));
  document.querySelectorAll("[data-delete-menu]").forEach(btn=>btn.addEventListener("click",()=>{
    const id=Number(btn.dataset.deleteMenu);if(!confirm("Hapus varian ini dari menu?"))return;
    menu=menu.filter(x=>x.id!==id);persist();renderProducts();renderAdminMenu();
  }));
}
document.getElementById("menuForm").addEventListener("submit",event=>{
  event.preventDefault();if(!adminAuthenticated)return;
  const id=document.getElementById("editMenuId").value;
  const data={name:document.getElementById("editMenuName").value.trim(),description:document.getElementById("editMenuDesc").value.trim(),emoji:document.getElementById("editMenuEmoji").value.trim()||"🍕",category:"classic"};
  if(!data.name||!data.description)return;
  if(id){const item=menu.find(x=>x.id===Number(id));if(item)Object.assign(item,data);toast("Menu berhasil diperbarui");}
  else{menu.push({id:Math.max(0,...menu.map(x=>x.id))+1,...data});toast("Varian menu berhasil ditambahkan");}
  document.getElementById("menuForm").reset();document.getElementById("editMenuId").value="";document.getElementById("editMenuEmoji").value="🍕";
  persist();renderProducts();renderAdminMenu();
});

// Initial rendering
renderProducts();renderCart();renderHistory();
