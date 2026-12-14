const titleEl = document.querySelector("#spanGrow");
const descEl = document.querySelector('#pGrow')

if (titleEl && descEl) {
  titleEl.addEventListener("mouseenter", () => {
    descEl.classList.add("is-visible");
  });

  titleEl.addEventListener("mouseleave", () => {
    descEl.classList.remove("is-visible");
  });
}

const slides = [

    {
    image: "./paris.png", // ou o caminho da sua imagem inicial padrão
    title: "Arco do Triunfo. <br />Paris, França",
    description:"Conheça o charme da cidade luz e seus encantos."

    },

  {
    image: './atenas.png',
    title: "Acrópole-Atenas,Grécia",
    description: "Atenas é considerada o berço da civilização moderna."
  },
  {
    image: './berlim.png',
    title: "Portão de Brandenburgo-Berlim Alemanha",
    description: "Berlim é a capital da Alemanha e a sétima cidade mais populosa da Eurpopa."

  },
  {
    image: './roma.png',
    title: "Coliseu, Roma-Itália",
    description: "História, sabores e paixão nas ruas da capital italiana."
  }
]


let currentIndex = 0;

slides.forEach(slide =>{
   const img = new Image();
   img.src = slide.image
})

function renderSlides(index){
  const currentSlide = slides[index]

  document.body.style.backgroundImage =`url("${currentSlide.image}")`;

  if (titleEl) titleEl.innerHTML = currentSlide.title;
  if (descEl) descEl.textContent = currentSlide.description;

}

renderSlides(currentIndex)

setInterval(() => {
  currentIndex++;
  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }
  renderSlides(currentIndex);
}, 5000);