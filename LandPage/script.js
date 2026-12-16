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
    image: "./salvador.png", // ou o caminho da sua imagem inicial padrão
    title: "Praia da Barra <br />Salvador, BA",
    description:"Mar e céu azuis pra relaxar."

    },

  {
    image: '../carolina.png',
    title: "Poço Azul-Carolina,MA",
    description: "Aventura,trilhas e belas paisagens."
  },
  {
    image: './pipa.png',
    title: "Praia do Amor, Pipa,RN",
    description: "Uma experiencia única."

  },
  {
    image: './rio.png',
    title: "Praia do Leblon-Rio de Janeiro, RJ",
    description: "Sol, mar e muita diversão nessas areias."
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


const searchIcon = document.querySelector("#search");
const header = document.querySelector("header"); // ou o container onde você quer exibir

searchIcon.addEventListener("click", () => {
  // Evita abrir duas caixas se já estiver visível
  if (document.querySelector("#searchBox")) return;

  // 1. Cria a caixa (Box Model) que vai agrupar input + botões
  const searchBox = document.createElement("div");
  searchBox.id = "searchBox";
  searchBox.classList.add("search-box");

  // 2. Cria o campo de texto
  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.id = "searchInput";
  searchInput.placeholder = "Digite um destino...";
  searchInput.classList.add("search-input");

  // 3. Cria o botão OK / Buscar
  const okBtn = document.createElement("button");
  okBtn.type = "button";
  okBtn.textContent = "OK";
  okBtn.classList.add("search-btn", "btn-ok");

  // 4. Cria o botão Cancelar
  const cancelBtn = document.createElement("button");
  cancelBtn.type = "button";
  cancelBtn.textContent = "Cancelar";
  cancelBtn.classList.add("search-btn", "btn-cancel");

  // Função para executar a busca
  function executarBusca() {
    const termo = searchInput.value.trim();
    if (!termo) {
      searchInput.focus();
      return;
    }
    console.log("Buscando destino:", termo);
    // Aqui entra sua lógica de filtrar/buscar destinos depois
  }

  // Eventos dos botões e da tecla Enter/Escape
  okBtn.addEventListener("click", executarBusca);

  cancelBtn.addEventListener("click", () => {
    searchBox.remove();
  });

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") executarBusca();
    if (e.key === "Escape") searchBox.remove();
  });

  // Monta tudo dentro da caixa e insere no header
  searchBox.append(searchInput, okBtn, cancelBtn);
  header.appendChild(searchBox);
  searchInput.focus();
});


const menuList = document.querySelector('#menuList') 
const boxIcons = document.querySelector(".boxIcons");
 const myUl = document.createElement('ul');

 myUl.classList.add('ulList')
  myUl.innerHTML = `
            <li class="ulLink"><a href="#">Destinos</a></li>
            <li class="ulLink"><a href="#">Pacotes</a></li>
            <li class="ulLink"><a href="#">Informações</a></li>
            <li class="ulLink"><a href="#">Blog</a></li>`



boxIcons.appendChild(myUl);

menuList.addEventListener("click", (event) => {
  event.stopPropagation();
  myUl.classList.toggle("ativo");
});

myUl.addEventListener("click", (event) => {
  event.stopPropagation();
});

document.addEventListener("click", () => {
  myUl.classList.remove("ativo");
});