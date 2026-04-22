// SCROLL BUTTON
function scrollToProject() {
  document.getElementById("project").scrollIntoView({
    behavior: "smooth",
  });
}

// INTERAKSI CARD
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});

// TYPING NAMA
const nameText = "Kanz Farras N.";
let index = 0;

function typeName() {
  if (index < nameText.length) {
    document.getElementById("typing-name").textContent +=
      nameText.charAt(index);
    index++;
    setTimeout(typeName, 90);
  }
}

typeName();
