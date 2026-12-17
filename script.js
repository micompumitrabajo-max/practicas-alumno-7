const categories = [
  {name:'Macetas',position:'0% 0%'},{name:'Sustratos',position:'50% 0%'},{name:'Insumos',position:'100% 0%'},
  {name:'Semillas',position:'0% 100%'},{name:'Plantas',position:'50% 100%'},{name:'Árboles',position:'100% 100%'}
];
const products = [
  {id:1,name:'Maceta de terracota natural',category:'Macetas',price:12500,position:'0% 0%',tag:'MÁS ELEGIDO'},
  {id:2,name:'Sustrato orgánico premium',category:'Sustratos',price:8900,position:'50% 0%',tag:'ORGÁNICO'},
  {id:3,name:'Fertilizante natural',category:'Insumos',price:7600,position:'100% 0%',tag:'NATURAL'},
  {id:4,name:'Semillas para huerta',category:'Semillas',price:4200,position:'0% 100%',tag:'PARA EMPEZAR'},
  {id:5,name:'Planta de interior',category:'Plantas',price:18300,position:'50% 100%',tag:'NUEVO'},
  {id:6,name:'Olivo joven en maceta',category:'Árboles',price:34500,position:'100% 100%',tag:'DESTACADO'},
  {id:7,name:'Set de macetas artesanales',category:'Macetas',price:21900,position:'0% 0%',tag:'ARTESANAL'},
  {id:8,name:'Kit de cuidado natural',category:'Insumos',price:14900,position:'100% 0%',tag:'ORGÁNICO'},
  {id:9,name:'Compost para jardín',category:'Sustratos',price:9900,position:'50% 0%',tag:'NATURAL'},
  {id:10,name:'Semillas de flores',category:'Semillas',price:3900,position:'0% 100%',tag:'TEMPORADA'},
  {id:11,name:'Helecho verde',category:'Plantas',price:16500,position:'50% 100%',tag:'MÁS ELEGIDO'},
  {id:12,name:'Árbol ornamental',category:'Árboles',price:29900,position:'100% 100%',tag:'NUEVO'},
  {id:13,name:'Herramientas manuales de jardín',category:'Insumos',price:19800,position:'0% 50%',image:'tools',tag:'ESENCIAL'},
  {id:14,name:'Insecticida botánico',category:'Insumos',price:8200,position:'100% 50%',image:'tools',tag:'ORGÁNICO'}
];
const $ = (selector) => document.querySelector(selector);
const formatPrice = value => '$' + value.toLocaleString('es-AR');
let activeCategory = 'Todos';
let searchTerm = '';
let cart = JSON.parse(localStorage.getItem('midori-cart') || localStorage.getItem('raiz-viva-cart') || '{}');
const categoryGrid = $('#categoryGrid');
categoryGrid.innerHTML = categories.map(c => `<a class="category-card" href="#productos" data-category="${c.name}"><div class="category-image" style="background-position:${c.position}"></div><div><h3>${c.name}</h3><span>→</span></div></a>`).join('');
$('#sideCategories').innerHTML = categories.map(c => `<a href="#productos" data-category="${c.name}">${c.name}<span>→</span></a>`).join('');
$('#filters').innerHTML = ['Todos',...categories.map(c=>c.name)].map(c=>`<button type="button" data-filter="${c}" class="${c==='Todos'?'active':''}">${c}</button>`).join('');
function renderProducts(){
  const visible=products.filter(p=>(activeCategory==='Todos'||p.category===activeCategory)&&(!searchTerm||`${p.name} ${p.category}`.toLowerCase().includes(searchTerm)));
  $('#productGrid').innerHTML=visible.map(p=>`<article class="product-card"><div class="product-image-wrap"><div class="product-image" role="img" aria-label="Imagen ilustrativa de ${p.name}" style="background-position:${p.position};${p.image==='tools'?'background-image:url(assets/tools.png);background-size:200% 100%':''}"></div><span class="product-tag">${p.tag}</span></div><div class="product-info"><small>${p.category.toUpperCase()}</small><h3>${p.name}</h3><div class="product-bottom"><strong>${formatPrice(p.price)}</strong><button type="button" data-add="${p.id}" aria-label="Agregar ${p.name} al carrito">+</button></div></div></article>`).join('');
  $('#emptyState').hidden=visible.length!==0;
  document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===activeCategory));
}
function filterCategory(category){activeCategory=category;searchTerm='';$('#searchInput').value='';renderProducts();closeMenu()}
function saveCart(){localStorage.setItem('midori-cart',JSON.stringify(cart));renderCart()}
function renderCart(){
 const count=Object.values(cart).reduce((sum,n)=>sum+n,0);
 $('#cartCount').textContent=count;$('#cartHeadingCount').textContent=`(${count})`;
 const chosen=products.filter(p=>cart[p.id]);
 $('#cartItems').innerHTML=chosen.length?chosen.map(p=>`<div class="cart-item"><div class="cart-thumb" style="background-position:${p.position};${p.image==='tools'?'background-image:url(assets/tools.png);background-size:200% 100%':''}"></div><div class="cart-item-info"><strong>${p.name}</strong><small>${formatPrice(p.price)}</small><div class="cart-item-controls"><button data-qty="${p.id}" data-change="-1" aria-label="Quitar una unidad de ${p.name}">−</button><span>${cart[p.id]}</span><button data-qty="${p.id}" data-change="1" aria-label="Agregar una unidad de ${p.name}">+</button></div></div><strong>${formatPrice(p.price*cart[p.id])}</strong></div>`).join(''):'<div class="cart-empty"><span>✳</span>Tu carrito espera su primer brote.<br>Explorá el catálogo y elegí tus favoritos.</div>';
 $('#cartTotal').textContent=formatPrice(chosen.reduce((sum,p)=>sum+p.price*cart[p.id],0));
}
function closeMenu(){ $('#sideMenu').classList.remove('open');$('#sideMenu').setAttribute('aria-hidden','true');updateOverlay() }
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#cartDrawer').setAttribute('aria-hidden','true');updateOverlay() }
function updateOverlay(){ $('#overlay').hidden=!($('#sideMenu').classList.contains('open')||$('#cartDrawer').classList.contains('open')) }
$('#menuButton').addEventListener('click',()=>{closeCart();$('#sideMenu').classList.add('open');$('#sideMenu').setAttribute('aria-hidden','false');$('#menuButton').setAttribute('aria-expanded','true');updateOverlay()});
$('#menuClose').addEventListener('click',()=>{$('#menuButton').setAttribute('aria-expanded','false');closeMenu()});
$('#cartButton').addEventListener('click',()=>{closeMenu();$('#cartDrawer').classList.add('open');$('#cartDrawer').setAttribute('aria-hidden','false');updateOverlay()});
$('#cartClose').addEventListener('click',closeCart);
$('#overlay').addEventListener('click',()=>{closeMenu();closeCart();$('#menuButton').setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();closeCart();$('#searchPanel').hidden=true}});
document.addEventListener('click',e=>{
 const category=e.target.closest('[data-category]');if(category){filterCategory(category.dataset.category)}
 const filter=e.target.closest('[data-filter]');if(filter){filterCategory(filter.dataset.filter)}
 const add=e.target.closest('[data-add]');if(add){cart[add.dataset.add]=(cart[add.dataset.add]||0)+1;saveCart();add.textContent='✓';setTimeout(()=>add.textContent='+',900)}
 const qty=e.target.closest('[data-qty]');if(qty){const id=qty.dataset.qty;cart[id]=(cart[id]||0)+Number(qty.dataset.change);if(cart[id]<=0)delete cart[id];saveCart()}
 const sideLink=e.target.closest('.side-link');if(sideLink)closeMenu();
});
$('#clearCart').addEventListener('click',()=>{cart={};saveCart()});
$('#searchButton').addEventListener('click',()=>{$('#searchPanel').hidden=!$('#searchPanel').hidden;if(!$('#searchPanel').hidden)$('#searchInput').focus()});
function submitSearch(){searchTerm=$('#searchInput').value.trim().toLowerCase();activeCategory='Todos';renderProducts();$('#searchPanel').hidden=true;location.hash='productos'}
$('#searchSubmit').addEventListener('click',submitSearch);
$('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')submitSearch()});
$('#newsletterForm').addEventListener('submit',e=>{e.preventDefault();$('#newsletterMessage').textContent='¡Gracias! Esta suscripción es una demostración.';e.target.reset()});
let slide=0;let slideTimer;
function showSlide(index){slide=(index+3)%3;document.querySelectorAll('.hero-slide').forEach((s,i)=>s.classList.toggle('active',i===slide));$('#slideNumber').textContent=String(slide+1).padStart(2,'0');$('#progressFill').style.width=`${(slide+1)/3*100}%`}
function resetTimer(){clearInterval(slideTimer);slideTimer=setInterval(()=>showSlide(slide+1),6500)}
$('#prevSlide').addEventListener('click',()=>{showSlide(slide-1);resetTimer()});$('#nextSlide').addEventListener('click',()=>{showSlide(slide+1);resetTimer()});
showSlide(0);resetTimer();renderProducts();renderCart();
