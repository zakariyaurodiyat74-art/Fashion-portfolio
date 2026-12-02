
// ============================
// MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    const isOpen = navLinks.classList.contains("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ============================
// FASHION CATEGORY FILTER
// ============================

const filterButtons = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryItems.forEach(function(item) {

            const category = item.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === category
            ) {

                item.classList.remove("hide");

            } else {

                item.classList.add("hide");

            }

        });

    });

});


// ============================
// AUTOMATIC COPYRIGHT YEAR
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ============================
// WHATSAPP ORDER ENQUIRY
// ============================

// Replace with your real WhatsApp number.
// Example: 2348012345678

const whatsappNumber = "234XXXXXXXXXX";

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const category = document.getElementById("customerCategory").value;

    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !email || !category || !message) {

        alert("Please complete all the fields.");

        return;

    }

    const whatsappMessage =

        `Hello Crown & Needle Fashion Designer!

My name is ${name}.

My email is ${email}.

I am interested in: ${category}

My design request:
${message}

I would like to make an enquiry. Thank you!`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");

});
