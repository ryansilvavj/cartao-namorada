const phrases = [
  {text: "Você é minha melhor escolha todos os dias.", author: "— Eu"},
  {text: "Com você, os pequenos momentos viram memórias perfeitas.", author: "— Seu amor"},
  {text: "Seu sorriso ilumina até os meus dias mais nublados.", author: "— Sempre seu"},
  {text: "Obrigada por ser meu porto seguro.", author: "— Quem te ama"},
  {text: "Amar você é aprender o que é casa.", author: "— Para sempre"},
  {text: "Eu escolho você, hoje e todos os amanhãs.", author: "— Com carinho"},
  {text: "Cada dia ao seu lado é o meu melhor dia.", author: "— Seu parceiro"}
];

let index = 0;

const phraseEl = document.getElementById('phrase');
const authorEl = document.getElementById('author');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const randBtn = document.getElementById('randBtn');
const addBtn = document.getElementById('addBtn');
const newPhraseInput = document.getElementById('newPhraseInput');
const newAuthorInput = document.getElementById('newAuthorInput');
const printBtn = document.getElementById('printBtn');

function render() {
  const p = phrases[index];
  phraseEl.textContent = p?.text || "";
  authorEl.textContent = p?.author || "";
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % phrases.length;
  render();
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + phrases.length) % phrases.length;
  render();
});

randBtn.addEventListener('click', () => {
  index = Math.floor(Math.random() * phrases.length);
  render();
});

addBtn.addEventListener('click', () => {
  const text = newPhraseInput.value.trim();
  const author = newAuthorInput.value.trim() || "— Você";
  if (!text) {
    alert("Escreva uma frase primeiro.");
    return;
  }
  phrases.push({text, author});
  newPhraseInput.value = "";
  newAuthorInput.value = "";
  index = phrases.length - 1;
  render();
});

// Imprimir / salvar em PDF
printBtn.addEventListener('click', () => {
  // Você pode ajustar a janela de impressão (margens) pelo navegador.
  window.print();
});

// Inicializa
render();
