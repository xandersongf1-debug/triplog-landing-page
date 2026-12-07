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
    image: '../atenas.png',
    title: "Acópole-Atenas,Grécia",
    description: "É a mais conhecida e importante acrópole grega. É uma colina rochosa de topo plano que se ergue a cerca de 165 metros acima do nível da cidade, em Atenas, capital da Grécia. Também é conhecida como Cecropia em homenagem ao lendário homem-cobra, C"
  },
  {
    image: '../berlim.png',
    title: "Portão de Brandenburgo-Berlim Alemanha",
    description: "O Portão de Brandemburgo é um monumento neoclássico do século XVIII localizado em Berlim. Um dos marcos mais conhecidos da Alemanha, foi erguido no local de um antigo portão que marcava o início da estrada de Berlim a Brandenburg an der Havel, antiga capital do Margraviato de Brandemburgo."

  },
  {
    image: '../roma.png',
    title: "Coliseu, Roma-Itália",
    description: "Coliseu, também conhecido como Anfiteatro Flaviano, é um anfiteatro oval localizado no centro da cidade de Roma, capital da Itália. Construído com tijolos revestidos de argamassa e areia, e originalmente cobertos com travertino é o maior anfiteatro já construído e está situado a leste do Fórum Romano."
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