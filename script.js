
// Welcome message in console
console.log("Welcome to My Responsive Website!");

// Navigation link click effect
const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigation clicked:", link.textContent);
    });
});

// Explore More button
const exploreBtn = document.querySelector(".btn");

exploreBtn.addEventListener("click", function() {
    console.log("Explore More button clicked!");
});
