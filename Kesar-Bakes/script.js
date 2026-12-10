// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MOBILE MENU AFTER CLICKING

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// PRODUCT ORDER BUTTONS

const orderButtons = document.querySelectorAll(".order-btn");

const productSelect = document.getElementById("product");

orderButtons.forEach(button => {

    button.addEventListener("click", function () {

        const product = this.dataset.product;

        productSelect.value = product;

        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// ORDER FORM VALIDATION

const orderForm = document.getElementById("orderForm");

const formMessage = document.getElementById("formMessage");

orderForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const product = productSelect.value;

    if (name.length < 2) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid name.";

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please enter a valid 10-digit phone number.";

        return;

    }

    if (!product) {

        formMessage.style.color = "red";

        formMessage.textContent = "Please select a product.";

        return;

    }

    formMessage.style.color = "#5C8D4F";

    formMessage.textContent =
        "Thank you, " + name +
        "! Your enquiry has been validated successfully.";

    orderForm.reset();

});