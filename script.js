// Handle static registration form submission
const form = document.getElementById("registration-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("full-name").value.trim();
  const track = document.getElementById("track").selectedOptions[0].text;

  formMessage.textContent = `Thank you, ${name}! Your seat for InnoTech 2025 (${track}) has been recorded.`;
  form.reset();
});

// Highlight active navigation link while scrolling
const sections = document.querySelectorAll("section[role='region']");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentId = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
});
