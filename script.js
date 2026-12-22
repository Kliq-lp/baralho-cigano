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

// ---------- sua pergunta -> WhatsApp (sem sorteio: a leitura é com a Nanci) ----------
let temaPergunta = "Amor e relacionamentos";
const campoPergunta = document.getElementById("campo-pergunta");
const btnPerguntaWhats = document.getElementById("btn-pergunta-whats");
function atualizarPergunta() {
  const texto = campoPergunta.value.trim();
  let msg = `Oi, Nanci! Vim pelo seu site e quero uma leitura de baralho cigano. O tema que eu trago é: ${temaPergunta}.`;
  msg += texto ? ` Minha pergunta: "${texto}"` : " Prefiro te contar minha pergunta na conversa.";
  msg += " Pode me passar os detalhes? ✨";
  btnPerguntaWhats.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
}
document.querySelectorAll("#temas-pergunta .tema").forEach(tema => {
  tema.addEventListener("click", () => {
    document.querySelectorAll("#temas-pergunta .tema").forEach(t => t.classList.remove("ativo"));
    tema.classList.add("ativo");
    temaPergunta = tema.dataset.tema;
    atualizarPergunta();
  });
});
campoPergunta.addEventListener("input", atualizarPergunta);
atualizarPergunta();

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

// ---------- bilhete da sorte por signo (inspiração leve, sem tiragem) ----------
const BILHETES = {
  "Áries": [
    "Sua coragem de começar é um presente. Hoje, dê o primeiro passo com o coração leve.",
    "A pressa pode esperar um pouquinho: respire, sorria e confie no seu fogo interior.",
    "Alguém admira a sua energia mais do que você imagina. Continue sendo luz.",
    "Um desejo antigo pede atenção. Escute-o com carinho e siga em frente."
  ],
  "Touro": [
    "A calma que você cultiva floresce ao seu redor. Aproveite um prazer simples hoje.",
    "Seu coração sabe o valor das coisas boas e duradouras. Confie no seu ritmo.",
    "Um abraço, um café, um pôr do sol: a sorte mora nos detalhes que você aprecia.",
    "Você merece descansar sem culpa. Recarregue as energias com o que te faz bem."
  ],
  "Gêmeos": [
    "Uma conversa leve pode abrir uma porta bonita hoje. Fale com o coração aberto.",
    "Sua curiosidade é uma bússola: siga aquela ideia que fez seus olhos brilharem.",
    "Palavras gentis têm força. A sua pode alegrar o dia de alguém — e o seu também.",
    "Mude de ares por um instante: uma caminhada curta pode clarear os pensamentos."
  ],
  "Câncer": [
    "Seu carinho é abrigo para quem você ama. Hoje, permita-se também ser cuidado.",
    "Ouça sua intuição com ternura: ela sussurra coisas bonitas para você.",
    "Uma memória boa pode virar inspiração. Guarde o que aquece e solte o que pesa.",
    "Seu lar interior está em paz quando você se trata com a mesma doçura que oferece."
  ],
  "Leão": [
    "Seu brilho não precisa de permissão. Hoje, compartilhe sua alegria sem medo.",
    "Um elogio sincero pode iluminar seu caminho — aceite-o de coração aberto.",
    "Você nasceu para inspirar. Faça algo que celebre quem você é.",
    "Generosidade combina com você: um gesto seu pode virar o dia de alguém."
  ],
  "Virgem": [
    "Pequenos cuidados de hoje viram grandes colheitas amanhã. Confie no processo.",
    "Você não precisa dar conta de tudo: escolha uma coisa e faça com amor.",
    "Sua atenção aos detalhes é um dom. Alguém percebe — e agradece em silêncio.",
    "Organize um cantinho, respire fundo: a clareza de fora acalma a de dentro."
  ],
  "Libra": [
    "Beleza e harmonia te encontram quando você desacelera para percebê-las.",
    "Uma gentileza sua pode equilibrar o dia de alguém. Espalhe leveza.",
    "Escolha o que traz paz ao seu coração: esse é sempre um bom caminho.",
    "Hoje é um bom dia para cercar-se de pessoas e coisas que te fazem sorrir."
  ],
  "Escorpião": [
    "Sua profundidade é força. Transforme o que sente em algo bonito para você.",
    "Um ciclo se fecha com gratidão e outro se abre com esperança. Confie.",
    "Você enxerga além da superfície — use esse dom também a seu favor, com carinho.",
    "Guardar um segredo bom no coração também é uma forma de celebrar a vida."
  ],
  "Sagitário": [
    "O horizonte te chama: planeje um sonho, mesmo que pequeno, e sorria para ele.",
    "Sua alegria é contagiante. Hoje, ela pode ser exatamente o que alguém precisa.",
    "Aprender algo novo reacende sua chama. Permita-se ser iniciante outra vez.",
    "A sorte acompanha quem caminha com esperança. Siga, leve e confiante."
  ],
  "Capricórnio": [
    "Seu esforço silencioso constrói coisas grandes. Reconheça o quanto já caminhou.",
    "Hoje, permita-se colher um pouco do que plantou. Você merece celebrar.",
    "Paciência e constância são suas aliadas — e os resultados vêm, no tempo certo.",
    "Um descanso merecido também faz parte da subida. Recarregue sem culpa."
  ],
  "Aquário": [
    "Sua maneira única de ver o mundo é um presente. Compartilhe uma ideia hoje.",
    "Amizades verdadeiras são tesouro: mande uma mensagem carinhosa para alguém.",
    "Inovar também é cuidar: um pequeno gesto diferente pode renovar seu dia.",
    "O futuro que você imagina começa com a esperança que você cultiva agora."
  ],
  "Peixes": [
    "Seu coração sensível percebe o que os olhos não veem. Confie nessa doçura.",
    "Sonhar acordado também é se cuidar: reserve um instante para imaginar coisas boas.",
    "Uma música, uma oração, um momento de silêncio podem renovar sua alma hoje.",
    "Sua compaixão abraça o mundo. Não se esqueça de abraçar a si também."
  ]
};
const SIMBOLOS = {
  "Áries": "♈", "Touro": "♉", "Gêmeos": "♊", "Câncer": "♋", "Leão": "♌", "Virgem": "♍",
  "Libra": "♎", "Escorpião": "♏", "Sagitário": "♐", "Capricórnio": "♑", "Aquário": "♒", "Peixes": "♓"
};
const bilhetinho = document.getElementById("bilhetinho");
const bilhetinhoSigno = document.getElementById("bilhetinho-signo");
const bilhetinhoTexto = document.getElementById("bilhetinho-texto");
const bilhetinhoBotoes = document.getElementById("bilhetinho-botoes");
const btnOutroBilhete = document.getElementById("btn-outro-bilhete");
const btnBilheteWhats = document.getElementById("btn-bilhete-whats");
let signoAtual = null;
let ultimoBilhete = -1;

