import {categories,home,icon,categoryFor} from './categories.mjs';

const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
let products=[],category='todas',savedOnly=false,saved=new Set(),bannerIndex=0;
try{saved=new Set(JSON.parse(localStorage.getItem('oc-saved')||'[]'))}catch{}
const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const valid=p=>Date.parse(p.expiresAt)>Date.now();
const discount=p=>p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
function save(id){saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('oc-saved',JSON.stringify([...saved]))}catch{} render();$('#toast').textContent=saved.has(id)?'Achado salvo neste dispositivo.':'Achado removido dos salvos.';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function render(){
 const q=$('#search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let shown=products.filter(p=>valid(p)&&(category==='todas'||categoryFor(p).slug===category)&&(!savedOnly||saved.has(p.id))&&(p.title+' '+p.category).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q));
 if($('#sort').value==='price')shown.sort((a,b)=>a.price-b.price);
 if($('#sort').value==='discount')shown.sort((a,b)=>discount(b)-discount(a));
 $('#result-info').textContent=shown.length+' achado'+(shown.length===1?'':'s')+(savedOnly?' salvo'+(shown.length===1?'':'s'):' na seleção');
 $('#saved-count').textContent=saved.size;$('#saved').classList.toggle('selected',savedOnly);
 all('[data-theme]').forEach(b=>{b.classList.toggle('active',b.dataset.theme===category);b.setAttribute('aria-pressed',String(b.dataset.theme===category))});
 $('#products').innerHTML=shown.map(p=>'<article class="product" style="--card-strong:'+categoryFor(p).strong+';--card-soft:'+categoryFor(p).soft+'"><div class="product-photo"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy">'+(discount(p)?'<span class="discount">'+discount(p)+'% OFF</span>':'')+'<button class="save-product" data-save="'+esc(p.id)+'" aria-label="'+(saved.has(p.id)?'Remover dos salvos: ':'Salvar: ')+esc(p.title)+'" aria-pressed="'+saved.has(p.id)+'">'+(saved.has(p.id)?'♥':'♡')+'</button></div><div class="product-content"><span class="product-category">'+esc(categoryFor(p).label)+'</span><h3>'+esc(p.title)+'</h3><div class="rating"><b>★</b> '+esc(p.rating||'—')+' <span> · Mercado Livre</span></div><div class="old-price">'+(p.oldPrice>p.price?'<s>'+money(p.oldPrice)+'</s>':'Preço consultado')+'</div><div class="price">'+money(p.price)+'</div><p class="payment">'+esc(p.payment)+'</p><a class="buy" href="'+esc(p.affiliateUrl)+'" target="_blank" rel="sponsored noopener noreferrer">Ver no Mercado Livre</a><p class="checked">Consultado em '+new Date(p.checkedAt).toLocaleDateString('pt-BR')+' · confirme na loja</p></div></article>').join('');
 $('#empty').hidden=shown.length>0;
 const current=categories.find(c=>c.slug===category)||home;
 $('#empty-title').textContent=q?'Nenhum achado com esse nome.':savedOnly?'Seus próximos achados ficam aqui.':category==='todas'?'Novos achados estão chegando.':'Estamos preparando a seleção de '+current.short.toLowerCase()+'.';
 $('#empty-copy').textContent=q?'Tente outro termo ou explore a seleção completa.':savedOnly?'Use o coração nos produtos para salvá-los neste navegador.':'Explore as outras categorias enquanto reunimos ofertas para esta seção.';
 all('[data-save]').forEach(b=>b.onclick=()=>save(b.dataset.save));
}

function filter(value,{updateUrl=true,scroll=true}={}){
 category=categories.some(c=>c.slug===value)?value:'todas';savedOnly=false;bannerIndex=0;
 if(updateUrl){const url=new URL(location.href);if(category==='todas')url.searchParams.delete('categoria');else url.searchParams.set('categoria',category);history.pushState({},'',url);}
 applyTheme();render();banner();if(scroll)$('#ofertas').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function applyTheme(){
 const current=categories.find(c=>c.slug===category)||home;
 document.body.dataset.category=current.slug;
 for(const name of ['strong','soft','accent'])document.body.style.setProperty('--theme-'+name,current[name]);
 $('#hero-eyebrow').textContent=current.eyebrow;
 $('#hero-title').replaceChildren(...current.title.split('\n').flatMap((line,i)=>i?[document.createElement('br'),document.createTextNode(line)]:[document.createTextNode(line)]));
 $('#hero-description').textContent=current.description;
 $('#hero-caption').textContent=current.caption;
 $('#hero-action').textContent=category==='todas'?'Explorar os achados':'Explorar '+current.short.toLowerCase();
 $('#hero-caption-label').textContent=category==='todas'?'BONS ACHADOS, BOAS ESCOLHAS':current.label.toUpperCase();
 $('#hero-tag').textContent=category==='todas'?'CADA ROTINA. UMA BOA ESCOLHA.':current.label.toUpperCase()+' · NOSSA SELEÇÃO';
 $('#hero-symbol').innerHTML=icon(current.slug);
 const photo=products.find(p=>valid(p)&&(category==='todas'?categoryFor(p).slug==='decoracao':categoryFor(p).slug===category));
 $('#hero-product').hidden=!photo;
 if(photo){$('#hero-product').src=photo.image;$('#hero-product').alt=photo.title;}
 document.querySelector('.hero-visual').classList.toggle('has-product',!!photo);
 $('#selection-title').textContent=category==='todas'?'Vale a pena dar uma olhada.':'Achados de '+current.short.toLowerCase()+'.';
 $('#selection-eyebrow').textContent=category==='todas'?'ESCOLHIDOS PARA A SUA ROTINA':current.eyebrow;
 $('#context-icon').innerHTML=icon(current.slug);$('#context-label').textContent=current.label;
 $('#clear-category').hidden=category==='todas';
 document.title=(category==='todas'?'Ofertas Curitiba':current.label+' · Ofertas Curitiba')+' — bons achados, boas escolhas';
 document.querySelector('meta[name=theme-color]').content=current.strong;
}
function renderCategories(){
 $('#category-nav').innerHTML=categories.map(c=>'<button data-theme="'+c.slug+'">'+c.short+'</button>').join('');
 $('#category-grid').innerHTML=categories.map(c=>{const count=products.filter(p=>valid(p)&&categoryFor(p).slug===c.slug).length;return '<button data-theme="'+c.slug+'" class="category-tile" style="--tile-strong:'+c.strong+';--tile-soft:'+c.soft+'"><span class="tile-icon">'+icon(c.slug)+'</span><strong>'+c.label+'</strong><span class="tile-count">'+(count?count+' achado'+(count===1?'':'s'):'Novos achados em breve')+'</span></button>';}).join('');
 all('[data-theme]').forEach(b=>b.onclick=()=>filter(b.dataset.theme));
}

function banner(){
 const picks=products.filter(p=>valid(p)&&p.featuredRank!=null&&(category==='todas'||categoryFor(p).slug===category)).sort((a,b)=>a.featuredRank-b.featuredRank);
 if(!picks.length){const c=categories.find(c=>c.slug===category)||home;$('#spotlight').innerHTML='<div class="spotlight pending"><span class="eyebrow">CADA ROTINA, UMA SELEÇÃO</span><span class="pending-icon">'+icon(c.slug)+'</span><h3>'+esc(category==='todas'?'Escolha o seu próximo achado.':c.label)+'</h3><p>Assim que novos produtos desta categoria entrarem na seleção, os destaques aparecem aqui.</p><button class="see-all">Explorar outros achados</button></div>';$('#spotlight .see-all').onclick=()=>filter('todas');return;}
 bannerIndex%=picks.length;const p=picks[bannerIndex],c=categoryFor(p);
 $('#spotlight').innerHTML='<div class="spotlight" style="--spot-strong:'+c.strong+';--spot-soft:'+c.soft+'"><span class="eyebrow">PUBLICIDADE · NOSSA SELEÇÃO</span><h3>'+esc(c.caption)+'</h3><p>'+esc(p.note||p.title)+'</p><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'"><div class="spot-price">'+money(p.price)+'</div><a target="_blank" rel="sponsored noopener noreferrer" href="'+esc(p.affiliateUrl)+'">Ver produto no Mercado Livre</a><div class="banner-dots">'+picks.map((_,i)=>'<button data-slide="'+i+'" class="'+(i===bannerIndex?'active':'')+'" aria-label="Ver destaque '+(i+1)+'" aria-pressed="'+(i===bannerIndex)+'"></button>').join('')+'</div></div>';
 all('[data-slide]').forEach(b=>b.onclick=()=>{bannerIndex=Number(b.dataset.slide);banner()});
}
$('#search-form').onsubmit=e=>{e.preventDefault();$('#ofertas').scrollIntoView()};$('#search').oninput=render;$('#sort').onchange=render;
$('#saved').onclick=()=>{savedOnly=!savedOnly;render();$('#ofertas').scrollIntoView()};
$('#reset').onclick=()=>{$('#search').value='';filter('todas')};
$('#clear-category').onclick=()=>filter('todas');
$('.all-link').onclick=e=>{e.preventDefault();filter('todas')};
window.addEventListener('popstate',()=>filter(new URL(location.href).searchParams.get('categoria'),{updateUrl:false,scroll:false}));
setInterval(()=>{renderCategories();render();banner();applyTheme()},60000);
$('#year').textContent=new Date().getFullYear();
const dialogText={privacy:'<h2>Sua privacidade</h2><p>Os favoritos ficam apenas no armazenamento local deste navegador. Não solicitamos cadastro nem usamos ferramentas próprias de análise de tráfego nesta versão.</p><p>Ao abrir uma oferta, você visita o Mercado Livre, que aplica suas próprias regras de privacidade e atribuição de afiliados. As fontes podem ser carregadas do Google Fonts. A hospedagem pode registrar acessos técnicos.</p><p>Você pode apagar os favoritos limpando os dados deste site no navegador.</p>',about:'<h2>Sobre nossa seleção</h2><p>Ofertas Curitiba é uma vitrine independente. Selecionamos produtos e compartilhamos links de afiliado do Mercado Livre.</p><p>Podemos receber comissão quando uma compra elegível é feita por esses links. A comissão pode influenciar a escolha e a ordem dos destaques publicitários. Preços, avaliações e descontos são registros da data de consulta, não uma garantia de menor preço.</p><p>Pagamento, frete, disponibilidade, devoluções e atendimento da compra são tratados com o Mercado Livre e o vendedor.</p>'};
all('[data-dialog]').forEach(b=>b.onclick=()=>{$('#dialog-copy').innerHTML=dialogText[b.dataset.dialog];$('#info-dialog').showModal()});$('#close-dialog').onclick=()=>$('#info-dialog').close();
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}});
fetch('catalog.json').then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(data=>{products=data;renderCategories();filter(new URL(location.href).searchParams.get('categoria'),{updateUrl:false,scroll:false});const dates=products.map(p=>Date.parse(p.checkedAt)).filter(Number.isFinite);$('#updated').textContent=dates.length?'Última consulta · '+new Date(Math.max(...dates)).toLocaleDateString('pt-BR'):''}).catch(()=>{renderCategories();applyTheme();$('#result-info').textContent='Não foi possível carregar a seleção. Atualize a página para tentar novamente.'});
