/* ---------------- DADOS ---------------- */
/* categorias com sugestões; o artista sempre escreve o que faz, e as especialidades novas entram nos filtros */
const CATS = {
  "Músicos": ["Banda","Cantor(a)","DJ","Instrumentista","Cordas","Saxofonista","Samba","Sertanejo","Rock","Coral"],
  "Dançarinos": ["Dança do ventre","Tribal fusion","Dança de salão","Hip hop","Danças urbanas","Acrobacia","Forró","Axé"],
  "Bailarinos": ["Ballet clássico","Contemporâneo","Jazz"],
  "Mágicos": ["Mágica de palco","Close-up","Infantil","Mentalismo"],
  "Artes cênicas": ["Teatro","Palhaço","Circo","Acrobacia","Malabares","Perna de pau","Stand-up","Contação de histórias"],
  "Cosplay": ["Anime","Super-heróis","Games","Personagens infantis"],
  "Sósias": ["Cantores","Atores","Personalidades"],
  "Fotógrafos": ["Casamento","Ensaio","Eventos","Produto"],
  "Pintores": ["Óleo","Aquarela","Grafite","Retrato","Ilustração"],
  "Artesãos": ["Cerâmica","Madeira","Escultura","Crochê","Bijuteria","Macramê","Papelaria"]
};
const UFS = {AC:["Acre",-9.97,-67.81],AL:["Alagoas",-9.65,-35.73],AP:["Amapá",0.03,-51.07],AM:["Amazonas",-3.12,-60.02],BA:["Bahia",-12.97,-38.5],
  CE:["Ceará",-3.73,-38.52],DF:["Distrito Federal",-15.79,-47.88],ES:["Espírito Santo",-20.32,-40.34],GO:["Goiás",-16.68,-49.25],MA:["Maranhão",-2.53,-44.3],
  MT:["Mato Grosso",-15.6,-56.1],MS:["Mato Grosso do Sul",-20.47,-54.62],MG:["Minas Gerais",-19.92,-43.94],PA:["Pará",-1.46,-48.49],PB:["Paraíba",-7.12,-34.86],
  PR:["Paraná",-25.43,-49.27],PE:["Pernambuco",-8.05,-34.88],PI:["Piauí",-5.09,-42.8],RJ:["Rio de Janeiro",-22.91,-43.17],RN:["Rio Grande do Norte",-5.79,-35.21],
  RS:["Rio Grande do Sul",-30.03,-51.23],RO:["Rondônia",-8.76,-63.9],RR:["Roraima",2.82,-60.67],SC:["Santa Catarina",-27.59,-48.55],SP:["São Paulo",-23.55,-46.63],
  SE:["Sergipe",-10.91,-37.07],TO:["Tocantins",-10.18,-48.33]};
const img = (seed,w=600,h=400)=>`https://picsum.photos/seed/apollus-${seed}/${w}/${h}`;

