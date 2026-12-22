// Nanci — Leitura de Baralho Cigano (protótipo)
const WHATS = "5511999999999"; // placeholder — trocar pelo WhatsApp real da Nanci

// ---------- menu mobile ----------
const hamburguer = document.getElementById("hamburguer");
const menu = document.getElementById("menu");
hamburguer.addEventListener("click", () => menu.classList.toggle("aberto"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("aberto")));

// ---------- reveal ao rolar ----------
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visivel"); observador.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observador.observe(el));

// ---------- estrelas flutuantes ----------
const canvas = document.getElementById("estrelas");
const ctx = canvas.getContext("2d");
let estrelas = [];
function dimensionar() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  estrelas = Array.from({ length: Math.min(90, innerWidth / 14) }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.5, fase: Math.random() * Math.PI * 2,
    velocidade: 0.08 + Math.random() * 0.22,
    cor: ["#c9a86a", "#a98fd0", "#e8a7bf"][Math.floor(Math.random() * 3)]
  }));
}
dimensionar(); addEventListener("resize", dimensionar);
(function desenhar(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  estrelas.forEach(e => {
    e.y -= e.velocidade; if (e.y < -4) { e.y = canvas.height + 4; e.x = Math.random() * canvas.width; }
    const brilho = 0.35 + 0.65 * Math.abs(Math.sin(t / 1400 + e.fase));
    ctx.globalAlpha = brilho; ctx.fillStyle = e.cor;
    ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(desenhar);
})(0);

// ---------- cartas do baralho cigano ----------
const BARALHO = [
  { nome: "A Chave", simbolo: "🗝", cor: "#c9a86a", palavra: "soluções e abertura de caminhos",
    passado: "Você já encontrou uma resposta importante — mesmo que na época não tenha percebido.",
    presente: "A solução que você procura está mais perto do que imagina. Confie na sua intuição.",
    futuro: "Uma porta se abre. O que estava travado começa a fluir." },
  { nome: "A Estrela", simbolo: "★", cor: "#a98fd0", palavra: "esperança e proteção espiritual",
    passado: "Uma luz te guiou nos momentos difíceis — você nunca esteve sozinha.",
    presente: "Sua energia está alinhada. É tempo de sonhar alto e confiar no caminho.",
    futuro: "Reconhecimento e brilho próprio vêm aí. Continue sendo quem você é." },
  { nome: "A Lua", simbolo: "☾", cor: "#8fa8d0", palavra: "intuição, sonhos e o inconsciente",
    passado: "Sentimentos guardados ainda influenciam suas escolhas de hoje.",
    presente: "Escute seus sonhos e sua intuição — eles estão tentando te contar algo.",
    futuro: "Algo que estava escondido vem à tona, trazendo clareza." },
  { nome: "O Sol", simbolo: "☀", cor: "#e0a458", palavra: "vitalidade, alegria e sucesso",
    passado: "Uma fase luminosa deixou marcas boas que você carrega até hoje.",
    presente: "Energia alta e coração aberto: aproveite para se mostrar ao mundo.",
    futuro: "Um ciclo de alegria e conquistas se aproxima. Celebre cada passo." },
  { nome: "O Coração", simbolo: "♥", cor: "#e8a7bf", palavra: "amor, afeto e verdade do sentimento",
    passado: "Um amor ou vínculo marcou profundamente quem você se tornou.",
    presente: "O sentimento pede verdade: fale do coração, sem medo.",
    futuro: "Um encontro ou reconciliação aquece o caminho que vem." },
  { nome: "A Âncora", simbolo: "⚓", cor: "#7fb3a3", palavra: "estabilidade, trabalho e segurança",
    passado: "Você construiu bases sólidas, mesmo quando parecia que nada andava.",
    presente: "Segurança e constância: é tempo de firmar o que você já plantou.",
    futuro: "Estabilidade duradoura — no trabalho e na vida — se consolida." },
  { nome: "O Trevo", simbolo: "☘", cor: "#8fc49a", palavra: "sorte pequena e alívio passageiro",
    passado: "Pequenas sortes te livraram de problemas maiores. Gratidão abre caminho.",
    presente: "Um alívio chega, mas pede atenção: não deixe a sorte passar distraída.",
    futuro: "Uma oportunidade breve aparece — esteja pronta para agarrá-la." },
  { nome: "Os Pássaros", simbolo: "🕊", cor: "#a8c8e8", palavra: "conversas, notícias e leveza",
    passado: "Uma conversa antiga ainda ecoa nas suas decisões.",
    presente: "Fale, escute, troque: a resposta vem pelo diálogo.",
    futuro: "Notícias chegam voando — e trazem movimento pra sua vida." },
  { nome: "A Casa", simbolo: "⌂", cor: "#d9a0b8", palavra: "lar, família e estrutura emocional",
    passado: "Suas raízes explicam muito do que você busca hoje.",
    presente: "Cuide do seu espaço e de quem mora no seu coração.",
    futuro: "Um lar mais tranquilo — por dentro e por fora — se forma." },
  { nome: "O Caminho", simbolo: "✦", cor: "#b39ddb", palavra: "escolhas e novos rumos",
    passado: "Uma escolha antiga te trouxe exatamente até aqui. Nada foi em vão.",
    presente: "Você está numa encruzilhada boa: qualquer rumo pede coragem.",
    futuro: "Um novo caminho se desenha. Dê o primeiro passo sem olhar pra trás." }
];

const cartasEl = document.querySelectorAll(".carta");
const btnEmbaralhar = document.getElementById("btn-embaralhar");
const resultado = document.getElementById("resultado");
const resultadoTexto = document.getElementById("resultado-texto");
const btnResultadoWhats = document.getElementById("btn-resultado-whats");
let embaralhando = false;

btnEmbaralhar.addEventListener("click", () => {
  if (embaralhando) return;
  embaralhando = true;
  resultado.hidden = true;
  cartasEl.forEach(c => { c.classList.remove("virada"); c.classList.add("embaralhando"); });
  btnEmbaralhar.textContent = "✦ Embaralhando… mentalize ✦";

  setTimeout(() => {
    cartasEl.forEach(c => c.classList.remove("embaralhando"));
    const sorteadas = [...BARALHO].sort(() => Math.random() - 0.5).slice(0, 3);
    const posicoes = ["passado", "presente", "futuro"];
    const rotulos = ["Passado", "Presente", "Futuro"];

    cartasEl.forEach((cartaEl, i) => {
      const carta = sorteadas[i];
      cartaEl.querySelector(".carta-frente").innerHTML =
        `<span class="simbolo" style="color:${carta.cor}">${carta.simbolo}</span>` +
        `<span class="nome">${carta.nome}</span>` +
        `<span class="palavra">${carta.palavra}</span>`;
      setTimeout(() => cartaEl.classList.add("virada"), 350 * i);
    });

    setTimeout(() => {
      resultadoTexto.innerHTML = "<h3>✦ Sua tiragem se revelou</h3>" + sorteadas.map((carta, i) =>
        `<p><strong>${rotulos[i]} — ${carta.nome}:</strong> ${carta[posicoes[i]]}</p>`).join("");
      const nomes = sorteadas.map(c => c.nome).join(", ");
      const msg = `Oi, Nanci! Fiz a tiragem no seu site e saíram as cartas: ${nomes}. Quero a leitura completa pra entender o que elas dizem pra mim ✨`;
      btnResultadoWhats.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
      resultado.hidden = false;
      resultado.scrollIntoView({ behavior: "smooth", block: "nearest" });
      btnEmbaralhar.textContent = "✦ Embaralhar de novo ✦";
      embaralhando = false;
    }, 350 * 2 + 950);
  }, 1300);
});

// ---------- seletor de tema + planos -> WhatsApp ----------
let temaAtual = "Amor e relacionamentos";
function atualizarPlanos() {
  document.querySelectorAll(".btn-plano").forEach(btn => {
    const msg = `Oi, Nanci! Quero a ${btn.dataset.plano}, com foco em: ${temaAtual}. Pode me passar os detalhes? ✨`;
    btn.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  });
}
document.querySelectorAll(".tema").forEach(tema => {
  tema.addEventListener("click", () => {
    document.querySelectorAll(".tema").forEach(t => t.classList.remove("ativo"));
    tema.classList.add("ativo");
    temaAtual = tema.dataset.tema;
    atualizarPlanos();
  });
});
atualizarPlanos();