function tirarBilhete(signo) {
  const frases = BILHETES[signo];
  let indice;
  do { indice = Math.floor(Math.random() * frases.length); }
  while (frases.length > 1 && indice === ultimoBilhete && signo === signoAtual);
  signoAtual = signo;
  ultimoBilhete = indice;
  const frase = frases[indice];
  bilhetinhoSigno.textContent = `${SIMBOLOS[signo]} bilhete da sorte · ${signo} ${SIMBOLOS[signo]}`;
  bilhetinhoTexto.textContent = `“${frase}”`;
  const msg = `Oi, Nanci! Tirei um bilhete da sorte no seu site ✨ Sou de ${signo} e o meu bilhete dizia: "${frase}" Fiquei com vontade de fazer uma leitura de verdade com você. Pode me passar os detalhes?`;
  btnBilheteWhats.href = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  bilhetinhoBotoes.hidden = false;
  bilhetinho.classList.remove("abrindo");
  void bilhetinho.offsetWidth; // reinicia a animação de abrir
  bilhetinho.classList.add("abrindo");
}
document.querySelectorAll("#signos .signo").forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelectorAll("#signos .signo").forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    tirarBilhete(botao.dataset.signo);
  });
});
btnOutroBilhete.addEventListener("click", () => { if (signoAtual) tirarBilhete(signoAtual); });
