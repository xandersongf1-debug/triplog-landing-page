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
    description:"O Arco do Triunfo é um monumento construído em comemoração às vitórias militares de Napoleão Bonaparte."

    },

  {
    image: './atenas.png',
    title: "Acópole-Atenas,Grécia",
    description: "É a mais conhecida e importante acrópole grega. É uma colina rochosa de topo plano que se ergue a cerca de 165 metros acima do nível da capital da Grécia."
  },
  {
    image: './berlim.png',
    title: "Portão de Brandenburgo-Berlim Alemanha",
    description: "O Portão de Brandemburgo é um monumento do sec. XVIII localizado em Berlim. Foi erguido no local que marcava o início da estrada de Berlim a Brandemburgo."

  },
  {
    image: './roma.png',
    title: "Coliseu, Roma-Itália",
    description: "Coliseu, também conhecido como Anfiteatro Flaviano, é um anfiteatro oval localizado no centro da cidade de Roma, capital da Itália."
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