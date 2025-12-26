/* ================= TEXTO ================= */

const frases = [
  '<span class="frete">FRETE GRÁTIS</span> a partir de <span class="valor">R$150,00</span> em compras.',
  'Aqui você se veste sempre com <span class="frete">ESTILO</span> e <span class="frete">ELEGÂCIA</span>.'
];

let indexTexto = 0;
const elemento = document.getElementById("texto");

// primeira frase
elemento.innerHTML = frases[indexTexto];

setInterval(() => {
  elemento.style.opacity = 0;

  setTimeout(() => {
    indexTexto = (indexTexto + 1) % frases.length;
    elemento.innerHTML = frases[indexTexto];
    elemento.style.opacity = 1;
  }, 700);

}, 7000);


/* ================= IMAGENS ================= */

const imagens = [
  "imagem/mulher.png",           // 0
  "imagem/foto-riachuelo.avif",  // 1 → FEMININO
  "imagem/foto3.jpg"             // 2
];

let indexImagem = 0;
const foto = document.getElementById("foto");

// próxima
document.getElementById("next").onclick = () => {
  indexImagem = (indexImagem + 1) % imagens.length;
  foto.src = imagens[indexImagem];
};

// anterior
document.getElementById("prev").onclick = () => {
  indexImagem = (indexImagem - 1 + imagens.length) % imagens.length;
  foto.src = imagens[indexImagem];
};

// clique na imagem (vai para feminino.html)
foto.addEventListener("click", () => {
  if (indexImagem === 1) {
    window.location.href = "feminino.html";
  }
});