const BASE = [
 {id:"vinil80",handle:"bandavinil80",artistico:"Banda Vinil 80",nome:"Vinil 80 Produções Musicais",cat:"Músicos",sub:["Banda","Flashback"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Jardim Irajá",lat:-21.205,lng:-47.805,integrantes:"Ana (voz), Rafa (guitarra), Léo (baixo), Duda (bateria)",bio:"Flashback dos anos 70, 80 e 90 para casamentos, formaturas e festas. Repertório montado com o contratante.",info:"Equipamento de som próprio para até 150 pessoas.",servicos:[{n:"Show 2h",p:1800,u:"serviço"},{n:"Show 3h",p:2400,u:"serviço"}]},
 {id:"layla",handle:"laylasaid.danca",artistico:"Layla Saïd",nome:"Layla Saïd",cat:"Dançarinos",sub:["Dança do ventre","Dança com espada"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Centro",lat:-21.178,lng:-47.811,integrantes:"",bio:"Bailarina de dança do ventre há 12 anos. Apresentações com espada, véu wings e snujs.",info:"Figurinos próprios. Atende aniversários e eventos corporativos.",servicos:[{n:"Apresentação 20 min",p:450,u:"serviço"},{n:"Aula particular",p:120,u:"serviço"}]},
 {id:"giraceu",handle:"trupegiraceu",artistico:"Trupe Gira-Céu",nome:"Trupe Gira-Céu Artes Circenses",cat:"Artes cênicas",sub:["Circo","Acrobacia","Malabares","Perna de pau"],cidade:"Sertãozinho",uf:"SP",bairro:"Centro",lat:-21.138,lng:-47.989,integrantes:"Caio, Júlia e Bento",bio:"Acrobacia aérea, malabares com fogo e recepção em perna de pau.",info:"Precisa de pé-direito de 5 m para números aéreos.",servicos:[{n:"Espetáculo 30 min",p:900,u:"serviço"},{n:"Recepção em perna de pau (1h)",p:600,u:"serviço"}]},
 {id:"kalunga",handle:"djkalunga",artistico:"DJ Kalunga",nome:"Marcos Kalunga",cat:"Músicos",sub:["DJ"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Ribeirânia",lat:-21.197,lng:-47.781,integrantes:"",bio:"Funk, sertanejo, eletrônica e flashback. Leitura de pista é a especialidade.",info:"Leva som e iluminação.",servicos:[{n:"Festa 4h",p:1200,u:"serviço"}]},
 {id:"marina",handle:"marinatavares.foto",artistico:"Marina Tavares Fotografia",nome:"Marina Tavares",cat:"Fotógrafos",sub:["Casamento","Ensaio"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Jardim Botânico",lat:-21.215,lng:-47.83,integrantes:"",bio:"Fotografia documental de casamento e ensaios ao ar livre com luz natural.",info:"Entrega em galeria online em até 30 dias.",servicos:[{n:"Ensaio externo",p:650,u:"serviço"},{n:"Casamento completo",p:4500,u:"serviço"}]},
 {id:"ocre",handle:"atelierocre",artistico:"Atelier Ocre",nome:"Helena Prado",cat:"Pintores",sub:["Óleo"],cidade:"Brodowski",uf:"SP",bairro:"Centro",lat:-20.986,lng:-47.66,integrantes:"",bio:"Óleo sobre tela inspirado no interior paulista: cafezais, estradas de terra e gente do campo.",info:"Envia obras para todo o Brasil.",servicos:[{n:"Obra: Cafezal ao entardecer (60×80)",p:1600,u:"obra"},{n:"Pintura sob encomenda",p:900,u:"serviço"}]},
 {id:"murovivo",handle:"coletivomurovivo",artistico:"Coletivo Muro Vivo",nome:"Coletivo Muro Vivo",cat:"Pintores",sub:["Grafite","Muralismo"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Vila Virgínia",lat:-21.165,lng:-47.832,integrantes:"Tito, Nara e Jhow",bio:"Murais para comércios, escolas e eventos. Do esboço à parede.",info:"Tinta inclusa no valor por m².",servicos:[{n:"Mural",p:180,u:"por m²"}]},
 {id:"allegro",handle:"quartetoallegro",artistico:"Quarteto Allegro",nome:"Quarteto Allegro",cat:"Músicos",sub:["Cordas","Música erudita"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Alto da Boa Vista",lat:-21.216,lng:-47.812,integrantes:"2 violinos, viola e violoncelo",bio:"Música erudita e pop instrumental para cerimônias e coquetéis.",info:"",servicos:[{n:"Cerimônia",p:1500,u:"serviço"},{n:"Cerimônia + coquetel",p:2300,u:"serviço"}]},
 {id:"theo",handle:"magicotheo",artistico:"Mágico Theo",nome:"Theo Nascimento",cat:"Mágicos",sub:["Mágica de palco","Infantil"],cidade:"Cravinhos",uf:"SP",bairro:"Centro",lat:-21.34,lng:-47.729,integrantes:"",bio:"Mágica de palco e close-up para festas infantis e corporativas.",info:"",servicos:[{n:"Show infantil 1h",p:700,u:"serviço"}]},
 {id:"passoadois",handle:"ciapassoadois",artistico:"Cia. Passo a Dois",nome:"Cia. Passo a Dois",cat:"Dançarinos",sub:["Dança de salão","Valsa"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Jardim Paulista",lat:-21.19,lng:-47.822,integrantes:"Paula e Henrique",bio:"Coreografias de valsa para 15 anos e casamentos. Ensaios com o casal.",info:"",servicos:[{n:"Coreografia de valsa",p:800,u:"serviço"},{n:"Aula avulsa",p:100,u:"serviço"}]},
 {id:"crewraiz",handle:"crewraiz",artistico:"Crew Raiz",nome:"Crew Raiz",cat:"Dançarinos",sub:["Hip hop","Breaking","Acrobacia"],cidade:"Serrana",uf:"SP",bairro:"Centro",lat:-21.211,lng:-47.597,integrantes:"6 dançarinos",bio:"Breaking e hip hop com acrobacias de solo. Batalhas, shows e oficinas.",info:"",servicos:[{n:"Apresentação 15 min",p:600,u:"serviço"},{n:"Oficina 2h",p:400,u:"serviço"}]},
 {id:"biasax",handle:"biasax",artistico:"Bia Sax",nome:"Beatriz Lemos",cat:"Músicos",sub:["Saxofonista","Instrumentista"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Nova Ribeirânia",lat:-21.2,lng:-47.786,integrantes:"",bio:"Sax ao vivo com DJ ou playback para coquetéis, casamentos e lojas.",info:"",servicos:[{n:"Coquetel 2h",p:900,u:"serviço"}]},
 {id:"lume",handle:"lumeilustra",artistico:"Lume Ilustra",nome:"Lucas Mendes",cat:"Pintores",sub:["Ilustração","Retrato"],cidade:"Jardinópolis",uf:"SP",bairro:"Centro",lat:-21.018,lng:-47.764,integrantes:"",bio:"Retratos ilustrados, capas de livro e ilustração infantil.",info:"Entrega digital ou impressa.",servicos:[{n:"Retrato ilustrado",p:250,u:"obra"},{n:"Ilustração de livro (página)",p:180,u:"serviço"}]},
 {id:"clique",handle:"cliqueeventos",artistico:"Clique Eventos",nome:"Clique Eventos",cat:"Fotógrafos",sub:["Eventos"],cidade:"Batatais",uf:"SP",bairro:"Centro",lat:-20.891,lng:-47.585,integrantes:"",bio:"Cobertura de aniversários, formaturas e eventos corporativos.",info:"",servicos:[{n:"Cobertura 4h",p:1100,u:"serviço"}]},
 {id:"perola",handle:"estudioperola",artistico:"Estúdio Pérola",nome:"Estúdio de Ballet Pérola",cat:"Bailarinos",sub:["Ballet clássico","Contemporâneo"],cidade:"Franca",uf:"SP",bairro:"Centro",lat:-20.539,lng:-47.401,integrantes:"Grupo de 8 bailarinas",bio:"Ballet clássico e contemporâneo para eventos e abertura de espetáculos.",info:"",servicos:[{n:"Apresentação",p:700,u:"serviço"}]},
 {id:"pipoca",handle:"palhacapipoca",artistico:"Palhaça Pipoca",nome:"Renata Alves",cat:"Artes cênicas",sub:["Palhaço","Recreação"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Ipiranga",lat:-21.16,lng:-47.826,integrantes:"",bio:"Recreação, brincadeiras e esquetes de palhaçaria para festas infantis.",info:"",servicos:[{n:"Festa infantil 2h",p:500,u:"serviço"}]},
 {id:"seresta",handle:"duoseresta",artistico:"Duo Seresta",nome:"Duo Seresta",cat:"Músicos",sub:["Cantor(a)","MPB","Sertanejo"],cidade:"Sertãozinho",uf:"SP",bairro:"Jardim Soljumar",lat:-21.13,lng:-47.995,integrantes:"Voz e violão",bio:"MPB, sertanejo raiz e seresta para bares e jantares.",info:"",servicos:[{n:"Barzinho 3h",p:700,u:"serviço"}]},
 {id:"romano",handle:"daviromano.arte",artistico:"Davi Romano Esculturas",nome:"Davi Romano",cat:"Artesãos",sub:["Madeira","Escultura"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Campos Elíseos",lat:-21.17,lng:-47.8,integrantes:"",bio:"Esculturas em madeira de demolição e peças decorativas únicas.",info:"",servicos:[{n:"Obra: Garça em peroba (80 cm)",p:1200,u:"obra"}]},
 {id:"bonde",handle:"rodadobonde",artistico:"Roda do Bonde",nome:"Roda do Bonde",cat:"Músicos",sub:["Samba","Banda","Pagode"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Vila Tibério",lat:-21.175,lng:-47.832,integrantes:"7 músicos",bio:"Roda de samba e pagode raiz para festas, feijoadas e bares.",info:"",servicos:[{n:"Roda 3h",p:2000,u:"serviço"}]},
 {id:"aisha",handle:"aishatribal",artistico:"Aisha Tribal",nome:"Aisha Moreira",cat:"Dançarinos",sub:["Tribal fusion","Dança do ventre","Dança com fogo"],cidade:"Franca",uf:"SP",bairro:"Centro",lat:-20.545,lng:-47.395,integrantes:"",bio:"Tribal fusion e dança do ventre com fogo.",info:"",servicos:[{n:"Apresentação 15 min",p:400,u:"serviço"}]},
 {id:"kira",handle:"kira.cosplay",artistico:"Kira Cosplay",nome:"Kira Lopes",cat:"Cosplay",sub:["Anime","Games","Personagens infantis"],cidade:"Ribeirão Preto",uf:"SP",bairro:"Lagoinha",lat:-21.185,lng:-47.77,integrantes:"",bio:"Cosplays feitos à mão para festas temáticas, eventos geek e lançamentos.",info:"Figurinos próprios, mais de 30 personagens.",servicos:[{n:"Presença em festa (1h)",p:350,u:"serviço"},{n:"Cosplay sob encomenda",p:1200,u:"obra"}]},
 {id:"sosias",handle:"sosiasecovers",artistico:"Sósias & Covers",nome:"Agência Sósias & Covers",cat:"Sósias",sub:["Cantores","Atores"],cidade:"São Paulo",uf:"SP",bairro:"Pinheiros",lat:-23.566,lng:-46.69,integrantes:"Elenco com 15 sósias",bio:"Sósias e covers caracterizados para festas temáticas, ações de marketing e eventos corporativos.",info:"Atende todo o estado.",servicos:[{n:"Presença 1h com fotos",p:900,u:"serviço"},{n:"Show cover 40 min",p:1800,u:"serviço"}]},
 {id:"barro",handle:"barroeluz",artistico:"Barro & Luz Cerâmica",nome:"Sônia Ferraz",cat:"Artesãos",sub:["Cerâmica","Peças utilitárias"],cidade:"Uberaba",uf:"MG",bairro:"Centro",lat:-19.747,lng:-47.938,integrantes:"",bio:"Cerâmica artesanal de alta temperatura: canecas, vasos e lembrancinhas.",info:"Lembrancinhas sob encomenda a partir de 30 peças.",servicos:[{n:"Obra: Vaso esmaltado (35 cm)",p:380,u:"obra"},{n:"Lembrancinhas (kit 30 peças)",p:900,u:"serviço"}]},
 {id:"mente",handle:"mentalistarafael",artistico:"Rafael Mentalista",nome:"Rafael Duarte",cat:"Mágicos",sub:["Mentalismo","Close-up"],cidade:"Belo Horizonte",uf:"MG",bairro:"Savassi",lat:-19.937,lng:-43.935,integrantes:"",bio:"Mentalismo e mágica de perto para eventos corporativos e casamentos.",info:"",servicos:[{n:"Close-up 2h",p:1500,u:"serviço"}]},
 {id:"conta",handle:"contacaodamaria",artistico:"Maria Conta Histórias",nome:"Maria Lúcia Rocha",cat:"Artes cênicas",sub:["Contação de histórias","Teatro"],cidade:"Rio de Janeiro",uf:"RJ",bairro:"Tijuca",lat:-22.925,lng:-43.232,integrantes:"",bio:"Contação de histórias com bonecos e música para escolas, bibliotecas e festas.",info:"",servicos:[{n:"Sessão 50 min",p:550,u:"serviço"}]},
 {id:"fios",handle:"fiosdavo",artistico:"Fios da Vó",nome:"Teresa Kowalski",cat:"Artesãos",sub:["Crochê","Amigurumi"],cidade:"Curitiba",uf:"PR",bairro:"Batel",lat:-25.443,lng:-49.29,integrantes:"",bio:"Crochê e amigurumi feitos à mão. Bonecos personalizados e decoração.",info:"",servicos:[{n:"Obra: Amigurumi personalizado",p:180,u:"obra"}]},
 {id:"produto",handle:"lentaestudio",artistico:"Lenta Estúdio",nome:"Lenta Estúdio Fotográfico",cat:"Fotógrafos",sub:["Produto","Gastronomia"],cidade:"Campinas",uf:"SP",bairro:"Cambuí",lat:-22.894,lng:-47.051,integrantes:"",bio:"Fotos de produto e gastronomia para e-commerce, cardápios e redes sociais.",info:"",servicos:[{n:"Pacote 20 fotos",p:800,u:"serviço"}]},
 {id:"contempo",handle:"ciacorpoaberto",artistico:"Cia. Corpo Aberto",nome:"Cia. Corpo Aberto",cat:"Bailarinos",sub:["Contemporâneo","Jazz"],cidade:"São Paulo",uf:"SP",bairro:"Bela Vista",lat:-23.558,lng:-46.645,integrantes:"5 bailarinos",bio:"Dança contemporânea para festivais, aberturas e intervenções urbanas.",info:"",servicos:[{n:"Intervenção 20 min",p:1600,u:"serviço"}]}
];

/* armazenamento local (cadastros e propostas) */
const store = {
  get(k){try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return []}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let ARTISTS = [];
function loadArtists(){ ARTISTS = BASE.concat(store.get("apollus_artistas")); ARTISTS.forEach(a=>{a.handle=a.handle||a.id;a.uf=a.uf||"SP";}); }
loadArtists();

/* ---------------- UTIL ---------------- */
const $ = s=>document.querySelector(s);
/* só aceita links https ou imagens geradas pelo próprio site (data:image); bloqueia javascript: e afins */
const safeUrl = u=>{u=String(u??"").trim();return /^https:\/\//i.test(u)||/^data:image\/(png|jpe?g|webp);base64,[a-z0-9+\/=]+$/i.test(u)?u:"";};
const cssUrl = u=>safeUrl(u).replace(/["'()\\\s]/g,c=>"%"+c.charCodeAt(0).toString(16).padStart(2,"0"));
const esc = s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const brl = v=>Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0});
const fromPrice = a=>a.servicos.length?Math.min(...a.servicos.map(s=>s.p)):0;
const cover = a=>a.capa||img(a.id+"-capa",1640,624);
const avatar = a=>a.foto||img(a.id+"-av",300,300);
function km(a,b){const R=6371,r=x=>x*Math.PI/180;const dLa=r(b[0]-a[0]),dLo=r(b[1]-a[1]);
  const h=Math.sin(dLa/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));}

let map=null, layer=null;
function killMap(){ if(map){map.remove();map=null;} }

/* ---------------- MODO (DEMONSTRAÇÃO OU SUPABASE) ---------------- */
const CFG = window.APOLLUS_CONFIG || {};
const SUPA = !!(CFG.supabaseUrl && CFG.supabaseAnonKey && window.supabase);
const sb = SUPA ? window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseAnonKey) : null;
let USER = null, NEGS = [], FAVS = [], APOIOS = [], CONTR = {}, CANAL = null;
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, c => (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)));
const ORIGEM = { Instagram: "instagram", Facebook: "facebook", YouTube: "youtube", TikTok: "tiktok" };
function falha(error, texto) { console.error(error); toast(texto || "Não foi possível concluir. Tente de novo."); }

const API = {
  /* artistas da vitrine */
  async loadArtists() {
    if (!SUPA) { loadArtists(); return; }
    const [ar, sv, md, pj, rc] = await Promise.all([
      sb.from("artistas").select("*").eq("ativo", true),
      sb.from("servicos").select("*").eq("ativo", true).order("preco"),
      sb.from("midias").select("*").order("ordem"),
      sb.from("projetos_progresso").select("*").eq("status", "aberto"),
      sb.from("recompensas").select("*").order("valor"),
    ]);
    if (ar.error) { falha(ar.error, "Não foi possível carregar os artistas."); ARTISTS = []; return; }
    const by = (rows, k) => (rows || []).reduce((m, r) => ((m[r[k]] = m[r[k]] || []).push(r), m), {});
    const S = by(sv.data, "artista_id"), M = by(md.data, "artista_id"), P = by(pj.data, "artista_id"), R = by(rc.data, "projeto_id");
    ARTISTS = ar.data.map(a => {
      const p = (P[a.id] || [])[0];
      return {
        id: a.id, user_id: a.user_id, demo: a.demo, handle: a.handle, artistico: a.nome_artistico, nome: a.nome, cat: a.categoria,
        sub: a.especialidades || [], cidade: a.cidade, uf: a.uf, bairro: a.bairro || "", lat: Number(a.lat), lng: Number(a.lng),
        integrantes: a.integrantes || "", bio: a.bio || "", info: a.informacoes || "", foto: a.foto_url || "", capa: a.capa_url || "",
        servicos: (S[a.id] || []).map(s => ({ id: s.id, n: s.nome, p: Number(s.preco), u: s.unidade })),
        galeria: (M[a.id] || []).filter(m => m.tipo === "foto").map(m => m.url),
        reels: (M[a.id] || []).filter(m => m.tipo === "reel").map(m => ({ url: m.url, thumb: m.thumb_url || "" })),
        projeto: p ? { id: p.id, titulo: p.titulo, desc: p.descricao || "", meta: Number(p.meta), base: Number(p.arrecadado), apoiadores: Number(p.apoiadores),
          recompensas: (R[p.id] || []).map(r => ({ id: r.id, v: Number(r.valor), t: r.descricao })) } : null,
      };
    }).filter(a => a.servicos.length && !isNaN(a.lat));
  },

  /* dados do usuário logado */
  async loadUser() {
    if (!SUPA) {
      NEGS = store.get("apollus_negs"); FAVS = store.get("apollus_favs"); APOIOS = store.get("apollus_apoios");
      const c = store.get("apollus_contratante"); CONTR = Array.isArray(c) ? {} : c; return;
    }
    if (!USER) { NEGS = []; FAVS = []; APOIOS = []; CONTR = {}; return; }
    const [f, ap, ct] = await Promise.all([
      sb.from("favoritos").select("artista_id").eq("user_id", USER.id),
      sb.from("apoios").select("*").eq("apoiador_id", USER.id).order("criado_em"),
      sb.from("contratantes").select("*").eq("user_id", USER.id).maybeSingle(),
    ]);
    FAVS = (f.data || []).map(x => x.artista_id);
    APOIOS = (ap.data || []).map(x => ({ id: x.id, artista: x.artista_id, tipo: x.tipo, valor: Number(x.valor), status: x.status,
      ts: Date.parse(x.criado_em), recompensa: (ARTISTS.find(a => a.id === x.artista_id)?.projeto?.recompensas || []).find(r => r.id === x.recompensa_id)?.t || "" }));
    CONTR = ct.data || { nome: USER.user_metadata?.nome || "" };
    await API.loadNegs();
  },

  async loadNegs() {
    if (!SUPA) { NEGS = store.get("apollus_negs"); return; }
    if (!USER) { NEGS = []; return; }
    const { data: ns, error } = await sb.from("negociacoes").select("*").order("criado_em", { ascending: false });
    if (error) { falha(error); return; }
    const ids = ns.map(n => n.id);
    const [ms, pg, ct] = ids.length ? await Promise.all([
      sb.from("mensagens").select("*").in("negociacao_id", ids).order("criado_em"),
      sb.from("pagamentos").select("*").in("negociacao_id", ids),
      sb.from("contratos").select("negociacao_id, texto").in("negociacao_id", ids),
    ]) : [{ data: [] }, { data: [] }, { data: [] }];
    const old = Object.fromEntries(NEGS.map(n => [n.id, n]));
    NEGS = ns.map(n => {
      const pgs = (pg.data || []).filter(p => p.negociacao_id === n.id), ps = pgs.find(p => p.parte === "sinal"), pd = pgs.find(p => p.parte === "saldo");
      return {
        id: n.id, artista: n.artista_id, contratante_id: n.contratante_id, servico: n.servico_nome, unidade: n.unidade,
        nome: n.contratante_nome, contato: n.contratante_contato, data: n.data_evento || "", hora: (n.hora_evento || "").slice(0, 5),
        local: n.local_evento || "", valorInicial: Number(n.valor_inicial), valor: Number(n.valor_atual), status: n.status,
        criado: Date.parse(n.criado_em), sinalPct: n.sinal_pct,
        valores: ps ? { sinal: Number(ps.valor), saldo: pd ? Number(pd.valor) : 0 } : null,
        pago: { sinal: ps?.status === "pago", saldo: pd?.status === "pago" },
        msgs: (ms.data || []).filter(m => m.negociacao_id === n.id).map(m => ({ de: m.autor, t: m.texto, ts: Date.parse(m.criado_em) })),
        contrato: (ct.data || []).find(c => c.negociacao_id === n.id)?.texto || "",
        pix: old[n.id]?.pix || null,
      };
    });
  },

  async refreshNeg(id) {
    await API.loadNegs();
    const n = getNeg(id);
    if (SUPA && n && ["aceita", "confirmada", "concluida"].includes(n.status) && !n.pix) {
      const { data } = await sb.rpc("pix_da_negociacao", { p_neg: id });
      if (data && data[0]) n.pix = { tipo: data[0].tipo_chave, chave: data[0].chave, titular: data[0].titular, sinal: data[0].sinal_pct };
    }
    updateNavCount();
    return n;
  },

  async createNeg(a, s, f) {
    if (!SUPA) {
      const n = { id: Date.now(), artista: a.id, servico: s.n, unidade: s.u, nome: f.nome, contato: f.contato, data: f.data, hora: f.hora, local: f.local,
        valorInicial: Number(f.valor), valor: Number(f.valor), status: "enviada", msgs: [], pago: { sinal: false, saldo: false }, criado: Date.now() };
      sysMsg(n, `Proposta enviada: ${s.n} por ${brl(n.valor)}`);
      if (f.msg.trim()) n.msgs.push({ de: "contratante", t: f.msg.trim(), ts: Date.now() });
      saveNeg(n);
      setTimeout(() => { const m = getNeg(n.id); if (!m) return;
        m.msgs.push({ de: "artista", t: `Oi, ${f.nome.split(" ")[0]}! Recebi sua proposta e já estou olhando a agenda. Me conta um pouco mais sobre o evento?`, ts: Date.now() });
        saveNeg(m); drawChat(m); }, 1800);
      return n.id;
    }
    const id = uuid();
    const { error } = await sb.from("negociacoes").insert({
      id, artista_id: a.id, contratante_id: USER.id, servico_id: s.id || null, servico_nome: s.n, unidade: s.u,
      contratante_nome: f.nome, contratante_contato: f.contato, data_evento: f.data || null, hora_evento: f.hora || null,
      local_evento: f.local || null, valor_inicial: Number(f.valor), valor_atual: Number(f.valor) });
    if (error) { falha(error, "Não foi possível enviar a proposta."); return null; }
    if (f.msg.trim()) await sb.from("mensagens").insert({ negociacao_id: id, autor: "contratante", autor_id: USER.id, texto: f.msg.trim() });
    if (!CONTR.nome) { CONTR.nome = f.nome; await sb.from("contratantes").upsert({ user_id: USER.id, nome: f.nome }); }
    await API.loadNegs();
    return id;
  },

  async sendMsg(id, quem, texto) {
    if (!SUPA) { const m = getNeg(id); m.msgs.push({ de: quem, t: texto, ts: Date.now() }); saveNeg(m); return; }
    const { error } = await sb.from("mensagens").insert({ negociacao_id: id, autor: quem, autor_id: USER.id, texto });
    if (error) falha(error, "Mensagem não enviada.");
  },

  async act(id, what, valor) {
    if (!SUPA) {
      const n = getNeg(id);
      if (what === "aceitar") { n.status = "aceita"; sysMsg(n, `${papel === "artista" ? "Artista" : "Contratante"} aceitou ${brl(n.valor)}. Contrato gerado.`); }
      if (what === "recusar") { n.status = "recusada"; sysMsg(n, `${papel === "artista" ? "Artista" : "Contratante"} recusou a proposta.`); }
      if (what === "cancelar") { n.status = "recusada"; sysMsg(n, "Contratante cancelou a proposta."); }
      if (what === "contra") { n.valor = valor; n.status = "contraproposta"; sysMsg(n, `Contraproposta do artista: ${brl(valor)}`); }
      saveNeg(n); return;
    }
    const upd = what === "aceitar" ? { status: "aceita" } : what === "contra" ? { status: "contraproposta", valor_atual: valor } : { status: "recusada" };
    const { error } = await sb.from("negociacoes").update(upd).eq("id", id);
    if (error) falha(error, error.message);
  },

  async pay(id, parte) {
    if (!SUPA) {
      const n = getNeg(id), a = artistaDe(n);
      if (parte === "sinal") { n.pago.sinal = true; n.status = "confirmada"; sysMsg(n, `Sinal de ${brl(sinalOf(n, a))} confirmado. Data garantida!`); }
      else { n.pago.saldo = true; n.status = "concluida"; sysMsg(n, `Saldo de ${brl(n.valor - sinalOf(n, a))} confirmado. Negociação concluída.`); }
      saveNeg(n); return true;
    }
    const { data, error } = await sb.functions.invoke("simular-pix", { body: { negociacao_id: id, parte } });
    if (error || data?.erro) { falha(error, data?.erro || "Pagamento de teste indisponível. Confira se a função simular-pix foi publicada."); return false; }
    return true;
  },

  async toggleFav(id) {
    const on = FAVS.includes(id);
    if (!SUPA) { FAVS = on ? FAVS.filter(x => x !== id) : FAVS.concat(id); store.set("apollus_favs", FAVS); return; }
    const r = on ? await sb.from("favoritos").delete().eq("user_id", USER.id).eq("artista_id", id)
                 : await sb.from("favoritos").insert({ user_id: USER.id, artista_id: id });
    if (r.error) return falha(r.error);
    FAVS = on ? FAVS.filter(x => x !== id) : FAVS.concat(id);
  },

  async apoiar(a, f, ri) {
    if (!SUPA) {
      APOIOS.push({ id: Date.now(), artista: a.id, tipo: f.tipo, valor: Number(f.valor), recompensa: f.recompensa, nome: f.nome, ts: Date.now() });
      store.set("apollus_apoios", APOIOS);
      if (!CONTR.nome) { CONTR.nome = f.nome; store.set("apollus_contratante", CONTR); }
      return true;
    }
    const id = uuid(), pj = a.projeto;
    const { error } = await sb.from("apoios").insert({ id, apoiador_id: USER.id, artista_id: a.id, tipo: f.tipo, valor: Number(f.valor),
      projeto_id: f.tipo === "projeto" && pj ? pj.id : null, recompensa_id: f.tipo === "projeto" && pj && ri >= 0 ? pj.recompensas[ri]?.id || null : null });
    if (error) { falha(error, error.message); return false; }
    const { data, error: e2 } = await sb.functions.invoke("simular-pix", { body: { apoio_id: id } });
    if (e2 || data?.erro) { falha(e2, data?.erro || "Pagamento de teste indisponível."); }
    await API.loadArtists(); await API.loadUser();
    return true;
  },

  async saveContratante(c) {
    CONTR = c;
    if (!SUPA) { store.set("apollus_contratante", c); return; }
    const { error } = await sb.from("contratantes").upsert({ user_id: USER.id, ...c });
    if (error) falha(error, error.message);
  },

  async createArtist(novo, arquivos) {
    if (!SUPA) {
      const mine = store.get("apollus_artistas"); mine.push(novo);
      try { localStorage.setItem("apollus_artistas", JSON.stringify(mine)); }
      catch (err) { novo.galeria = novo.galeria.slice(0, 3); try { localStorage.setItem("apollus_artistas", JSON.stringify(mine)); } catch (e2) { novo.galeria = []; store.set("apollus_artistas", mine); }
        alert("Seu navegador tem pouco espaço: guardamos só as 3 primeiras fotos nesta demonstração."); }
      loadArtists(); return true;
    }
    const livre = await sb.rpc("handle_disponivel", { p_handle: novo.handle });
    if (livre.data === false) { toast(`@${novo.handle} já está em uso.`); return false; }
    const up = async (dataUrl, nome) => dataUrl ? await API.subir(dataUrl, nome) : "";
    const id = uuid();
    const foto = await up(arquivos.foto, "perfil"), capa = await up(arquivos.capa, "capa");
    const { error } = await sb.from("artistas").insert({ id, user_id: USER.id, handle: novo.handle, nome: novo.nome, nome_artistico: novo.artistico,
      categoria: novo.cat, especialidades: novo.sub, uf: novo.uf, cidade: novo.cidade, bairro: novo.bairro, lat: novo.lat, lng: novo.lng,
      integrantes: novo.integrantes || null, bio: novo.bio, foto_url: foto || null, capa_url: capa || null });
    if (error) { falha(error, /handle|duplicate/i.test(error.message) ? `@${novo.handle} já está em uso.` : error.message); return false; }
    const fotos = [];
    for (let i = 0; i < arquivos.fotos.length; i++) { const u = await up(arquivos.fotos[i], "foto" + i); if (u) fotos.push(u); }
    const midias = fotos.map((url, i) => ({ artista_id: id, tipo: "foto", formato: "4:5", origem: "upload", url, ordem: i }))
      .concat(novo.reels.map((r, i) => ({ artista_id: id, tipo: "reel", formato: "9:16", origem: ORIGEM[fonteVideo(r.url)?.nome] || "upload", url: r.url, ordem: 100 + i })));
    const res = await Promise.all([
      sb.from("servicos").insert(novo.servicos.map(s => ({ artista_id: id, nome: s.n, preco: s.p, unidade: s.u }))),
      midias.length ? sb.from("midias").insert(midias) : { error: null },
      sb.from("artista_pix").insert({ artista_id: id, tipo_chave: novo.pix.tipo, chave: novo.pix.chave, titular: novo.pix.titular, sinal_pct: novo.pix.sinal }),
    ]);
    const err = res.find(r => r.error); if (err) falha(err.error, err.error.message);
    await API.loadArtists();
    return true;
  },

  async subir(dataUrl, nome) {
    // converte sem fetch(), porque a política de segurança (CSP) bloqueia fetch de "data:"
    const [cab, b64] = dataUrl.split(","); const bin = atob(b64); const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    const blob = new Blob([arr], { type: (cab.match(/data:([^;]+)/) || [])[1] || "image/jpeg" });
    const path = `${USER.id}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${nome}.jpg`;
    const { error } = await sb.storage.from("midias").upload(path, blob, { contentType: "image/jpeg", upsert: false });
    if (error) { falha(error, "Não foi possível enviar a imagem."); return ""; }
    return sb.storage.from("midias").getPublicUrl(path).data.publicUrl;
  },
  _local(a, fn) {
    const mine = store.get("apollus_artistas"); const x = mine.find(m => m.id === a.id); if (!x) return false;
    fn(x);
    try { localStorage.setItem("apollus_artistas", JSON.stringify(mine)); }
    catch (e) { toast("O navegador está sem espaço para mais imagens nesta demonstração."); return false; }
    loadArtists(); return true;
  },
  async updateImagem(a, tipo, dataUrl) {
    const campo = tipo === "capa" ? "capa" : "foto";
    if (!SUPA) return API._local(a, x => { x[campo] = dataUrl; });
    const url = await API.subir(dataUrl, campo); if (!url) return false;
    const { error } = await sb.from("artistas").update(tipo === "capa" ? { capa_url: url } : { foto_url: url }).eq("id", a.id);
    if (error) { falha(error, error.message); return false; }
    await API.loadArtists(); return true;
  },
  async addFoto(a, dataUrl) {
    if (!SUPA) return API._local(a, x => { x.galeria = (x.galeria || []).concat(dataUrl); });
    const url = await API.subir(dataUrl, "foto"); if (!url) return false;
    const { error } = await sb.from("midias").insert({ artista_id: a.id, tipo: "foto", formato: "4:5", origem: "upload", url, ordem: (a.galeria || []).length });
    if (error) { falha(error, error.message); return false; }
    await API.loadArtists(); return true;
  },
  async removeFoto(a, i) {
    const url = (a.galeria || [])[i];
    if (!SUPA) return API._local(a, x => { x.galeria = (x.galeria || []).filter((g, k) => k !== i); });
    const { error } = await sb.from("midias").delete().eq("artista_id", a.id).eq("url", url);
    if (error) { falha(error, error.message); return false; }
    await API.loadArtists(); return true;
  },
  async updateArtist(a, m) {
    if (!SUPA) return API._local(a, x => Object.assign(x, m));
    const { error } = await sb.from("artistas").update({ nome: m.nome, nome_artistico: m.artistico, categoria: m.cat, especialidades: m.sub,
      bairro: m.bairro || null, integrantes: m.integrantes || null, bio: m.bio, informacoes: m.info || null }).eq("id", a.id);
    if (error) { falha(error, error.message); return false; }
    const r1 = await sb.from("servicos").update({ ativo: false }).eq("artista_id", a.id);
    const r2 = await sb.from("servicos").insert(m.servicos.map(s => ({ artista_id: a.id, nome: s.n, preco: s.p, unidade: s.u })));
    if (r1.error || r2.error) falha(r1.error || r2.error, "Os serviços não foram salvos.");
    await API.loadArtists(); return true;
  },

  watch(id, cb) {
    if (!SUPA) return;
    if (CANAL) sb.removeChannel(CANAL);
    CANAL = sb.channel("neg-" + id)
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "mensagens", filter: `negociacao_id=eq.${id}` }, cb)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "negociacoes", filter: `id=eq.${id}` }, cb)
      .subscribe();
  },
  unwatch() { if (SUPA && CANAL) { sb.removeChannel(CANAL); CANAL = null; } },
};

/* ---------------- LOGIN ---------------- */
function needLogin(msg) {
  if (!SUPA || USER) return true;
  irParaEntrar(msg || "Entre ou crie sua conta para continuar.");
  return false;
}
function irParaEntrar(msg, modo) {
  try { sessionStorage.setItem("apollus_voltar", location.hash.startsWith("#/entrar") ? "#/" : (location.hash || "#/"));
        sessionStorage.setItem("apollus_msg", msg || ""); } catch (e) {}
  location.hash = "#/entrar" + (modo === "criar" ? "?criar" : "");
}
function openAuth(msg, modo) { irParaEntrar(msg, modo); }   // compatibilidade

/* tela de login */
function viewEntrar(modo) {
  let msg = ""; try { msg = sessionStorage.getItem("apollus_msg") || ""; } catch (e) {}
  const criar = modo === "criar";
  $("#app").innerHTML = `
  <section class="login">
    <div class="login-form">
      <img class="login-marca l-claro" src="marca-claro.png" alt="Apollus">
      <img class="login-marca l-escuro" src="marca-escuro.png" alt="Apollus">
      <h1 class="sr-only">${criar ? "Criar conta" : "Entrar"}</h1>
      ${msg ? `<p class="login-aviso">${esc(msg)}</p>` : ""}
      ${!SUPA ? `<p class="login-aviso">Você está no <b>modo demonstração</b>: dá para usar tudo sem entrar. Para criar contas de verdade, ligue o site ao Supabase (veja o README).</p>` : ""}
      <form id="flogin" novalidate>
        ${criar ? `
        <fieldset class="tipo-conta"><legend>Você é:</legend>
          <label class="tc"><input type="radio" name="tipo" value="artista" checked><span><b>🎭 Artista</b><small>Quero divulgar meu trabalho e ser contratado(a)</small></span></label>
          <label class="tc"><input type="radio" name="tipo" value="contratante"><span><b>🤝 Contratante ou investidor</b><small>Quero contratar ou apoiar artistas</small></span></label>
        </fieldset>
        <div class="lf"><input id="lnome" name="nome" autocomplete="name" required><label for="lnome">Seu nome completo ou da empresa</label></div>
        <div id="camposArtista">
          <div class="lf"><input id="lart" name="artistico" autocomplete="off"><label for="lart">Nome artístico</label></div>
          <div class="lf"><div class="at at-login"><span>@</span><input id="lhandle" name="handle" maxlength="24" autocomplete="off" placeholder="seunome"></div>
            <label for="lhandle">Seu @ (único e permanente: não poderá ser trocado depois)</label><small id="lhmsg" class="lf-link" style="text-decoration:none"></small></div>
          <div class="lf"><select id="lcat" name="cat">${Object.keys(CATS).map(c=>`<option>${c}</option>`).join("")}</select><label for="lcat">Categoria</label></div>
        </div>
        <div id="camposContr" hidden>
          <div class="lf"><select id="lctipo" name="ctipo">${["Pessoa física","Empresa","Produtora de eventos","Casa de shows / bar","Escola / ONG","Prefeitura / órgão público"].map(t=>`<option>${t}</option>`).join("")}</select><label for="lctipo">Tipo de contratante</label></div>
        </div>` : ""}
        <div class="lf"><input id="lemail" type="email" name="email" autocomplete="email" required><label for="lemail">E-mail</label></div>
        <div class="lf"><input id="lsenha" type="password" name="senha" minlength="6" autocomplete="${criar ? "new-password" : "current-password"}" required>
          <label for="lsenha">Senha${criar ? " (mínimo de 6 caracteres)" : ""}</label>
          ${criar ? "" : `<a href="#" id="esqueci" class="lf-link">Esqueci minha senha</a>`}</div>
        <div id="lmsg" class="login-msg" role="alert"></div>
        <button class="btn login-btn">${criar ? "Criar conta" : "Entrar"}</button>
      </form>
      <button class="btn login-btn sec" id="ltroca">${criar ? "Já tenho conta: entrar" : "Cadastre-se"}</button>
      <a href="#/" class="login-volta">← Voltar à vitrine</a>
    </div>
    <div class="login-arte">
      <img class="l-claro" src="logo-claro.png" alt="">
      <img class="l-escuro" src="logo-escuro.png" alt="">
    </div>
  </section>`;
  const out = (t, ok) => { $("#lmsg").textContent = t; $("#lmsg").className = "login-msg " + (ok ? "ok" : "erro"); };
  let hOk = false, hTocado = false;
  const checarHandle = async () => {
    const el = $("#lhandle"); if (!el) return true; const v = slug(el.value); if (el.value !== v) el.value = v;
    const m = $("#lhmsg");
    if (v.length < 3) { m.textContent = "Mínimo de 3 caracteres: letras, números, ponto ou _."; m.style.color = "var(--wine)"; return hOk = false; }
    let livre = !handleTaken(v);
    if (livre && SUPA) { const r = await sb.rpc("handle_disponivel", { p_handle: v }); if (r.data === false) livre = false; }
    m.textContent = livre ? `✓ @${v} está disponível` : `@${v} já está em uso. Que tal @${freeHandle(v)}?`; m.style.color = livre ? "var(--moss)" : "var(--wine)";
    return hOk = livre;
  };
  if (criar) {
    const sync = () => { const art = document.querySelector('input[name=tipo]:checked').value === "artista";
      $("#camposArtista").hidden = !art; $("#camposContr").hidden = art; };
    document.querySelectorAll("input[name=tipo]").forEach(r => r.onchange = sync);
    $("#lart").oninput = () => { if (!hTocado) { $("#lhandle").value = freeHandle($("#lart").value); checarHandle(); } };
    $("#lhandle").oninput = () => { hTocado = true; checarHandle(); };
  }
  $("#ltroca").onclick = () => { location.hash = criar ? "#/entrar" : "#/entrar?criar"; };
  if ($("#esqueci")) $("#esqueci").onclick = async e => {
    e.preventDefault();
    const email = $("#lemail").value.trim();
    if (!email) { out("Digite seu e-mail acima e clique de novo em \"Esqueci minha senha\"."); $("#lemail").focus(); return; }
    if (!SUPA) { out("No modo demonstração não há senhas."); return; }
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    out(error ? error.message : "Pronto! Se este e-mail tiver conta, você vai receber um link para criar uma nova senha.", !error);
  };
  $("#flogin").onsubmit = async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!f.email || !/^\S+@\S+\.\S+$/.test(f.email)) { out("Digite um e-mail válido."); return; }
    if (!f.senha || f.senha.length < 6) { out("A senha precisa ter pelo menos 6 caracteres."); return; }
    if (criar && !f.nome) { out("Digite seu nome."); return; }
    if (criar && f.tipo === "artista") {
      if (!f.artistico) { out("Digite seu nome artístico."); return; }
      if (!(await checarHandle())) { out("Escolha um @ disponível."); $("#lhandle").focus(); return; }
    }
    if (!SUPA) { toast("Modo demonstração: você já pode usar tudo."); location.hash = "#/"; return; }
    const b = e.target.querySelector(".login-btn"); b.disabled = true; b.textContent = "Aguarde...";
    const r = criar
      ? await sb.auth.signUp({ email: f.email, password: f.senha, options: { data: f.tipo === "artista"
          ? { nome: f.nome, tipo: "artista", artistico: f.artistico, handle: slug(f.handle), categoria: f.cat }
          : { nome: f.nome, tipo: "contratante", contratante_tipo: f.ctipo }, emailRedirectTo: location.origin + location.pathname } })
      : await sb.auth.signInWithPassword({ email: f.email, password: f.senha });
    b.disabled = false; b.textContent = criar ? "Criar conta" : "Entrar";
    if (r.error) { out(/Invalid login/i.test(r.error.message) ? "E-mail ou senha incorretos." : /already registered/i.test(r.error.message) ? "Este e-mail já tem conta. Clique em \"Já tenho conta: entrar\"." : r.error.message); return; }
    if (criar && !r.data.session) { out("Conta criada! Confirme pelo link que enviamos para o seu e-mail e depois entre.", true); return; }
    let volta = "#/"; try { volta = sessionStorage.getItem("apollus_voltar") || "#/"; sessionStorage.removeItem("apollus_msg"); } catch (e2) {}
    if (criar && f.tipo === "artista") { toast("Conta criada! Agora complete a sua vitrine."); location.hash = "#/cadastro"; return; }
    if (criar) {
      await sb.from("contratantes").upsert({ user_id: r.data.session.user.id, nome: f.nome, tipo: f.ctipo });
      CONTR = { nome: f.nome, tipo: f.ctipo }; toast("Conta criada. Bem-vindo(a) ao Apollus!");
      location.hash = volta === "#/" ? "#/contratante" : volta; return;
    }
    toast("Bem-vindo(a) de volta!");
    if (volta === "#/" || volta === "") { const m = meuArtista(); if (m) volta = "#/@" + m.handle; }
    location.hash = volta;
  };
}

/* nova senha (link de recuperação) */
function viewNovaSenha() {
  $("#app").innerHTML = `
  <section class="login"><div class="login-form">
    <img class="login-marca l-claro" src="marca-claro.png" alt="Apollus"><img class="login-marca l-escuro" src="marca-escuro.png" alt="Apollus">
    <h1 style="font-size:26px;margin:0 0 16px">Crie uma nova senha</h1>
    <form id="fnova"><div class="lf"><input id="lnova" type="password" minlength="6" required autocomplete="new-password"><label for="lnova">Nova senha</label></div>
    <div id="lmsg" class="login-msg" role="alert"></div><button class="btn login-btn">Salvar nova senha</button></form>
  </div><div class="login-arte"><img class="l-claro" src="logo-claro.png" alt=""><img class="l-escuro" src="logo-escuro.png" alt=""></div></section>`;
  $("#fnova").onsubmit = async e => {
    e.preventDefault(); const p = $("#lnova").value;
    if (p.length < 6) { $("#lmsg").textContent = "Mínimo de 6 caracteres."; $("#lmsg").className = "login-msg erro"; return; }
    const { error } = await sb.auth.updateUser({ password: p });
    if (error) { $("#lmsg").textContent = error.message; $("#lmsg").className = "login-msg erro"; return; }
    toast("Senha alterada!"); location.hash = "#/";
  };
}
function renderAuth() {
  const el = $("#authBox"); if (!el) return;
  if (!SUPA) { el.innerHTML = `<span class="modo-demo" title="Os dados ficam só neste navegador">Modo demonstração</span>`; return; }
  el.innerHTML = USER
    ? `<a class="user-chip" href="${meuArtista() ? "#/@" + meuArtista().handle : (USER.user_metadata?.tipo === "artista" ? "#/cadastro" : "#/contratante")}" title="Meu perfil (${esc(USER.email)})">👤 ${esc((CONTR.nome || USER.user_metadata?.nome || USER.email).split(" ")[0])}</a><button class="btn ghost sm" id="sair">Sair</button>`
    : `<a class="btn sm" id="entrar" href="#/entrar">Entrar</a>`;
  if (USER) $("#sair").onclick = async () => { await sb.auth.signOut(); toast("Você saiu da sua conta."); };
  else $("#entrar").onclick = () => { try { sessionStorage.setItem("apollus_msg", ""); sessionStorage.setItem("apollus_voltar", location.hash.startsWith("#/entrar") ? "#/" : (location.hash || "#/")); } catch (e) {} };
}

/* ---------------- VITRINE ---------------- */
const state={q:"",cat:"",sub:"",uf:"",city:"",max:"",near:null};
const ufsData=()=>[...new Set(ARTISTS.map(a=>a.uf))].sort();
const citiesData=uf=>[...new Set(ARTISTS.filter(a=>!uf||a.uf===uf).map(a=>a.cidade))].sort((x,y)=>x.localeCompare(y,"pt-BR"));
function subsOf(cat){const s=new Set(CATS[cat]||[]);ARTISTS.filter(a=>a.cat===cat).forEach(a=>a.sub.forEach(x=>s.add(x)));return [...s];}
const norm=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();

function viewVitrine(){
  const app=$("#app");
  app.innerHTML=`
  <section class="hero">
    <h1>Encontre o artista certo para o seu evento</h1>
    <p>Músicos, dançarinos, bailarinos, mágicos, artistas cênicos, cosplayers, sósias, fotógrafos, pintores e artesãos de todo o Brasil.</p>
    <div class="search">
      <input id="q" aria-label="Buscar" placeholder="Busque: dança do ventre, cosplay de anime, cerâmica, @usuário..." value="${esc(state.q)}">
      <select id="uf" aria-label="Estado"><option value="">Todos os estados</option>${ufsData().map(u=>`<option value="${u}" ${state.uf===u?"selected":""}>${UFS[u][0]}</option>`).join("")}</select>
      <select id="city" aria-label="Cidade"></select>
      <select id="max" aria-label="Valor máximo">
        <option value="">Qualquer valor</option>
        ${[500,1000,2000,5000].map(v=>`<option value="${v}" ${state.max==v?"selected":""}>até ${brl(v)}</option>`).join("")}
      </select>
      <button class="btn gold" id="near">📍 Perto de mim</button>
    </div>
    <div class="chips" id="cats"></div>
    <div class="chips sub" id="subs"></div>
  </section>
  <div class="count" id="count"></div>
  <div class="split">
    <div class="grid" id="grid"></div>
    <div id="map"></div>
  </div>`;
  fillCities();
  $("#q").oninput=e=>{state.q=e.target.value;refresh()};
  $("#uf").onchange=e=>{state.uf=e.target.value;state.city="";fillCities();refresh(true)};
  $("#city").onchange=e=>{state.city=e.target.value;refresh(true)};
  $("#max").onchange=e=>{state.max=e.target.value;refresh()};
  $("#near").onclick=findNear;

  map=L.map("map",{scrollWheelZoom:false}).setView([-21.1,-47.75],6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap"}).addTo(map);
  layer=L.layerGroup().addTo(map);
  drawCats(); refresh(true);
}
function fillCities(){
  $("#city").innerHTML=`<option value="">Todas as cidades</option>`+citiesData(state.uf).map(c=>`<option ${state.city===c?"selected":""}>${esc(c)}</option>`).join("");
}

function drawCats(){
  $("#cats").innerHTML=[`<button class="chip ${!state.cat?"on":""}" data-c="">Todos</button>`]
    .concat(Object.keys(CATS).map(c=>`<button class="chip ${state.cat===c?"on":""}" data-c="${c}">${c}</button>`)).join("");
  $("#cats").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{state.cat=b.dataset.c;state.sub="";drawCats();refresh()});
  const subs=state.cat?subsOf(state.cat):[];
  $("#subs").innerHTML=subs.map(s=>`<button class="chip ${state.sub===s?"on":""}" data-s="${esc(s)}">${esc(s)}</button>`).join("");
  $("#subs").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{state.sub=state.sub===b.dataset.s?"":b.dataset.s;drawCats();refresh()});
}

function filtered(){
  const q=norm(state.q.trim().replace(/^@/,""));
  let list=ARTISTS.filter(a=>{
    const txt=norm([a.artistico,a.handle,a.nome,a.cat,a.sub.join(" "),a.bio,a.cidade,a.uf,UFS[a.uf]?.[0],a.bairro].join(" "));
    return (!q||q.split(/\s+/).every(w=>txt.includes(w)))
      && (!state.cat||a.cat===state.cat)
      && (!state.sub||a.sub.includes(state.sub))
      && (!state.uf||a.uf===state.uf)
      && (!state.city||a.cidade===state.city)
      && (!state.max||fromPrice(a)<=Number(state.max));
  });
  list.forEach(a=>a._d=state.near?km(state.near,[a.lat,a.lng]):null);
  if(state.near) list.sort((x,y)=>x._d-y._d);
  return list;
}

function refresh(fly){
  const list=filtered();
  $("#count").textContent=`${list.length} artista${list.length===1?"":"s"} encontrado${list.length===1?"":"s"}`+(state.near?" · ordenados pela distância":"");
  $("#grid").innerHTML=list.length?list.map(card).join(""):`<div class="empty">Nenhum artista com esses filtros. Tente ampliar a busca.</div>`;
  layer.clearLayers();
  const pts=[];
  list.forEach(a=>{
    pts.push([a.lat,a.lng]);
    L.marker([a.lat,a.lng]).addTo(layer)
     .bindPopup(`<b>${esc(a.artistico)}</b><br>@${esc(a.handle)}<br>${esc(a.sub.join(", "))}<br>a partir de ${brl(fromPrice(a))}<br><a href="#/@${a.handle}">Ver perfil →</a>`);
  });
  if(state.near){ L.circleMarker(state.near,{radius:9,color:"#c4602c",fillOpacity:.9}).addTo(layer).bindPopup("Você está aqui"); pts.push(state.near); }
  if(pts.length && (fly||state.near||state.city||state.uf)) map.fitBounds(pts,{padding:[30,30],maxZoom:13});
}

function card(a){
  return `<a class="card" href="#/@${a.handle}">
    <button class="fav ${isFav(a.id)?"on":""}" data-fav="${a.id}" aria-pressed="${isFav(a.id)}" aria-label="Salvar artista" onclick="toggleFav('${a.id}',event)">♥</button>
    ${projetoDe(a)?`<span class="proj-tag">✦ Projeto ${projetoDe(a).pct}%</span>`:""}
    <div class="cv brush" style="background-image:url('${cssUrl(cover(a))}')"></div>
    <div class="av splash s${(a.handle.length%3)+1}" style="background-image:url('${cssUrl(avatar(a))}')"></div>
    <div class="bd">
      <h3>${esc(a.artistico)}</h3>
      <div class="handle">@${esc(a.handle)}</div>
      <div class="tag">${esc(a.cat)} › ${esc(a.sub.join(", "))}</div>
      <div class="tag">📍 ${esc(a.cidade)}/${esc(a.uf)}${a._d!=null?` · ${a._d.toFixed(1).replace(".",",")} km`:""}</div>
      <div class="pr"><small>a partir de</small> ${brl(fromPrice(a))}</div>
    </div></a>`;
}

function findNear(){
  const fallback=()=>{state.near=[-21.1775,-47.8103];refresh();};
  if(!navigator.geolocation) return fallback();
  navigator.geolocation.getCurrentPosition(p=>{state.near=[p.coords.latitude,p.coords.longitude];refresh();},fallback,{timeout:6000});
}

/* ---------------- PERFIL ---------------- */
/* ---------------- FOTOS: ESCOLHER E AJUSTAR (como no Facebook) ---------------- */
const FORMATOS = { capa: [1640, 624, "Ajustar capa"], perfil: [720, 720, "Ajustar foto de perfil"], foto: [1080, 1350, "Ajustar foto"] };
/* abre o seletor de arquivo e devolve o arquivo escolhido */
function escolherArquivo(multiplo) {
  return new Promise(res => {
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.multiple = !!multiplo;
    i.onchange = () => res([...i.files]); i.click();
  });
}
/* janela para arrastar e dar zoom; devolve a imagem recortada (dataURL) ou null */
function ajustarImagem(file, tipo) {
  const [W, H, titulo] = FORMATOS[tipo];
  return new Promise(res => {
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        $("#modalBox").innerHTML = `
          <h2>${titulo}</h2>
          <p class="muted">Arraste a imagem para posicionar e use o controle para aproximar.</p>
          <div class="crop ${tipo === "perfil" ? "crop-redondo" : ""}" id="crop" style="aspect-ratio:${W}/${H}">
            <img id="cropImg" src="${im.src}" alt="" draggable="false">
          </div>
          <div class="crop-zoom"><span aria-hidden="true">−</span><input type="range" id="cropZoom" min="1" max="3" step="0.01" value="1" aria-label="Zoom"><span aria-hidden="true">+</span></div>
          <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px">
            <button class="btn ghost" id="cropCancel">Cancelar</button>
            <button class="btn gold" id="cropOk">Salvar</button>
          </div>`;
        $("#modalBox").classList.add("box-crop");
        $("#modal").classList.add("open");
        const box = $("#crop"), img = $("#cropImg");
        let z = 1, x = 0, y = 0, arrastando = null;
        const medidas = () => { const bw = box.clientWidth, bh = box.clientHeight; const base = Math.max(bw / im.width, bh / im.height); return { bw, bh, s: base * z }; };
        const limitar = () => { const { bw, bh, s } = medidas(); const iw = im.width * s, ih = im.height * s;
          x = Math.min(0, Math.max(bw - iw, x)); y = Math.min(0, Math.max(bh - ih, y));
          img.style.width = iw + "px"; img.style.height = ih + "px"; img.style.transform = `translate(${x}px,${y}px)`; };
        const centrar = () => { const { bw, bh, s } = medidas(); x = (bw - im.width * s) / 2; y = (bh - im.height * s) / 2; limitar(); };
        requestAnimationFrame(centrar);
        box.onpointerdown = e => { arrastando = { px: e.clientX, py: e.clientY, x, y }; box.setPointerCapture(e.pointerId); };
        box.onpointermove = e => { if (!arrastando) return; x = arrastando.x + e.clientX - arrastando.px; y = arrastando.y + e.clientY - arrastando.py; limitar(); };
        box.onpointerup = box.onpointercancel = () => { arrastando = null; };
        $("#cropZoom").oninput = e => { const { bw, bh, s } = medidas(); const cx = (bw / 2 - x) / s, cy = (bh / 2 - y) / s;
          z = Number(e.target.value); const n = medidas().s; x = bw / 2 - cx * n; y = bh / 2 - cy * n; limitar(); };
        const fechar = v => { $("#modalBox").classList.remove("box-crop"); closeModal(); res(v); };
        $("#cropCancel").onclick = () => fechar(null);
        $("#cropOk").onclick = () => {
          const { bw, s } = medidas(); const k = W / bw;
          const c = document.createElement("canvas"); c.width = W; c.height = H;
          const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
          g.drawImage(im, x * k, y * k, im.width * s * k, im.height * s * k);
          fechar(c.toDataURL("image/jpeg", tipo === "capa" ? 0.78 : 0.82));
        };
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(file);
  });
}

/* ---------------- MEU PERFIL (edição pelo próprio artista) ---------------- */
function souDono(a) {
  if (!a) return false;
  if (SUPA) return !!(USER && a.user_id === USER.id);
  return store.get("apollus_artistas").some(x => x.id === a.id);
}
const meuArtista = () => ARTISTS.find(souDono);

async function trocarImagem(id, tipo) {
  const a = ARTISTS.find(x => x.id === id); if (!souDono(a)) return;
  const [f] = await escolherArquivo(false); if (!f) return;
  const url = await ajustarImagem(f, tipo); if (!url) return;
  toast("Salvando...");
  const ok = await API.updateImagem(a, tipo, url);
  if (ok) { toast(tipo === "capa" ? "Capa atualizada!" : "Foto de perfil atualizada!"); viewPerfil(a.id); }
}
async function adicionarFotos(id) {
  const a = ARTISTS.find(x => x.id === id); if (!souDono(a)) return;
  const files = await escolherArquivo(true); if (!files.length) return;
  for (const f of files.slice(0, 12)) {
    const url = await ajustarImagem(f, "foto"); if (!url) continue;
    await API.addFoto(a, url);
  }
  toast("Portfólio atualizado!"); viewPerfil(a.id);
}
async function removerFoto(id, i, ev) {
  if (ev) { ev.stopPropagation(); }
  const a = ARTISTS.find(x => x.id === id); if (!souDono(a)) return;
  if (!confirm("Remover esta foto do portfólio?")) return;
  await API.removeFoto(a, i); viewPerfil(a.id);
}
function editarPerfil(id) {
  const a = ARTISTS.find(x => x.id === id); if (!souDono(a)) return;
  $("#modalBox").innerHTML = `
    <h2>Editar perfil</h2>
    <p class="muted">@${esc(a.handle)} · o @ não muda, para ninguém perder o seu link.</p>
    <form id="fed">
      <div class="row">
        <div class="field"><label for="e1">Nome completo ou da empresa</label><input id="e1" name="nome" required value="${esc(a.nome)}"></div>
        <div class="field"><label for="e2">Nome artístico</label><input id="e2" name="artistico" required value="${esc(a.artistico)}"></div>
      </div>
      <div class="field"><label for="e3">Categoria</label><select id="e3" name="cat">${Object.keys(CATS).map(c => `<option ${c === a.cat ? "selected" : ""}>${c}</option>`).join("")}</select></div>
      <div class="field"><label for="e4">O que você faz (separado por vírgula)</label><input id="e4" name="tags" required value="${esc(a.sub.join(", "))}"></div>
      <div class="row">
        <div class="field"><label for="e5">Bairro</label><input id="e5" name="bairro" value="${esc(a.bairro)}"></div>
        <div class="field"><label for="e6">Integrantes (se houver)</label><input id="e6" name="integrantes" value="${esc(a.integrantes)}"></div>
      </div>
      <div class="field"><label for="e7">Sobre o seu trabalho</label><textarea id="e7" name="bio" rows="3" maxlength="2000">${esc(a.bio)}</textarea></div>
      <div class="field"><label for="e8">Informações (estrutura, figurino, o que você leva)</label><input id="e8" name="info" value="${esc(a.info)}"></div>
      <h2 style="font-size:18px;margin:14px 0 8px">Serviços e obras</h2>
      <div id="svcs">${a.servicos.map(s => linhaServico(s)).join("")}</div>
      <button type="button" class="btn ghost sm" id="addSvc">+ Adicionar serviço ou obra</button>
      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:18px">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancelar</button>
        <button class="btn gold">Salvar alterações</button>
      </div>
    </form>`;
  $("#modal").classList.add("open");
  $("#addSvc").onclick = () => $("#svcs").insertAdjacentHTML("beforeend", linhaServico({ n: "", p: "", u: "serviço" }));
  $("#fed").onsubmit = async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const servicos = [...document.querySelectorAll(".svc-ed")].map(r => ({
      n: r.querySelector("[data-n]").value.trim(), p: Number(r.querySelector("[data-p]").value), u: r.querySelector("[data-u]").value
    })).filter(s => s.n && s.p > 0);
    if (!servicos.length) { toast("Mantenha pelo menos um serviço ou obra com valor."); return; }
    const mud = { nome: f.nome.trim(), artistico: f.artistico.trim(), cat: f.cat, bairro: f.bairro.trim(), integrantes: f.integrantes.trim(),
      bio: f.bio.trim(), info: f.info.trim(), sub: f.tags.split(",").map(x => x.trim()).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)), servicos };
    const b = e.target.querySelector(".btn.gold"); b.disabled = true; b.textContent = "Salvando...";
    const ok = await API.updateArtist(a, mud);
    if (ok) { closeModal(); toast("Perfil atualizado!"); viewPerfil(a.id); } else { b.disabled = false; b.textContent = "Salvar alterações"; }
  };
}
function linhaServico(s) {
  return `<div class="svc-ed">
    <input data-n placeholder="Ex.: Show 2h" value="${esc(s.n)}" aria-label="Serviço ou obra">
    <input data-p type="number" min="1" placeholder="Valor" value="${esc(s.p)}" aria-label="Valor em reais">
    <select data-u aria-label="Tipo">${["serviço", "obra", "por m²"].map(u => `<option ${u === s.u ? "selected" : ""}>${u}</option>`).join("")}</select>
    <button type="button" class="svc-x" onclick="this.parentElement.remove()" aria-label="Remover">×</button></div>`;
}

function viewPerfil(id){
  const a=ARTISTS.find(x=>x.id===id);
  const app=$("#app");
  if(!a){app.innerHTML=`<div class="empty">Artista não encontrado. <a href="#/">Voltar à vitrine</a></div>`;return;}
  const dono=souDono(a);
  const gal=(a.galeria&&a.galeria.length?a.galeria:(dono?[]:Array.from({length:9},(_,i)=>img(a.id+"-g"+i,1080,1350))));
  const reels=(a.reels&&a.reels.length?a.reels:Array.from({length:5},(_,i)=>({url:"",thumb:img(a.id+"-r"+i,540,960)})));
  app.innerHTML=`
   <a href="#/" style="color:var(--muted);font-weight:600">← Voltar à vitrine</a>
   <div class="banner-wrap"><div class="banner brush" style="margin-top:12px;background-image:url('${cssUrl(cover(a))}')"></div>
     ${dono?`<button class="edit-capa" onclick="trocarImagem('${a.id}','capa')">📷 Alterar capa</button>`:""}</div>
   <div class="pf-head">
     <div class="pf-left">
       <h1>${esc(a.nome)}</h1>
       <p><b>Tipo de arte:</b> ${esc(a.cat)} › ${esc(a.sub.join(", "))}</p>
       ${a.integrantes?`<p><b>Integrantes:</b> ${esc(a.integrantes)}</p>`:""}
     </div>
     <div class="pf-center">
       <div class="outline ${dono?"av-editavel":""}" style="width:200px;margin:auto" ${dono?`role="button" tabindex="0" aria-label="Alterar foto de perfil" onclick="trocarImagem('${a.id}','perfil')" onkeydown="if(event.key==='Enter')trocarImagem('${a.id}','perfil')"`:""}>
         <div class="pf-av splash s1" style="background-image:url('${cssUrl(avatar(a))}')"></div>${dono?`<span class="cam" aria-hidden="true">📷</span>`:""}</div>
       <div class="pf-at">@${esc(a.handle)}</div><div class="tag">${esc(a.artistico)}</div>
     </div>
     <div class="pf-right">
       <p><b>Região:</b> ${esc(a.bairro)}, ${esc(a.cidade)}/${esc(a.uf)}</p>
       ${a.info?`<p><b>Informações:</b> ${esc(a.info)}</p>`:""}
       <p><b>A partir de:</b> ${brl(fromPrice(a))}</p>
       <p><b>Pagamento:</b> Pix pelo Apollus${SUPA?" · sinal garante a data":` · sinal de ${pixOf(a).sinal}%`}</p>
     </div>
   </div>
   <div class="pf-actions">${dono?`
     <button class="btn gold" onclick="editarPerfil('${a.id}')">✎ Editar perfil</button>
     <button class="btn ghost" onclick="share('${a.id}')">Compartilhar meu perfil</button>
     <span class="tag" style="align-self:center">Este é o seu perfil: toque na capa ou na foto para trocar.</span>`:`
     <button class="btn gold" onclick="openProposta('${a.id}')">Quero contratar</button>
     <button class="btn ghost ${isFav(a.id)?"on":""}" data-fav="${a.id}" onclick="toggleFav('${a.id}')">${isFav(a.id)?"♥ Salvo":"♡ Salvar"}</button>
     <button class="btn ghost" onclick="apoiar('${a.id}','mensal',25,-1)">✦ Apoiar o artista</button>
     <button class="btn ghost" onclick="share('${a.id}')">Compartilhar</button>
`}
   </div>

   <div class="section"><h2>Sobre</h2><p style="margin:0;line-height:1.6">${esc(a.bio)}</p></div>

   <div class="section"><h2>Serviços e obras</h2>
     ${a.servicos.map((s,i)=>`<div class="svc"><div><div>${esc(s.n)}</div><small style="color:var(--muted)">${esc(s.u)}</small></div>
       <div style="display:flex;gap:12px;align-items:center"><span class="p">${brl(s.p)}${s.u==="por m²"?"/m²":""}</span>
       <button class="btn" onclick="openProposta('${a.id}',${i})">${s.u==="obra"?"Comprar":"Negociar"}</button></div></div>`).join("")}
   </div>

   ${blocoProjeto(a)}

   <div class="section"><h2>Portfólio</h2>
     <div class="tabs" role="tablist">
       <button class="tab on" data-tab="fotos" role="tab">▦ Fotos <small>${gal.length}</small></button>
       <button class="tab" data-tab="reels" role="tab">▶ Vídeos <small>${reels.length}</small></button>
     </div>
     <div class="pane" id="p-fotos"><div class="gal">${dono?`<button class="gal-add" onclick="adicionarFotos('${a.id}')"><span>+</span>Adicionar fotos</button>`:""}${gal.map((g,i)=>dono
       ?`<div class="gal-item"><img src="${esc(safeUrl(g))}" loading="lazy" alt="Trabalho de ${esc(a.artistico)}" onclick="zoom(this.src)"><button class="gal-x" onclick="removerFoto('${a.id}',${i},event)" aria-label="Remover foto">×</button></div>`
       :`<img src="${esc(safeUrl(g))}" loading="lazy" alt="Trabalho de ${esc(a.artistico)}" onclick="zoom(this.src)">`).join("")}</div></div>
     <div class="pane" id="p-reels" hidden><div class="reels">${reels.map((r,i)=>`
       <button class="reel" onclick="abrirReel('${a.id}',${i})" aria-label="Assistir vídeo ${i+1}">
         ${safeUrl(r.thumb)?`<img src="${esc(safeUrl(r.thumb))}" loading="lazy" alt="">`:`<span class="reel-src">▶</span>`}
         <span class="play">▶</span>
         <span class="reel-tag">Vídeo</span>
       </button>`).join("")}</div></div>
   </div>

   <div class="section"><h2>Onde atua</h2><div id="miniMap"></div>
     <small style="color:var(--muted)">Localização aproximada (bairro), para proteger o artista.</small></div>`;
  document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("on",x===t));
    $("#p-fotos").hidden=t.dataset.tab!=="fotos"; $("#p-reels").hidden=t.dataset.tab!=="reels";});
  map=L.map("miniMap",{scrollWheelZoom:false}).setView([a.lat,a.lng],12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap"}).addTo(map);
  L.circle([a.lat,a.lng],{radius:900,color:"#c4602c"}).addTo(map);
  window.scrollTo(0,0);
}

function share(id){
  const art=ARTISTS.find(x=>x.id===id);const url=location.href.split("#")[0]+"#/@"+(art?art.handle:id);
  if(navigator.share) navigator.share({title:"Apollus",url}).catch(()=>{});
  else { try{navigator.clipboard.writeText(url);}catch(e){} alert("Link copiado: "+url); }
}
/* reels e vídeos: Instagram, Facebook, YouTube Shorts, TikTok ou arquivo .mp4 */
function fonteVideo(url){
  url=String(url||"").trim(); let m;
  if(!url) return {nome:"Reel",embed:""};
  if(!/^https:\/\//i.test(url)) return null;   // só https: bloqueia javascript:, data:, file:
  if((m=url.match(/^https:\/\/(?:www\.)?instagram\.com\/(?:[\w.]+\/)?(reel|reels|p|tv)\/([\w-]+)/))) return {nome:"Instagram",embed:`https://www.instagram.com/${m[1]==="reels"?"reel":m[1]}/${m[2]}/embed`};
  if((m=url.match(/(?:youtube\.com\/(?:shorts\/|watch\?v=|embed\/)|youtu\.be\/)([\w-]{6,})/))) return {nome:"YouTube",embed:`https://www.youtube.com/embed/${m[1]}`};
  if((m=url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/))) return {nome:"TikTok",embed:`https://www.tiktok.com/embed/v2/${m[1]}`};
  if(/^https:\/\/(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//i.test(url)) return {nome:"Facebook",embed:`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`};
  if(/\.(mp4|webm|mov)(\?|$)/i.test(url)) return {nome:"Vídeo",video:url};
  return null;
}
function abrirReel(id,i){
  const a=ARTISTS.find(x=>x.id===id);
  const r=(a.reels&&a.reels.length?a.reels:Array.from({length:5},(_,k)=>({url:"",thumb:img(a.id+"-r"+k,540,960)})))[i];
  const f=fonteVideo(r.url)||{nome:"Vídeo",embed:""};
  const player=f.embed?`<iframe src="${esc(f.embed)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy" title="Vídeo de ${esc(a.artistico)}"></iframe>`
    :f.video?`<video src="${esc(f.video)}" controls autoplay playsinline></video>`
    :`<img src="${esc(safeUrl(r.thumb))}" alt=""><div class="reel-demo">Demonstração: aqui toca o vídeo do artista.</div>`;
  $("#modalBox").innerHTML=`<div class="reel-player">${player}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap">
      <div><b>@${esc(a.handle)}</b><div class="tag">Vídeo</div></div>
      <div style="display:flex;gap:8px">${fonteVideo(r.url)&&r.url?`<a class="btn ghost" href="${esc(r.url)}" target="_blank" rel="noopener">Abrir original</a>`:""}
      <button class="btn gold" onclick="closeModal();openProposta('${a.id}')">Quero contratar</button></div></div>`;
  $("#modalBox").classList.add("box-reel");
  $("#modal").classList.add("open");
}
function zoom(src){$("#lbImg").src=src;$("#lightbox").classList.add("open");}
$("#lightbox").onclick=()=>$("#lightbox").classList.remove("open");

/* ---------------- NEGOCIAÇÕES, CHAT E PAGAMENTO ---------------- */
const STATUS={
  enviada:["Proposta enviada","#c3b8d6"],
  contraproposta:["Contraproposta do artista","#fde0c2"],
  aceita:["Aceita · aguardando sinal","#f3b48f"],
  confirmada:["Confirmada · sinal pago","#b9c7ad"],
  concluida:["Concluída · tudo pago","#9db58a"],
  recusada:["Recusada","#e2b3b8"]
};
const negs=()=>NEGS;
const getNeg=id=>NEGS.find(n=>String(n.id)===String(id));
function saveNeg(n){const i=NEGS.findIndex(x=>x.id===n.id);if(i>=0)NEGS[i]=n;else NEGS.push(n);store.set("apollus_negs",NEGS);updateNavCount();}
const pixOf=a=>(a&&a.pix)||{tipo:"E-mail",chave:(a?a.id:"artista")+"@apollus.demo",titular:a?a.nome:"Artista",sinal:50};
const pixDaNeg=(n,a)=>SUPA?(n.pix||{tipo:"—",chave:"—",titular:"—",sinal:n.sinalPct}):pixOf(a);
const sinalOf=(n,a)=>n.valores?n.valores.sinal:Math.round(n.valor*(n.sinalPct??pixOf(a).sinal)/100);
const artistaDe=n=>ARTISTS.find(x=>x.id===n.artista)||{id:n.artista,handle:"",artistico:"Artista",nome:"Artista",cidade:"",uf:"",servicos:[]};
let papel="contratante"; // no modo demonstração dá para alternar a visão; com login, vem da conta
function papelEm(n){ if(!SUPA) return papel; const a=artistaDe(n); return USER&&a.user_id===USER.id?"artista":"contratante"; }
const badge=st=>`<span class="badge" style="background:${STATUS[st][1]}">${STATUS[st][0]}</span>`;
const hora=ts=>new Date(ts).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"});
function sysMsg(n,t){n.msgs.push({de:"sistema",t,ts:Date.now()});}
function updateNavCount(){const el=$("#negCount");if(!el)return;const c=NEGS.filter(n=>!["concluida","recusada"].includes(n.status)).length;el.textContent=c?` (${c})`:"";}

function openProposta(id,idx=0){
  if(!needLogin("Entre ou crie sua conta para enviar a proposta.")) return;
  const a=ARTISTS.find(x=>x.id===id);
  const box=$("#modalBox");
  box.innerHTML=`
   <h2>Proposta para ${esc(a.artistico)}</h2>
   <p class="muted">Envie data, local e valor. Vocês negociam pelo chat do Apollus, e o contrato sai pronto quando fecharem.</p>
   <form id="fp">
     <div class="field"><label>Serviço ou obra</label>
       <select name="svc">${a.servicos.map((s,i)=>`<option value="${i}" ${i===idx?"selected":""}>${esc(s.n)} · ${brl(s.p)}</option>`).join("")}</select></div>
     <div class="row">
       <div class="field"><label>Seu nome</label><input name="nome" required value="${esc(CONTR.nome||"")}"></div>
       <div class="field"><label>WhatsApp ou e-mail</label><input name="contato" required></div>
     </div>
     <div class="row">
       <div class="field"><label>Data</label><input type="date" name="data" required></div>
       <div class="field"><label>Horário</label><input type="time" name="hora"></div>
     </div>
     <div class="field"><label>Local do evento</label><input name="local" placeholder="Ex.: Salão de festas, Rua..., Ribeirão Preto"></div>
     <div class="field"><label>Valor oferecido (R$)</label><input type="number" name="valor" min="0" value="${a.servicos[idx].p}" required></div>
     <div class="field"><label>Mensagem para o artista</label><textarea name="msg" rows="3" placeholder="Tipo de evento, público, repertório..."></textarea></div>
     <div style="display:flex;gap:10px;justify-content:flex-end">
       <button type="button" class="btn ghost" onclick="closeModal()">Cancelar</button>
       <button class="btn gold">Enviar proposta</button>
     </div>
   </form>`;
  $("#modal").classList.add("open");
  $("#fp").onsubmit=async e=>{
    e.preventDefault();
    const btn=e.target.querySelector(".btn.gold"); btn.disabled=true; btn.textContent="Enviando...";
    const f=Object.fromEntries(new FormData(e.target));
    const id=await API.createNeg(a,a.servicos[f.svc],f);
    if(!id){btn.disabled=false;btn.textContent="Enviar proposta";return;}
    closeModal(); papel="contratante"; location.hash="#/negociacao/"+id;
  };
}

/* lista de negociações */
async function viewNegociacoes(){
  if(SUPA&&!USER){$("#app").innerHTML=`<div class="empty">Entre na sua conta para ver suas negociações.<br><br><button class="btn gold" onclick="openAuth('Entre para ver suas negociações.')">Entrar</button></div>`;return;}
  if(SUPA) await API.loadNegs();
  const list=negs().slice().sort((x,y)=>y.criado-x.criado);
  $("#app").innerHTML=`
   <div class="section">
     <h2>Minhas negociações</h2>
     ${list.length?list.map(n=>{const a=artistaDe(n);
       const last=n.msgs[n.msgs.length-1];
       return `<a class="negrow" href="#/negociacao/${n.id}">
         <div class="av splash s3" style="width:52px;height:52px;margin:0;background-image:url('${a.id?cssUrl(avatar(a)):""}')"></div>
         <div style="flex:1;min-width:0">
           <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>${esc(a.artistico)}</b>${badge(n.status)}</div>
           <div class="tag">${esc(n.servico)} · ${n.data?new Date(n.data+"T12:00").toLocaleDateString("pt-BR"):"data a definir"} · ${brl(n.valor)}</div>
           <div class="tag" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last?esc(last.t):""}</div>
         </div></a>`;}).join("")
     :`<div class="empty">Nenhuma negociação ainda. <a href="#/" style="color:var(--wine);font-weight:700">Encontre um artista na vitrine</a> e envie uma proposta.</div>`}
   </div>`;
}

/* uma negociação: chat + detalhes + ações + pagamento */
async function viewNegociacao(id){
  if(SUPA){
    if(!USER){$("#app").innerHTML=`<div class="empty">Entre na sua conta para ver esta negociação.<br><br><button class="btn gold" onclick="openAuth('Entre para ver a negociação.')">Entrar</button></div>`;return;}
    $("#app").innerHTML=`<div class="empty">Carregando negociação...</div>`;
    await API.refreshNeg(id);
    API.watch(id,async()=>{ if(!location.hash.endsWith("/"+id)) return; const v=$("#chatIn")?.value||""; await API.refreshNeg(id); renderNegociacao(id); if($("#chatIn")) $("#chatIn").value=v; });
  }
  renderNegociacao(id);
}
function renderNegociacao(id){
  const n=getNeg(id);
  if(!n){$("#app").innerHTML=`<div class="empty">Negociação não encontrada. <a href="#/negociacoes">Voltar</a></div>`;return;}
  const a=artistaDe(n); papel=papelEm(n);
  const pix=pixDaNeg(n,a), sinal=sinalOf(n,a), saldo=n.valores?n.valores.saldo:n.valor-sinal;
  const fechado=["aceita","confirmada","concluida"].includes(n.status);
  $("#app").innerHTML=`
   <a href="#/negociacoes" style="color:var(--muted);font-weight:600">← Minhas negociações</a>
   <div class="section" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
     <a href="#/@${a.handle}" class="av splash s2" style="width:64px;height:64px;margin:0;background-image:url('${cssUrl(avatar(a))}')"></a>
     <div style="flex:1;min-width:200px">
       <h2 style="margin:0 0 6px">${esc(a.artistico)}</h2>
       <div class="tag">${esc(n.servico)} · contratante: ${esc(n.nome)}</div>
       <div style="margin-top:6px">${badge(n.status)}</div>
     </div>
     ${SUPA?`<div class="tag">Você é o <b>${papel}</b> nesta negociação</div>`:`<div>
       <div class="tag" style="margin-bottom:6px;text-align:center">Ver como (demo)</div>
       <div class="toggle">
         <button class="${papel==="contratante"?"on":""}" onclick="setPapel('contratante','${n.id}')">Contratante</button>
         <button class="${papel==="artista"?"on":""}" onclick="setPapel('artista','${n.id}')">Artista</button>
       </div>
     </div>`}
   </div>

   <div class="neg-grid">
     <div class="section">
       <h2>Chat da negociação</h2>
       <div class="chat" id="chat"></div>
       <form id="fchat" class="chatbar">
         <input id="chatIn" placeholder="Escreva como ${papel==="artista"?"artista":"contratante"}..." autocomplete="off">
         <button class="btn">Enviar</button>
       </form>
       <small class="tag">As mensagens ficam registradas e servem de prova do que foi combinado.</small>
     </div>

     <div>
       <div class="section">
         <h2>Detalhes</h2>
         <div class="kv"><span>Data</span><b>${n.data?new Date(n.data+"T12:00").toLocaleDateString("pt-BR"):"a definir"}${n.hora?" · "+esc(n.hora):""}</b></div>
         <div class="kv"><span>Local</span><b>${esc(n.local||"a definir")}</b></div>
         <div class="kv"><span>Valor proposto</span><b>${brl(n.valorInicial)}</b></div>
         <div class="kv"><span>Valor atual</span><b style="color:var(--wine)">${brl(n.valor)}</b></div>
       </div>

       <div class="section">
         <h2>Próximo passo</h2>
         ${acoes(n,a,sinal,saldo)}
       </div>

       <div class="section">
         <h2>Pagamento</h2>
         <div class="kv"><span>Sinal (${n.sinalPct??pix.sinal}%)</span><b>${brl(sinal)} ${n.pago.sinal?"✅":"⏳"}</b></div>
         <div class="kv"><span>Saldo no dia do evento</span><b>${brl(saldo)} ${n.pago.saldo||saldo===0?"✅":"⏳"}</b></div>
         ${fechado?`<div class="kv"><span>Recebimento</span><b>Pix (${esc(pix.tipo)})</b></div>
           <div class="kv"><span>Titular</span><b>${esc(pix.titular)}</b></div>`
          :`<p class="tag" style="margin:10px 0 0">A chave Pix do artista aparece só depois que a proposta for aceita.</p>`}
       </div>

       ${fechado?`<div class="section"><h2>Contrato</h2>
         <p class="tag" style="margin-top:0">Gerado automaticamente com os termos fechados.</p>
         <button class="btn ghost" onclick="verContrato('${n.id}')">Ver contrato</button></div>`:""}
     </div>
   </div>`;
  drawChat(n);
  $("#fchat").onsubmit=async e=>{e.preventDefault();const t=$("#chatIn").value.trim();if(!t)return;
    $("#chatIn").value=""; await API.sendMsg(n.id,papel,t);
    if(SUPA) await API.refreshNeg(n.id); drawChat(getNeg(n.id));};
}

function drawChat(n){
  const box=$("#chat");if(!box||!location.hash.endsWith("/"+n.id))return;
  box.innerHTML=n.msgs.map(m=>{
    if(m.de==="sistema") return `<div class="msg sys">${esc(m.t)}</div>`;
    const mine=m.de===papel;
    return `<div class="msg ${mine?"me":"them"}">${esc(m.t)}<small>${m.de==="artista"?"Artista":"Contratante"} · ${hora(m.ts)}</small></div>`;
  }).join("");
  box.scrollTop=box.scrollHeight;
}

function setPapel(p,id){papel=p;renderNegociacao(id);}

function acoes(n,a,sinal,saldo){
  const A=papel==="artista";
  switch(n.status){
    case "enviada": return A?`
      <p class="tag" style="margin-top:0">${esc(n.nome)} ofereceu ${brl(n.valor)}.</p>
      <div class="actions"><button class="btn gold" onclick="act('${n.id}','aceitar')">Aceitar ${brl(n.valor)}</button>
      <button class="btn ghost" onclick="act('${n.id}','recusar')">Recusar</button></div>
      <div class="chatbar" style="margin-top:12px"><input type="number" id="contra" placeholder="Outro valor (R$)">
      <button class="btn" onclick="act('${n.id}','contra')">Contraproposta</button></div>`
      :`<p class="tag" style="margin-top:0">Aguardando o artista responder.</p>
      <button class="btn ghost" onclick="act('${n.id}','cancelar')">Cancelar proposta</button>`;
    case "contraproposta": return A?`<p class="tag" style="margin-top:0">Você pediu ${brl(n.valor)}. Aguardando o contratante.</p>`
      :`<p class="tag" style="margin-top:0">O artista propôs ${brl(n.valor)}.</p>
      <div class="actions"><button class="btn gold" onclick="act('${n.id}','aceitar')">Aceitar ${brl(n.valor)}</button>
      <button class="btn ghost" onclick="act('${n.id}','recusar')">Recusar</button></div>`;
    case "aceita": return A?`<p class="tag" style="margin-top:0">Combinado! Aguardando o sinal de ${brl(sinal)} para garantir a data.</p>`
      :`<p class="tag" style="margin-top:0">Pague o sinal para garantir a data do artista.</p>
      <button class="btn gold" onclick="pagar('${n.id}','sinal')">Pagar sinal de ${brl(sinal)} via Pix</button>`;
    case "confirmada": return A?`<p class="tag" style="margin-top:0">Sinal recebido. Data garantida! O saldo de ${brl(saldo)} é pago até o dia do evento.</p>`
      :`<p class="tag" style="margin-top:0">Data garantida! Falta o saldo, até o dia do evento.</p>
      <button class="btn gold" onclick="pagar('${n.id}','saldo')">Pagar saldo de ${brl(saldo)} via Pix</button>`;
    case "concluida": return `<p style="margin:0;font-weight:700">Tudo pago. Bom evento! 🎉</p>`;
    default: return `<p class="tag" style="margin:0">Negociação encerrada.</p>`;
  }
}

async function act(id,what){
  let v=null;
  if(what==="contra"){v=Number($("#contra").value);if(!v||v<=0){alert("Informe o valor da contraproposta.");return;}}
  await API.act(id,what,v);
  if(SUPA) await API.refreshNeg(id);
  renderNegociacao(id);
}

/* pagamento Pix (simulado na demo; no produto, via AbacatePay) */
function pagar(id,parte){
  const n=getNeg(id),a=artistaDe(n),pix=pixDaNeg(n,a);
  const v=parte==="sinal"?sinalOf(n,a):(n.valores?n.valores.saldo:n.valor-sinalOf(n,a));
  const copia=`00020126APOLLUS${String(n.id).slice(-6)}${pix.chave.replace(/\W/g,"").slice(0,12).toUpperCase()}5204000053039865406${v.toFixed(2)}5802BR6009RIBEIRAO`;
  $("#modalBox").innerHTML=`
    <h2>Pagar ${parte} via Pix</h2>
    <p class="muted">${esc(a.artistico)} · ${esc(n.servico)}</p>
    <div class="pixbox">
      <div class="qr" aria-hidden="true">${Array.from({length:121},(_,i)=>`<i style="background:${(i*7+String(n.id).charCodeAt(i%13))%3?"#2b2a28":"#fff"}"></i>`).join("")}</div>
      <div style="flex:1;min-width:200px">
        <div class="kv"><span>Valor</span><b style="font-size:20px">${brl(v)}</b></div>
        <div class="kv"><span>Recebedor</span><b>${esc(pix.titular)}</b></div>
        <div class="kv"><span>Chave (${esc(pix.tipo)})</span><b>${esc(pix.chave)}</b></div>
      </div>
    </div>
    <div class="field" style="margin-top:12px"><label>Pix copia e cola</label><input readonly value="${esc(copia)}" onclick="this.select()"></div>
    <p class="tag">Ambiente de teste: nenhum dinheiro é cobrado. Em produção, a cobrança é gerada pelo gateway de pagamento e confirmada automaticamente.</p>
    <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
      <button class="btn ghost" onclick="closeModal()">Voltar</button>
      <button class="btn gold" onclick="this.disabled=true;confirmarPix('${n.id}','${parte}')">Simular pagamento confirmado</button>
    </div>`;
  $("#modal").classList.add("open");
}
async function confirmarPix(id,parte){
  const ok=await API.pay(id,parte);
  closeModal();
  if(SUPA) await API.refreshNeg(id);
  renderNegociacao(id);
  if(ok) toast(parte==="sinal"?"Sinal confirmado. Data garantida!":"Saldo confirmado. Tudo pago!");
}

/* contrato */
function contratoTxt(n,a){
  const pix=pixOf(a), sinal=sinalOf(n,a);
  const data=n.data?new Date(n.data+"T12:00").toLocaleDateString("pt-BR"):"a definir";
  return `CONTRATO DE PRESTAÇÃO DE SERVIÇO ARTÍSTICO

CONTRATANTE: ${n.nome} (${n.contato})
CONTRATADO(A): ${a.nome}, nome artístico "${a.artistico}"

1. OBJETO. ${n.unidade==="obra"?"Venda da obra":"Prestação do serviço"} "${n.servico}", na data ${data}${n.hora?`, às ${n.hora}`:""}${n.local?`, no local: ${n.local}`:""}.

2. VALOR. ${brl(n.valor)}, pago da seguinte forma:
   a) Sinal de ${pix.sinal}% (${brl(sinal)}) via Pix, para garantir a data;
   b) Saldo de ${brl(n.valor-sinal)} até o dia do evento, antes do início da apresentação.
   Recebedor: ${pix.titular}, chave Pix (${pix.tipo}) ${pix.chave}.

3. CANCELAMENTO. Se o CONTRATANTE cancelar com menos de 15 dias de antecedência, o sinal fica com o(a) CONTRATADO(A) a título de indenização. Se o(a) CONTRATADO(A) cancelar, devolverá o sinal integralmente em até 5 dias.

4. ESTRUTURA. O CONTRATANTE garante energia elétrica, espaço adequado e acesso ao local, conforme combinado no chat da negociação.

5. DIREITOS AUTORAIS E IMAGEM. Os direitos sobre a obra e a apresentação pertencem ao(à) artista. O CONTRATANTE pode registrar e divulgar o evento para uso pessoal, sem fins comerciais.

6. FORO. Fica eleito o foro da comarca de ${a.cidade}/SP.

Documento gerado pelo Apollus. Modelo de referência; revise antes de assinar.`;
}
function verContrato(id){
  const n=getNeg(id),a=artistaDe(n);
  window._contrato=SUPA?(n.contrato||"O contrato está sendo gerado. Atualize a página em instantes."):contratoTxt(n,a);
  $("#modalBox").innerHTML=`<h2>Contrato</h2><p class="muted">${esc(a.artistico)} · ${esc(n.servico)}</p>
    <div class="contract">${esc(window._contrato)}</div>
    <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px">
      <button class="btn ghost" onclick="baixar()">Baixar contrato</button>
      <button class="btn" onclick="closeModal()">Fechar</button></div>`;
  $("#modal").classList.add("open");
}
function baixar(){
  const blob=new Blob([window._contrato||""],{type:"text/plain;charset=utf-8"});
  const u=URL.createObjectURL(blob);const l=document.createElement("a");l.href=u;l.download="contrato-apollus.txt";l.click();URL.revokeObjectURL(u);
}
function closeModal(){$("#modal").classList.remove("open");$("#modalBox").classList.remove("box-reel");const v=$("#modalBox video, #modalBox iframe");if(v)v.remove();}
$("#modal").onclick=e=>{if(e.target.id==="modal")closeModal();};

/* ---------------- CADASTRO ---------------- */
const slug=s=>norm(s).replace(/\s+/g,"").replace(/[^a-z0-9._]/g,"").slice(0,24);
const handleTaken=h=>ARTISTS.some(a=>a.handle.toLowerCase()===h.toLowerCase());
function freeHandle(base){base=slug(base)||"artista";if(!handleTaken(base))return base;let i=2;while(handleTaken(base+i))i++;return base+i;}

async function geocode(cidade,uf){
  const known=ARTISTS.find(a=>norm(a.cidade)===norm(cidade)&&a.uf===uf);
  if(known) return [known.lat,known.lng];
  try{
    const ctl=new AbortController();setTimeout(()=>ctl.abort(),5000);
    const r=await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&city=${encodeURIComponent(cidade)}&state=${encodeURIComponent(UFS[uf][0])}`,{signal:ctl.signal});
    const j=await r.json(); if(j[0]) return [Number(j[0].lat),Number(j[0].lon)];
  }catch(e){}
  return [UFS[uf][1],UFS[uf][2]]; // sem internet: usa a capital do estado
}

function viewCadastro(){
  { const m=meuArtista(); if(m){ location.hash="#/@"+m.handle; return; } }
  if(SUPA&&!USER){$("#app").innerHTML=`<div class="empty">Entre ou crie sua conta para montar a sua vitrine de artista.<br><br><button class="btn gold" onclick="openAuth('Crie sua conta para montar sua vitrine.','criar')">Criar conta</button></div>`;return;}
  $("#app").innerHTML=`
   <div class="section" style="max-width:760px;margin:auto">
     <h2>Crie sua vitrine no Apollus</h2>
     <p class="tag" style="margin-top:-6px">É grátis. Contratantes do Brasil inteiro vão te encontrar pelo mapa, pelo estado, pela cidade e pelo que você faz.</p>
     <form id="fc">
       <div class="row">
         <div class="field"><label>Nome completo ou da empresa</label><input name="nome" required></div>
         <div class="field"><label>Nome artístico</label><input name="artistico" id="cart" required></div>
       </div>
       <div class="field"><label>Seu @ no Apollus (único, ninguém mais pode usar)</label>
         <div class="at"><span>@</span><input name="handle" id="handle" required minlength="3" maxlength="24" autocomplete="off" placeholder="seunome"></div>
         <small id="hmsg" class="tag"></small></div>
       <div class="field"><label>Categoria</label><select name="cat" id="ccat">${Object.keys(CATS).map(c=>`<option>${c}</option>`).join("")}</select></div>
       <div class="field"><label>O que você faz (escreva com as suas palavras, separando por vírgula)</label>
         <input name="tags" id="ctags" required placeholder="Ex.: dança do ventre, dança com espada, aulas">
         <div class="chips sub" id="sugs" style="margin-top:4px"></div></div>
       <div class="row">
         <div class="field"><label>Estado</label><select name="uf" id="cuf">${Object.keys(UFS).map(u=>`<option value="${u}" ${u==="SP"?"selected":""}>${UFS[u][0]}</option>`).join("")}</select></div>
         <div class="field"><label>Cidade</label><input name="cidade" list="cidades" required placeholder="Ex.: Ribeirão Preto"><datalist id="cidades">${citiesData("").map(c=>`<option>${esc(c)}</option>`).join("")}</datalist></div>
       </div>
       <div class="row">
         <div class="field"><label>Bairro</label><input name="bairro" required></div>
         <div class="field"><label>Integrantes (se houver)</label><input name="integrantes" placeholder="Ex.: voz, guitarra, baixo, bateria"></div>
       </div>
       <div class="field"><label>Sobre o seu trabalho</label><textarea name="bio" rows="3" required></textarea></div>
       <div class="row">
         <div class="field"><label>Serviço ou obra</label><input name="sn" placeholder="Ex.: Show 2h" required></div>
         <div class="field"><label>Valor (R$)</label><input type="number" name="sp" min="0" required></div>
       </div>
       <div class="row">
         <div class="field"><label>Tipo</label><select name="su"><option>serviço</option><option>obra</option><option>por m²</option></select></div>
         <div class="field"></div>
       </div>
       <h2 style="margin:18px 0 6px;font-size:19px">Foto de perfil e capa</h2>
       <p class="tag" style="margin:0 0 10px">Toque na capa ou na foto para escolher e ajustar a imagem.</p>
       <div class="capa-prev brush" id="capaPrev" role="button" tabindex="0" aria-label="Escolher capa"><span>📷 Toque para escolher a capa<br><small>formato horizontal</small></span>
         <div class="av-prev splash s1" id="avPrev" role="button" tabindex="0" aria-label="Escolher foto de perfil"><span>📷</span></div></div>
       <h2 style="margin:18px 0 6px;font-size:19px">Portfólio</h2>
       <div class="field"><label>Fotos do seu trabalho</label>
         <small class="tag">Toque no + para adicionar. Você ajusta cada foto no formato retrato (4:5).</small>
         <div class="thumbs" id="thumbs"></div></div>
       <div class="field"><label>Vídeos curtos (cole os links, um por linha)</label>
         <textarea name="reels" id="creels" rows="3" placeholder="https://..."></textarea>
         <small class="tag" id="rmsg">Cole o link do seu vídeo. Ele aparece no formato vertical (9:16).</small></div>
       <h2 style="margin:18px 0 6px;font-size:19px">Recebimento</h2>
       <p class="tag" style="margin:0 0 12px">Sua chave Pix só aparece para o contratante depois que vocês fecharem negócio.</p>
       <div class="row">
         <div class="field"><label>Tipo de chave Pix</label><select name="pixtipo"><option>CPF/CNPJ</option><option>E-mail</option><option>Telefone</option><option>Chave aleatória</option></select></div>
         <div class="field"><label>Chave Pix</label><input name="pixchave" required></div>
       </div>
       <div class="row">
         <div class="field"><label>Nome do titular da conta</label><input name="pixtitular" required></div>
         <div class="field"><label>Sinal para garantir a data</label><select name="pixsinal"><option value="30">30%</option><option value="50" selected>50%</option><option value="100">100% antecipado</option></select></div>
       </div>
       <button class="btn gold" id="pub" style="width:100%">Publicar minha vitrine</button>
     </form>
   </div>`;

  let touched=false;
  const meta=(SUPA&&USER&&USER.user_metadata)||{};
  if(meta.tipo==="artista"&&meta.handle){
    $("input[name=nome]").value=meta.nome||""; $("#cart").value=meta.artistico||""; $("#handle").value=meta.handle;
    $("#handle").readOnly=true; touched=true; if(meta.categoria) $("#ccat").value=meta.categoria;
    $(".at").classList.add("travado");
    setTimeout(()=>{ $("#hmsg").textContent="Seu @ foi escolhido no cadastro e é permanente."; $("#hmsg").style.color="var(--muted)"; },0);
  }
  const check=()=>{
    if($("#handle").readOnly){ const v=$("#handle").value; return v.length>=3 && !handleTaken(v); }
    const h=$("#handle"); const v=slug(h.value); if(h.value!==v) h.value=v;
    let ok=false,msg="";
    if(v.length<3) msg="Use pelo menos 3 caracteres: letras, números, ponto ou _.";
    else if(handleTaken(v)) msg=`@${v} já está em uso. Que tal @${freeHandle(v)}?`;
    else {ok=true;msg=`✓ @${v} está disponível`;}
    $("#hmsg").textContent=msg; $("#hmsg").style.color=ok?"var(--moss)":"var(--wine)";
    return ok;
  };
  $("#cart").oninput=()=>{if(!touched){$("#handle").value=freeHandle($("#cart").value);check();}};
  $("#handle").oninput=()=>{touched=true;check();};

  const syncSugs=()=>{
    $("#sugs").innerHTML=subsOf($("#ccat").value).map(s=>`<button type="button" class="chip">${esc(s)}</button>`).join("");
    $("#sugs").querySelectorAll(".chip").forEach(b=>b.onclick=()=>{
      const cur=$("#ctags").value.split(",").map(x=>x.trim()).filter(Boolean);
      if(!cur.some(x=>norm(x)===norm(b.textContent))) cur.push(b.textContent);
      $("#ctags").value=cur.join(", ");
    });
  };
  $("#ccat").onchange=syncSugs; syncSugs();

  // fotos: recorta no centro e redimensiona para 1080x1350 (4:5), como o feed do Instagram
  let fotos=[],fotoPerfil="",capa="";
  const toFeed=(file,W=1080,H=1350,q=.72)=>new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{
    const c=document.createElement("canvas");c.width=W;c.height=H;
    const r=Math.max(W/im.width,H/im.height),w=im.width*r,h=im.height*r;
    c.getContext("2d").drawImage(im,(W-w)/2,(H-h)/2,w,h);res(c.toDataURL("image/jpeg",q));};im.src=fr.result;};fr.readAsDataURL(file);});
  const pintaThumbs=()=>{
    $("#thumbs").innerHTML=`<button type="button" class="thumb-add" id="maisFotos" aria-label="Adicionar fotos">+</button>`+fotos.map((u,i)=>`<div><img src="${u}" alt=""><button type="button" data-i="${i}" aria-label="Remover foto">×</button></div>`).join("");
    $("#thumbs").querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>{fotos.splice(Number(b.dataset.i),1);pintaThumbs();});
    $("#maisFotos").onclick=async()=>{ const fs=await escolherArquivo(true); for(const f of fs.slice(0,12-fotos.length)){ const u=await ajustarImagem(f,"foto"); if(u) fotos.push(u); } pintaThumbs(); };
  };
  pintaThumbs();
  const escolheCapa=async()=>{const [f]=await escolherArquivo(false); if(!f)return; const u=await ajustarImagem(f,"capa"); if(!u)return; capa=u; $("#capaPrev").style.backgroundImage=`url('${capa}')`; $("#capaPrev > span").hidden=true;};
  const escolheFoto=async e=>{ if(e) e.stopPropagation(); const [f]=await escolherArquivo(false); if(!f)return; const u=await ajustarImagem(f,"perfil"); if(!u)return; fotoPerfil=u; $("#avPrev").style.backgroundImage=`url('${fotoPerfil}')`; $("#avPrev span").hidden=true;};
  $("#capaPrev").onclick=escolheCapa; $("#avPrev").onclick=escolheFoto;
  $("#capaPrev").onkeydown=e=>{if(e.key==="Enter")escolheCapa();}; $("#avPrev").onkeydown=e=>{if(e.key==="Enter")escolheFoto(e);};
  $("#creels").oninput=()=>{
    const ls=$("#creels").value.split("\n").map(x=>x.trim()).filter(Boolean);
    const bad=ls.filter(l=>!fonteVideo(l));
    $("#rmsg").textContent=bad.length?`Link não reconhecido: ${bad[0]}`:ls.length?`✓ ${ls.length} vídeo(s) reconhecido(s)`:"Cole o link do seu vídeo. Ele aparece no formato vertical (9:16).";
    $("#rmsg").style.color=bad.length?"var(--wine)":"";
  };

  $("#fc").onsubmit=async e=>{
    e.preventDefault();
    if(!check()){$("#handle").focus();return;}
    const f=Object.fromEntries(new FormData(e.target));
    $("#pub").disabled=true;$("#pub").textContent="Publicando...";
    const tags=f.tags.split(",").map(x=>x.trim()).filter(Boolean).map(x=>x[0].toUpperCase()+x.slice(1));
    const [lat,lng]=await geocode(f.cidade.trim(),f.uf);
    const jitter=()=>(Math.random()-.5)*0.02;
    const novo={id:"u"+Date.now(),handle:slug(f.handle),artistico:f.artistico,nome:f.nome,cat:f.cat,sub:tags,
      cidade:f.cidade.trim(),uf:f.uf,bairro:f.bairro,lat:lat+jitter(),lng:lng+jitter(),integrantes:f.integrantes,bio:f.bio,info:"",
      servicos:[{n:f.sn,p:Number(f.sp),u:f.su}],foto:fotoPerfil,capa:capa,
      pix:{tipo:f.pixtipo,chave:f.pixchave,titular:f.pixtitular,sinal:Number(f.pixsinal)},
      galeria:fotos.slice(),
      reels:f.reels.split("\n").map(x=>x.trim()).filter(x=>fonteVideo(x)).map(u=>({url:u,thumb:""}))};
    if(handleTaken(novo.handle)){$("#pub").disabled=false;$("#pub").textContent="Publicar minha vitrine";check();return;}
    const ok=await API.createArtist(novo,{foto:fotoPerfil,capa:capa,fotos:fotos.slice()});
    if(!ok){$("#pub").disabled=false;$("#pub").textContent="Publicar minha vitrine";return;}
    toast("Sua vitrine está no ar!"); location.hash="#/@"+novo.handle;
  };
}

/* ---------------- CONTRATANTE: SALVOS E APOIOS (investir nos artistas) ---------------- */
/* projetos que os artistas abrem para receber apoio (financiamento coletivo, sem participação societária) */
const PROJETOS={
  vinil80:{titulo:"Gravar o nosso primeiro EP de releituras",desc:"5 faixas gravadas em estúdio profissional, com clipe de uma delas.",meta:8000,base:3150,apoiadores:41,
    recompensas:[{v:30,t:"Seu nome nos agradecimentos do EP"},{v:100,t:"EP autografado + nome nos agradecimentos"},{v:500,t:"Pocket show acústico no seu evento"}]},
  crewraiz:{titulo:"Levar a crew para a batalha nacional de breaking",desc:"Passagens, hospedagem e inscrição para 6 dançarinos.",meta:6000,base:2200,apoiadores:27,
    recompensas:[{v:25,t:"Camiseta oficial da Crew Raiz"},{v:150,t:"Oficina de breaking para a sua turma"}]},
  ocre:{titulo:"Primeira exposição individual",desc:"Molduras, montagem e catálogo impresso para 20 telas.",meta:5000,base:4100,apoiadores:58,
    recompensas:[{v:50,t:"Pôster assinado de uma obra"},{v:300,t:"Estudo original em papel"}]},
  kira:{titulo:"Cosplay para o campeonato nacional",desc:"Materiais, armadura em EVA e iluminação em LED.",meta:3000,base:900,apoiadores:19,
    recompensas:[{v:20,t:"Foto autografada"},{v:80,t:"Chaveiro artesanal do personagem"}]},
  giraceu:{titulo:"Lona nova para o espetáculo itinerante",desc:"Uma lona para levar o circo a bairros sem teatro.",meta:12000,base:5400,apoiadores:63,
    recompensas:[{v:40,t:"Ingresso para a estreia"},{v:400,t:"Apresentação na sua escola ou ONG"}]}
};
const favs=()=>FAVS;
const isFav=id=>FAVS.includes(id)||FAVS.includes(ARTISTS.find(a=>a.id===id)?.handle);
async function toggleFav(id,ev){ if(ev){ev.preventDefault();ev.stopPropagation();}
  if(!needLogin("Entre para salvar artistas.")) return;
  const h=ARTISTS.find(a=>a.id===id)?.handle; if(!SUPA&&h&&FAVS.includes(h)) FAVS=FAVS.filter(x=>x!==h);
  await API.toggleFav(id);
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>{b.classList.toggle("on",isFav(id));b.setAttribute("aria-pressed",isFav(id));
    if(b.classList.contains("btn")) b.textContent=isFav(id)?"♥ Salvo":"♡ Salvar";});
  toast(isFav(id)?"Artista salvo na sua área de contratante":"Removido dos salvos");
}
const apoios=()=>APOIOS;
function projetoDe(a){
  if(SUPA){ const p=a.projeto; return p?{...p,arrecadado:p.base,total:p.apoiadores,pct:Math.min(100,Math.round(p.base/p.meta*100))}:null; }
  const p=PROJETOS[a.id]||a.projeto; if(!p) return null;
  const meus=apoios().filter(x=>x.artista===a.id&&x.tipo==="projeto");
  const arrec=p.base+meus.reduce((t,x)=>t+x.valor,0);
  return {...p,arrecadado:arrec,total:p.apoiadores+meus.length,pct:Math.min(100,Math.round(arrec/p.meta*100))};
}
function blocoProjeto(a){
  const p=projetoDe(a); if(!p) return "";
  return `<div class="section projeto">
    <div class="tag" style="font-weight:800;color:var(--terra)">✦ PROJETO PARA APOIAR</div>
    <h2 style="margin:4px 0 6px">${esc(p.titulo)}</h2>
    <p style="margin:0 0 12px">${esc(p.desc)}</p>
    <div class="bar"><i style="width:${p.pct}%"></i></div>
    <div class="kv" style="border:0"><span><b style="color:var(--ink)">${brl(p.arrecadado)}</b> de ${brl(p.meta)}</span><span>${p.pct}% · ${p.total} apoiadores</span></div>
    <div class="recomp">${p.recompensas.map((r,ri)=>`<button class="rec" onclick="apoiar('${a.id}','projeto',${r.v},${ri})"><b>${brl(r.v)}</b><span>${esc(r.t)}</span></button>`).join("")}
      <button class="rec" onclick="apoiar('${a.id}','projeto',0,-1)"><b>Outro valor</b><span>Apoie com quanto quiser</span></button></div>
  </div>`;
}
function apoiar(id,tipo,valor,ri){
  if(!needLogin("Entre para apoiar artistas.")) return;
  const a=ARTISTS.find(x=>x.id===id); const pj=projetoDe(a);
  const recompensa=(pj&&ri>=0&&pj.recompensas[ri])?pj.recompensas[ri].t:""; const me=CONTR;
  $("#modalBox").innerHTML=`
    <h2>Apoiar ${esc(a.artistico)}</h2>
    <p class="muted">O dinheiro vai direto para o artista, via Pix. Apoio não é compra de participação: é incentivo à arte, com recompensas.</p>
    <form id="fa">
      <div class="field"><label>Tipo de apoio</label>
        <select name="tipo" id="atipo">
          ${projetoDe(a)?`<option value="projeto" ${tipo==="projeto"?"selected":""}>Apoiar o projeto: ${esc(projetoDe(a).titulo)}</option>`:""}
          <option value="mensal" ${tipo==="mensal"?"selected":""}>Apoio mensal (mecenas do artista)</option>
          <option value="unico" ${tipo==="unico"?"selected":""}>Apoio único</option>
        </select></div>
      <div class="row">
        <div class="field"><label>Valor (R$)</label><input type="number" name="valor" min="5" required value="${valor||""}" placeholder="Ex.: 50"></div>
        <div class="field"><label>Seu nome</label><input name="nome" required value="${esc(me.nome||"")}"></div>
      </div>
      ${recompensa?`<div class="ok" style="background:var(--peach);color:var(--ink)">Recompensa: ${esc(recompensa)}</div>`:""}
      <input type="hidden" name="recompensa" value="${esc(recompensa)}">
      <div style="display:flex;gap:10px;justify-content:flex-end">
        <button type="button" class="btn ghost" onclick="closeModal()">Cancelar</button>
        <button class="btn gold">Continuar para o Pix</button></div>
    </form>`;
  $("#modal").classList.add("open");
  $("#fa").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
    const v=Number(f.valor); const pix=pixOf(a);
    $("#modalBox").innerHTML=`<h2>Pix do apoio</h2><p class="muted">${esc(a.artistico)} · ${f.tipo==="mensal"?"todo mês":"pagamento único"}</p>
      <div class="pixbox"><div class="qr" aria-hidden="true">${Array.from({length:121},(_,i)=>`<i style="background:${(i*5+v)%3?"#2b2a28":"#fff"}"></i>`).join("")}</div>
      <div style="flex:1;min-width:200px"><div class="kv"><span>Valor</span><b style="font-size:20px">${brl(v)}${f.tipo==="mensal"?"/mês":""}</b></div>
      <div class="kv"><span>Recebedor</span><b>${esc(pix.titular)}</b></div></div></div>
      <p class="tag">Demonstração: no produto, a cobrança (e a recorrência mensal) é feita pela AbacatePay.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn ghost" onclick="closeModal()">Voltar</button>
      <button class="btn gold" id="okApoio">Simular pagamento confirmado</button></div>`;
    $("#okApoio").onclick=async()=>{
      $("#okApoio").disabled=true; $("#okApoio").textContent="Confirmando...";
      const ok=await API.apoiar(a,{...f,valor:v},ri); if(!ok){closeModal();return;}
      closeModal(); toast(`Obrigado! Seu apoio de ${brl(v)} chegou para ${a.artistico} ✦`); route();
    };
  };
}
function toast(t){let el=$("#toast");if(!el){el=document.createElement("div");el.id="toast";el.setAttribute("role","status");document.body.appendChild(el);}
  el.textContent=t;el.classList.add("show");clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove("show"),2600);}

/* área do contratante */
let abaContr="salvos";
async function viewContratante(){
  if(SUPA&&!USER){$("#app").innerHTML=`<div class="empty">Entre na sua conta para ver a sua área de contratante.<br><br><button class="btn gold" onclick="openAuth('Entre para acessar a área do contratante.')">Entrar</button></div>`;return;}
  if(SUPA) await API.loadNegs();
  const me=CONTR;
  const salvos=FAVS.map(x=>ARTISTS.find(a=>a.id===x||a.handle===x)).filter(Boolean);
  const meus=apoios(); const total=meus.reduce((t,x)=>t+x.valor,0);
  const ns=negs(); const ativas=ns.filter(n=>!["concluida","recusada"].includes(n.status)).length;
  const gasto=ns.filter(n=>n.status==="concluida").reduce((t,n)=>t+n.valor,0);
  $("#app").innerHTML=`
   <div class="section contr-head">
     <div class="contr-av blob">${esc((me.nome||"C")[0].toUpperCase())}</div>
     <div style="flex:1;min-width:200px">
       <div class="tag" style="font-weight:800;color:var(--terra)">ÁREA DO CONTRATANTE</div>
       <h1 style="margin:2px 0 4px;font-size:28px">${esc(me.nome||"Seu perfil de contratante")}</h1>
       <div class="tag">${me.tipo?esc(me.tipo)+" · ":""}${me.cidade?esc(me.cidade)+"/"+esc(me.uf||""):"Complete seu perfil para negociar mais rápido"}</div>
     </div>
     <a class="btn gold" href="#/">Buscar artistas</a>
   </div>
   <div class="stats">
     <div class="stat"><b>${salvos.length}</b><span>artistas salvos</span></div>
     <div class="stat"><b>${ativas}</b><span>negociações em andamento</span></div>
     <div class="stat"><b>${brl(total)}</b><span>investido em artistas</span></div>
     <div class="stat"><b>${brl(gasto)}</b><span>em contratações concluídas</span></div>
   </div>
   <div class="section">
     <div class="tabs" role="tablist">
       ${[["salvos","♥ Salvos"],["apoios","✦ Meus apoios"],["descobrir","✧ Projetos para apoiar"],["negs","⇄ Negociações"],["perfil","⚙ Meu perfil"]]
         .map(([k,t])=>`<button class="tab ${abaContr===k?"on":""}" onclick="abaContr='${k}';viewContratante()">${t}</button>`).join("")}
     </div>
     <div id="contrBody"></div>
   </div>`;
  const body=$("#contrBody");
  if(abaContr==="salvos") body.innerHTML=salvos.length?`<div class="grid">${salvos.map(card).join("")}</div>`
    :`<div class="empty">Toque no ♡ dos artistas na vitrine para salvar aqui e comparar depois.</div>`;
  if(abaContr==="apoios") body.innerHTML=meus.length?meus.slice().reverse().map(x=>{const a=ARTISTS.find(y=>y.id===x.artista);if(!a)return"";const p=projetoDe(a);
      return `<a class="negrow" href="#/@${a.handle}"><div class="av splash s2" style="width:52px;height:52px;margin:0;background-image:url('${cssUrl(avatar(a))}')"></div>
        <div style="flex:1;min-width:0"><b>${esc(a.artistico)}</b> <span class="badge" style="background:var(--peach)">${x.tipo==="mensal"?"Mensal":x.tipo==="projeto"?"Projeto":"Único"}</span>
        <div class="tag">${brl(x.valor)}${x.tipo==="mensal"?"/mês":""} · ${new Date(x.ts).toLocaleDateString("pt-BR")}${x.recompensa?" · "+esc(x.recompensa):""}</div>
        ${x.tipo==="projeto"&&p?`<div class="bar sm"><i style="width:${p.pct}%"></i></div><div class="tag">${esc(p.titulo)} · ${p.pct}% da meta</div>`:""}</div></a>`;}).join("")
    :`<div class="empty">Você ainda não apoiou nenhum artista. Veja a aba "Projetos para apoiar".</div>`;
  if(abaContr==="descobrir") body.innerHTML=`<div class="grid">${ARTISTS.filter(a=>projetoDe(a)).map(a=>{const p=projetoDe(a);
      return `<div class="card"><a href="#/@${a.handle}"><div class="cv brush" style="background-image:url('${cssUrl(cover(a))}')"></div></a>
        <div class="bd"><div class="handle">@${esc(a.handle)}</div><h3>${esc(p.titulo)}</h3>
        <div class="bar sm"><i style="width:${p.pct}%"></i></div><div class="tag">${brl(p.arrecadado)} de ${brl(p.meta)} · ${p.pct}%</div>
        <button class="btn gold" style="margin-top:10px" onclick="apoiar('${a.id}','projeto',0,-1)">Apoiar</button></div></div>`;}).join("")}</div>`;
  if(abaContr==="negs"){ const list=ns.slice().sort((x,y)=>y.criado-x.criado);
    body.innerHTML=list.length?list.map(n=>{const a=ARTISTS.find(x=>x.id===n.artista);if(!a)return"";
      return `<a class="negrow" href="#/negociacao/${n.id}"><div class="av splash s3" style="width:52px;height:52px;margin:0;background-image:url('${cssUrl(avatar(a))}')"></div>
        <div style="flex:1"><b>${esc(a.artistico)}</b> ${badge(n.status)}<div class="tag">${esc(n.servico)} · ${brl(n.valor)}</div></div></a>`;}).join("")
      :`<div class="empty">Nenhuma negociação ainda.</div>`; }
  if(abaContr==="perfil"){
    body.innerHTML=`<form id="fme" style="max-width:640px">
      <div class="row"><div class="field"><label>Nome ou empresa</label><input name="nome" required value="${esc(me.nome||"")}"></div>
      <div class="field"><label>Você é</label><select name="tipo">${["Pessoa física","Empresa","Produtora de eventos","Casa de shows / bar","Escola / ONG","Prefeitura / órgão público"].map(t=>`<option ${me.tipo===t?"selected":""}>${t}</option>`).join("")}</select></div></div>
      <div class="row"><div class="field"><label>Estado</label><select name="uf">${Object.keys(UFS).map(u=>`<option value="${u}" ${(me.uf||"SP")===u?"selected":""}>${UFS[u][0]}</option>`).join("")}</select></div>
      <div class="field"><label>Cidade</label><input name="cidade" value="${esc(me.cidade||"")}"></div></div>
      <div class="field"><label>Que tipo de artista você costuma buscar?</label><input name="interesses" value="${esc(me.interesses||"")}" placeholder="Ex.: bandas de flashback, mágicos para festas infantis"></div>
      <button class="btn gold">Salvar perfil</button></form>`;
    $("#fme").onsubmit=async e=>{e.preventDefault();await API.saveContratante(Object.fromEntries(new FormData(e.target)));toast("Perfil salvo");renderAuth();abaContr="salvos";viewContratante();};
  }
}

/* ---------------- TEMAS ---------------- */
function setTheme(t){document.documentElement.dataset.theme=t;try{localStorage.setItem("apollus_tema",t)}catch(e){}
  document.querySelectorAll(".themes button").forEach(b=>{b.classList.toggle("on",b.dataset.t===t);b.setAttribute("aria-pressed",b.dataset.t===t);});}
document.querySelectorAll(".themes button").forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
setTheme((()=>{try{return localStorage.getItem("apollus_tema")}catch(e){return null}})()||"claro");

/* ---------------- ROTAS ---------------- */
function atualizarMenu(){
  const l=document.querySelector('nav a[data-nav="cadastro"]'); if(!l) return; const m=meuArtista();
  l.textContent=m?"Meu perfil":"Sou artista"; l.setAttribute("href",m?"#/@"+m.handle:"#/cadastro");
}
function route(){
  killMap(); closeModal(); API.unwatch(); $("#lightbox").classList.remove("open"); atualizarMenu(); renderAuth();
  const h=location.hash.replace(/^#/,"")||"/";
  document.querySelectorAll("nav a").forEach(n=>n.classList.toggle("on",
    (n.dataset.nav==="vitrine"&&(h==="/"||h.startsWith("/artista")||h.startsWith("/@")))||(n.dataset.nav==="cadastro"&&h==="/cadastro")||(n.dataset.nav==="negs"&&h.startsWith("/negociac"))||(n.dataset.nav==="contr"&&h==="/contratante")));
  if(h.startsWith("/@")){const hd=decodeURIComponent(h.slice(2)).toLowerCase();const a=ARTISTS.find(x=>x.handle.toLowerCase()===hd);viewPerfil(a?a.id:"");}
  else if(h.startsWith("/artista/")) viewPerfil(decodeURIComponent(h.split("/")[2]));
  else if(h==="/cadastro") viewCadastro();
  else if(h.startsWith("/entrar")) viewEntrar(h.includes("criar")?"criar":"entrar");
  else if(h==="/nova-senha") viewNovaSenha();
  else if(h==="/negociacoes") viewNegociacoes();
  else if(h==="/contratante") viewContratante();
  else if(h.startsWith("/negociacao/")) viewNegociacao(h.split("/")[2]);
  else viewVitrine();
}
window.addEventListener("hashchange",route);

async function iniciar(){
  $("#app").innerHTML=`<div class="empty">Carregando artistas...</div>`;
  if(SUPA){
    const {data}=await sb.auth.getSession(); USER=data.session?.user||null;
    sb.auth.onAuthStateChange((ev,session)=>{
      if(ev==="PASSWORD_RECOVERY"){ USER=session?.user||null; setTimeout(()=>{location.hash="#/nova-senha";},0); return; }
      const novo=session?.user||null; if((novo&&novo.id)===(USER&&USER.id)&&ev!=="SIGNED_IN") return;
      // fora do callback, como recomenda a documentação do Supabase
      setTimeout(async()=>{ USER=novo; await API.loadUser(); renderAuth(); updateNavCount(); route(); },0);
    });
  }
  await API.loadArtists(); await API.loadUser();
  renderAuth(); updateNavCount(); route();
}
iniciar();
