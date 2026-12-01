console.log("Portfolio JS is working");

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach((card) => {
      const category = card.dataset.category;

      if (filter === "all" || filter === category) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

const modal = document.querySelector("#projectModal");
const modalImage = document.querySelector("#modalImage");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalDescription = document.querySelector("#modalDescription");
const modalClose = document.querySelector(".modal-close");

projectCards.forEach(card => {

    card.addEventListener("click", () => {

        const image = card.querySelector("img");
        const title = card.querySelector("h2");
        const category = card.querySelector("span");

        modalImage.src = image.src;
        modalImage.alt = image.alt;
        modalTitle.textContent = title.textContent;
        modalCategory.textContent = category.textContent;

        modalDescription.textContent =
            projectDescriptions[title.textContent.trim()];

        modal.showModal();

    });

});

modalClose.addEventListener("click", () => {
    modal.close();
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.close();
    }
});

const projectDescriptions = {
    "Urban Campaign":
        "An outdoor advertising concept combining bold typography and urban architecture.",

    "Identity System":
        "A complete visual identity concept focused on consistency and brand recognition.",

    "Digital Experience":
        "A modern website concept focused on usability and responsive design.",

    "Beyond Ordinary":
        "An experimental advertising campaign exploring unconventional visual communication.",

    "New Perspective":
        "A premium packaging concept combining minimalism and distinctive typography.",

    "Future Interface":
        "A digital platform concept designed around intuitive navigation and accessibility."
};