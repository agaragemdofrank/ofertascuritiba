
export const normalize=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const paths={
pet:'<path d="M15 28c-5-1-10 3-10 8 0 5 5 7 9 5 3-2 5-2 8 0 5 3 10 0 10-5 0-5-6-9-11-8"/><ellipse cx="7" cy="22" rx="3" ry="5" transform="rotate(-25 7 22)"/><ellipse cx="16" cy="15" rx="3" ry="5"/><ellipse cx="26" cy="16" rx="3" ry="5" transform="rotate(15 26 16)"/><ellipse cx="34" cy="24" rx="3" ry="5" transform="rotate(30 34 24)"/>',
decoracao:'<path d="M7 20 24 7l17 13M11 18v23h26V18M20 41V28h8v13M16 20h3m10 0h3"/><path d="M4 41h40"/>',
moda:'<path d="M20 11a4 4 0 0 1 8 0c0 3-4 4-4 8v3M24 22 6 33a3 3 0 0 0 2 5h32a3 3 0 0 0 2-5L24 22Z"/>',
beleza:'<path d="M17 22h14v20H17zM20 22V9l8-4v17M14 42h20M36 12h8m-4-4v8M6 27h6m-3-3v6"/>',
ferramentas:'<path d="m8 8 9 9-4 4-9-9a12 12 0 0 0 15 16l13 13a5 5 0 0 0 7-7L26 21A12 12 0 0 0 42 6l-9 9-4-4 9-9"/><circle cx="35" cy="37" r="1"/>',
automotivo:'<path d="m8 20 5-11h22l5 11M6 20h36v17H6zM11 37v5m26-5v5M7 27h9m16 0h9M19 31h10M3 18l5 2m32 0 5-2"/><path d="M17 14h14"/>',
computadores:'<rect x="6" y="7" width="36" height="26" rx="3"/><path d="M24 33v8m-10 0h20M6 27h36M17 17l4 3-4 3m9-3h5"/>',
games:'<path d="M15 15h18c7 0 10 7 11 16 1 7-5 9-9 3l-3-4H16l-3 4c-4 6-10 4-9-3 1-9 4-16 11-16Z"/><path d="M13 20v8m-4-4h8M31 21h.1m6 5h.1M20 15v-3h8V8"/>',
todas:'<path d="M9 6h21l12 12-24 24L6 30V9a3 3 0 0 1 3-3Z"/><circle cx="16" cy="16" r="3"/><path d="m21 30 10-10m-10 0h.1m10 10h.1"/>'
};
export const icon=key=>'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[key]||paths.todas)+'</svg>';
export const categories=[
{slug:'pet',label:'Pet',short:'Pet',eyebrow:'PARA QUEM É PARTE DA FAMÍLIA',title:'Mais carinho.\nMais cuidado.',description:'Achados para acompanhar a rotina de quem deixa a casa mais feliz.',strong:'#883E29',soft:'#FBEEE7',accent:'#F4C9A5',caption:'Cuidado em cada detalhe.',aliases:['pet','pet shop','animais']},
{slug:'decoracao',label:'Casa & decoração',short:'Decoração',eyebrow:'O SEU JEITO DE MORAR',title:'Sua casa.\nSeu lugar favorito.',description:'Da mesa posta aos pequenos detalhes: uma seleção para deixar a casa com a sua cara.',strong:'#4D6243',soft:'#EEF2E8',accent:'#DCE6BA',caption:'Pequenos detalhes. Outra casa.',aliases:['casa & cozinha','casa e decoracao','casa & decoracao','decoracao','casa','cozinha','casa moveis e decoracao']},
{slug:'moda',label:'Moda feminina',short:'Moda',eyebrow:'ESCOLHAS QUE TÊM A SUA CARA',title:'Vista o seu\npróprio estilo.',description:'Roupas, acessórios e detalhes para acompanhar seus dias, do seu jeito.',strong:'#76344F',soft:'#F9EDF2',accent:'#EFC6D6',caption:'Seu estilo, nos detalhes.',aliases:['moda','moda feminina','calcados roupas e bolsas']},
{slug:'beleza',label:'Beleza & cuidado',short:'Beleza',eyebrow:'UM TEMPO PARA VOCÊ',title:'Sua rotina.\nSeu cuidado.',description:'Uma seleção de beleza e cuidado pessoal para os seus momentos de pausa.',strong:'#684A83',soft:'#F3EDF8',accent:'#E0CFF0',caption:'Um cuidado só seu.',aliases:['beleza','beleza & cuidado','beleza e cuidado pessoal','cosmeticos']},
{slug:'ferramentas',label:'Ferramentas',short:'Ferramentas',eyebrow:'DO PROJETO AO FEITO',title:'Boas ideias\npedem boas ferramentas.',description:'Equipamentos e utilidades para reparar, construir e colocar seus projetos em prática.',strong:'#704611',soft:'#FFF3DD',accent:'#F4CC72',caption:'Pronto para o próximo projeto.',aliases:['ferramentas','construcao','ferramentas e construcao']},
{slug:'automotivo',label:'Automotivo',short:'Automotivo',eyebrow:'CUIDADO EM CADA QUILÔMETRO',title:'Sua garagem.\nSeu próximo upgrade.',description:'Peças, acessórios e cuidados para quem gosta de manter tudo em ordem.',strong:'#293E50',soft:'#EDF1F5',accent:'#D1DFEC',caption:'Atenção aos detalhes da sua garagem.',aliases:['automotivo','pecas de carro','acessorios para veiculos','carros']},
{slug:'computadores',label:'Computadores',short:'Computadores',eyebrow:'TECNOLOGIA PARA O SEU DIA',title:'Mais possibilidades\nno seu setup.',description:'Informática, periféricos e acessórios para trabalhar, criar e se conectar.',strong:'#214C86',soft:'#EAF1FB',accent:'#C8DDF8',caption:'Seu setup, bem escolhido.',aliases:['computadores','informatica','computador','notebooks']},
{slug:'games',label:'Games',short:'Games',eyebrow:'BEM-VINDO À PRÓXIMA FASE',title:'Seu jogo.\nSua próxima conquista.',description:'Consoles, acessórios e achados para aproveitar melhor o seu tempo de jogar.',strong:'#533795',soft:'#F0EBFC',accent:'#D9C9FB',caption:'Uma nova fase para o seu setup.',aliases:['games','videogames','video games','consoles']}
];
export const home={slug:'todas',label:'Todos os achados',short:'Todos',eyebrow:'CURADORIA COM OLHAR LOCAL',title:'Bons achados.\nPara cada parte\nda sua vida.',description:'Da casa ao setup, do cuidado à diversão. Explore o que combina com a sua rotina.',strong:'#153F32',soft:'#EDF2E8',accent:'#DBF185',caption:'À mesa, com mais estilo.'};
export function categoryFor(product){
 const raw=normalize(product.category);
 const exact=categories.find(c=>c.slug===raw||c.aliases.includes(raw));
 if(exact)return exact;
 const title=normalize(product.title);
 const tests=[['pet',/\b(racao|pet|gato|cachorro|canino|felino|coleira)\b/],['games',/\b(playstation|xbox|nintendo|videogame|joystick|gamepad)\b/],['automotivo',/\b(automotivo|carro|veiculo|pneu|retrovisor|motor|ignicao)\b/],['computadores',/\b(notebook|computador|processador|placa mae|ssd|memoria ram|mouse|monitor|teclado)\b/],['ferramentas',/\b(furadeira|parafusadeira|serra|alicate|soquete|catraca|lavadora de alta pressao)\b/],['moda',/\b(vestido|blusa|saia|calcinha|bolsa|sandalia|roupa)\b/],['beleza',/\b(wella|capilar|shampoo|perfume|maquiagem|hidratante|nutri.enrich)\b/],['decoracao',/\b(jantar|prato|xicara|cafeteira|manta|almofada|espelho|pote|sofa|cortina|decoracao)\b/]];
 const match=tests.find(([,regex])=>regex.test(title));
 return match?categories.find(c=>c.slug===match[0]):home;
}
