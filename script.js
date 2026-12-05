
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function() {

  navigation.classList.toggle("open");

  if (navigation.classList.contains("open")) {
    menuToggle.innerHTML = "✕";
  } else {
    menuToggle.innerHTML = "☰";
  }

});

// CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll("#navigation a");

navLinks.forEach(function(link) {

  link.addEventListener("click", function() {
    navigation.classList.remove("open");
    menuToggle.innerHTML = "☰";
  });

});

// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
  new Date().getFullYear();


// CONTACT FORM WITH WHATSAPP

document.getElementById("contact-form")
.addEventListener("submit", function(event) {

  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const category = document.getElementById("category").value;
  const message = document.getElementById("message").value;

  const whatsappNumber = "2347047034534";

  const whatsappMessage =
    "Hello Crown & Needle Fashion Designer!" +
    "\n\nName: " + name +
    "\nEmail: " + email +
    "\nClothing Category: " + category +
    "\nOutfit Description: " + message;

  const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(whatsappMessage);

  document.getElementById("form-message").textContent =
    "Opening WhatsApp...";

  window.open(whatsappURL, "_blank");

});

// PORTFOLIO CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const category = button.dataset.filter;

    portfolioItems.forEach(item => {

      const itemCategory = item.dataset.category;

      if (category === "all" || category === itemCategory) {
        item.classList.remove("hidden");
      } else {
        item.classList.add("hidden");
      }

    });

  });

});


// PORTFOLIO IMAGE VIEWER

const modal = document.getElementById("image-modal");
const modalImage = document.getElementById("modal-image");
const modalCaption = document.getElementById("modal-caption");
const closeModal = document.getElementById("modal-close");
const previousImage = document.getElementById("modal-prev");
const nextImage = document.getElementById("modal-next");

let currentImages = [];
let currentImageIndex = 0;

function openPortfolioImage(index) {

  currentImages = Array.from(portfolioItems)
    .filter(item => !item.classList.contains("hidden"));

  currentImageIndex = index;

  showPortfolioImage();

  modal.classList.add("show");
  document.body.style.overflow = "hidden";

}

function showPortfolioImage() {

  if (!currentImages.length) return;

  const item = currentImages[currentImageIndex];
  const image = item.querySelector("img");
  const title = item.querySelector("h3");

  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modalCaption.textContent = title.textContent;

}

portfolioItems.forEach(item => {

  item.querySelector(".view-image")
    .addEventListener("click", () => {

      const visibleItems = Array.from(portfolioItems)
        .filter(card => !card.classList.contains("hidden"));

      const index = visibleItems.indexOf(item);

      openPortfolioImage(index);

    });

});

function closePortfolioViewer() {

  modal.classList.remove("show");
  document.body.style.overflow = "";

}

closeModal.addEventListener("click", closePortfolioViewer);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closePortfolioViewer();
  }
});

nextImage.addEventListener("click", () => {

  currentImageIndex =
    (currentImageIndex + 1) % currentImages.length;

  showPortfolioImage();

});

previousImage.addEventListener("click", () => {

  currentImageIndex =
    (currentImageIndex - 1 + currentImages.length)
    % currentImages.length;

  showPortfolioImage();

});

document.addEventListener("keydown", event => {

  if (!modal.classList.contains("show")) return;

  if (event.key === "Escape") {
    closePortfolioViewer();
  }

  if (event.key === "ArrowRight") {
    nextImage.click();
  }

  if (event.key === "ArrowLeft") {
    previousImage.click();
  }

});
