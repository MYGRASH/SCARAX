// Functionality to toggle mobile navigation menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

// Event listener for the menu icon click
menuToggle.addEventListener('click', () => {
    // Toggles the 'active' class on the navigation links list
    navLinks.classList.toggle('active');

    // Optionally change the menu icon (e.g., from bars to times 'X' on open)
    const icon = menuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when a link is clicked
navLinks.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Modal ko control karne ka code
const modal = document.getElementById("joinModal");
const closeBtn = document.querySelector(".close-btn");

// Navigation ke "Join Us" link par click karne par popup khulega
document.querySelector('a[href="#join"]').addEventListener("click", function(e) {
    e.preventDefault(); // Page ko scroll hone se rokne ke liye
    modal.style.display = "flex"; // Popup dikhane ke liye
});

// 'X' button par click karne se popup band hoga
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Popup ke bahar click karne se bhi band ho jayega
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

const slides = document.querySelectorAll(".hero-slider img");

let currentSlide = 0;

setInterval(() => {

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");

}, 5000);