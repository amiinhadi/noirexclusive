const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const revealItems = document.querySelectorAll(".reveal");
const editionButtons = document.querySelectorAll("[data-edition]");
const form = document.querySelector("[data-form]");
const formStatus = document.querySelector("[data-form-status]");

const editions = {
  classic: {
    label: "50 ml extrait",
    title: "Classic Black",
    copy: "A mirrored black bottle with brushed gold hardware, boxed in a rigid case with a satin pull.",
    cta: "Reserve Classic"
  },
  gold: {
    label: "50 ml numbered edition",
    title: "Gold Lacquer",
    copy: "A hand-finished gold lacquer cap, engraved plate, and display case for collectors.",
    cta: "Reserve Gold"
  },
  travel: {
    label: "3 x 10 ml extrait",
    title: "Travel Atelier",
    copy: "Three refillable atomizers in a slim black sleeve for dinners, weekends, and carry-on rituals.",
    cta: "Reserve Travel"
  }
};

const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
};

navToggle.addEventListener("click", () => {
  const isOpen = document.body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => revealObserver.observe(item));

editionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = editions[button.dataset.edition];

    editionButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    document.querySelector("[data-edition-label]").textContent = selected.label;
    document.querySelector("[data-edition-title]").textContent = selected.title;
    document.querySelector("[data-edition-copy]").textContent = selected.copy;
    document.querySelector("[data-edition-cta]").textContent = selected.cta;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = new FormData(form).get("email");
  formStatus.textContent = `Reservation noted for ${email}.`;
  form.reset();
});

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });
