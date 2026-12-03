
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
let products=[],category='Todas',savedOnly=false,saved=new Set(),bannerIndex=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{saved=new Set(JSON.parse(localStorage.getItem('oc-saved')||'[]'))}catch{}
const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const valid=p=>Date.parse(p.expiresAt)>Date.now();
const discount=p=>p.oldPrice>p.price?Math.round((1-p.price/p.oldPrice)*100):0;
function save(id){saved.has(id)?saved.delete(id):saved.add(id);try{localStorage.setItem('oc-saved',JSON.stringify([...saved]))}catch{} render();$('#toast').textContent=saved.has(id)?'Achado salvo neste dispositivo.':'Achado removido dos salvos.';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2200)}
function render(){
 const q=$('#search').value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let shown=products.filter(p=>valid(p)&&(category==='Todas'||p.category===category)&&(!savedOnly||saved.has(p.id))&&(p.title+' '+p.category).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(q));
 if($('#sort').value==='price')shown.sort((a,b)=>a.price-b.price);
 if($('#sort').value==='discount')shown.sort((a,b)=>discount(b)-discount(a));
 $('#result-info').textContent=shown.length+' achado'+(shown.length===1?'':'s')+(savedOnly?' salvo'+(shown.length===1?'':'s'):' na seleção');
 $('#saved-count').textContent=saved.size;$('#saved').classList.toggle('selected',savedOnly);
 all('[data-filter]').forEach(b=>{b.classList.toggle('active',b.dataset.filter===category);b.setAttribute('aria-pressed',String(b.dataset.filter===category))});
 $('#products').innerHTML=shown.map(p=>'<article class="product"><div class="product-photo"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy">'+(discount(p)?'<span class="discount">'+discount(p)+'% OFF</span>':'')+'<button class="save-product" data-save="'+esc(p.id)+'" aria-label="'+(saved.has(p.id)?'Remover dos salvos: ':'Salvar: ')+esc(p.title)+'" aria-pressed="'+saved.has(p.id)+'">'+(saved.has(p.id)?'♥':'♡')+'</button></div><div class="product-content"><span class="product-category">'+esc(p.category)+'</span><h3>'+esc(p.title)+'</h3><div class="rating"><b>★</b> '+esc(p.rating||'—')+' <span> · Mercado Livre</span></div><div class="old-price">'+(p.oldPrice>p.price?'<s>'+money(p.oldPrice)+'</s>':'Preço consultado')+'</div><div class="price">'+money(p.price)+'</div><p class="payment">'+esc(p.payment)+'</p><a class="buy" href="'+esc(p.affiliateUrl)+'" target="_blank" rel="sponsored noopener noreferrer">Ver no Mercado Livre</a><p class="checked">Consultado em '+new Date(p.checkedAt).toLocaleDateString('pt-BR')+' · confirme na loja</p></div></article>').join('');
 $('#empty').hidden=shown.length>0;
 all('[data-save]').forEach(b=>b.onclick=()=>save(b.dataset.save));
}
function filter(value){category=value;savedOnly=false;render();$('#ofertas').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
function banner(){
 const picks=products.filter(p=>valid(p)&&p.featuredRank!=null).sort((a,b)=>a.featuredRank-b.featuredRank);
 if(!picks.length){$('#spotlight').innerHTML='<p>Novos destaques em breve.</p>';return}
 bannerIndex%=picks.length;const p=picks[bannerIndex];
 $('#spotlight').innerHTML='<div class="spotlight"><span class="eyebrow">PUBLICIDADE · NOSSA SELEÇÃO</span><h3>'+esc(p.category==='Beleza'?'Um cuidado só seu.':'Pequenos detalhes. Outra casa.')+'</h3><p>'+esc(p.note)+'</p><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'"><div class="spot-price">'+money(p.price)+'</div><a target="_blank" rel="sponsored noopener noreferrer" href="'+esc(p.affiliateUrl)+'">Ver produto no Mercado Livre</a><div class="banner-dots">'+picks.map((_,i)=>'<button data-slide="'+i+'" class="'+(i===bannerIndex?'active':'')+'" aria-label="Ver destaque '+(i+1)+'" aria-pressed="'+(i===bannerIndex)+'"></button>').join('')+'</div></div>';
 all('[data-slide]').forEach(b=>b.onclick=()=>{bannerIndex=Number(b.dataset.slide);banner()});
}
$('#search-form').onsubmit=e=>{e.preventDefault();$('#ofertas').scrollIntoView()};$('#search').oninput=render;$('#sort').onchange=render;
all('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter));
all('[data-category]').forEach(b=>b.onclick=()=>filter(b.dataset.category));
all('[data-preset]').forEach(b=>b.onclick=()=>filter(b.dataset.preset));
$('#saved').onclick=()=>{savedOnly=!savedOnly;category='Todas';render();$('#ofertas').scrollIntoView()};
$('#reset').onclick=()=>{$('#search').value='';category='Todas';savedOnly=false;render()};
function pauseUI(){$('#pause-banner').textContent=paused?'Continuar':'Pausar';$('#pause-banner').setAttribute('aria-pressed',String(paused))}
$('#pause-banner').onclick=()=>{paused=!paused;pauseUI()};pauseUI();
setInterval(()=>{if(!paused&&!document.hidden&&!$('#spotlight').matches(':hover')&&!$('#spotlight').contains(document.activeElement)){bannerIndex++;banner()}},8000);
setInterval(()=>{render();banner()},60000);
$('#year').textContent=new Date().getFullYear();
const dialogText={privacy:'<h2>Sua privacidade</h2><p>Os favoritos ficam apenas no armazenamento local deste navegador. Não solicitamos cadastro nem usamos ferramentas próprias de análise de tráfego nesta versão.</p><p>Ao abrir uma oferta, você visita o Mercado Livre, que aplica suas próprias regras de privacidade e atribuição de afiliados. As fontes podem ser carregadas do Google Fonts. A hospedagem pode registrar acessos técnicos.</p><p>Você pode apagar os favoritos limpando os dados deste site no navegador.</p>',about:'<h2>Sobre nossa seleção</h2><p>Ofertas Curitiba é uma vitrine independente. Selecionamos produtos e compartilhamos links de afiliado do Mercado Livre.</p><p>Podemos receber comissão quando uma compra elegível é feita por esses links. A comissão pode influenciar a escolha e a ordem dos destaques publicitários. Preços, avaliações e descontos são registros da data de consulta, não uma garantia de menor preço.</p><p>Pagamento, frete, disponibilidade, devoluções e atendimento da compra são tratados com o Mercado Livre e o vendedor.</p>'};
all('[data-dialog]').forEach(b=>b.onclick=()=>{$('#dialog-copy').innerHTML=dialogText[b.dataset.dialog];$('#info-dialog').showModal()});$('#close-dialog').onclick=()=>$('#info-dialog').close();
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#search').focus()}});
fetch('catalog.json').then(r=>{if(!r.ok)throw Error('catalog');return r.json()}).then(data=>{products=data;render();banner()}).catch(()=>{$('#result-info').textContent='Não foi possível carregar a seleção. Atualize a página para tentar novamente.'});
