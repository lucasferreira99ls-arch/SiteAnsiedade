const curiosidades = [
  {
    title: "Você sabia?",
    text: "A ansiedade em pequenas doses pode ser positiva, pois ajuda a manter o foco e a produtividade."
  },
  {
    title: "Insight",
    text: "O Brasil é um dos países com maior índice de transtornos de ansiedade no mundo, segundo a OMS."
  },
  {
    title: "Fato",
    text: "Exercícios físicos liberam endorfina, que ajuda a reduzir sintomas de ansiedade naturalmente."
  },
  {
    title: "Descoberta",
    text: "Dormir bem é essencial: noites mal dormidas aumentam os níveis de ansiedade no dia seguinte."
  }
];

function renderCuriosidades() {

  const container = document.querySelector("#curiosidades .row");

  if (!container) return;

  container.innerHTML = "";

  curiosidades.forEach((c, index) => {

    const cardHTML = `
      <div class="col-md-6 col-lg-3">
        <div class="card h-100 shadow-sm curiosidade${index + 1}">
          <div class="card-body text-center">
            <div class="mb-3">
              <span style="font-size:2rem;">🌿</span>
            </div>
            <h5 class="card-title">${c.title}</h5>
            <p class="card-text">${c.text}</p>
          </div>
        </div>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", cardHTML);
  });

  const cards = document.querySelectorAll("#curiosidades .card");

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.2
  });

  cards.forEach(card => observer.observe(card));
}

document.addEventListener("DOMContentLoaded", () => {

  renderCuriosidades();

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

      navMenu.classList.remove("active");

    });

  });

});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {

    backToTop.style.display = "block";

  } else {

    backToTop.style.display = "none";

  }

});

backToTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});