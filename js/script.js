// ==================================================
// AUTOMATIC FOOTER YEAR
// ==================================================

// Get the current year
const currentYear = new Date().getFullYear();

// Find the year element
const yearElement = document.getElementById("year");

// Display the current year if the element exists
if (yearElement) {
    yearElement.textContent = currentYear;
}


// ==================================================
// MOBILE NAVIGATION
// ==================================================

// Select the menu button
const navToggle = document.querySelector(".nav-toggle");

// Select the navigation links container
const navLinks = document.getElementById("main-nav-links");

// Check that both navigation elements exist
if (navToggle && navLinks) {

    // Open or close the navigation when the button is clicked
    navToggle.addEventListener("click", function() {

        // Toggle the active class
        navLinks.classList.toggle("active");

        // Check whether the menu is currently open
        const isOpen = navLinks.classList.contains("active");

        // Update the accessibility state
        navToggle.setAttribute("aria-expanded", String(isOpen));

    });


    // Close the menu after a navigation link is clicked
    const navigationLinks = navLinks.querySelectorAll("a");

    navigationLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navLinks.classList.remove("active");

            navToggle.setAttribute("aria-expanded", "false");

        });

    });


    // Close the menu when the Escape key is pressed
    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            navToggle.setAttribute("aria-expanded", "false");

        }

    });

}


// ==================================================
// FAQ INTERACTIVITY
// ==================================================

// Select all FAQ buttons
const faqButtons = document.querySelectorAll(".faq-question");

// Loop through every FAQ button
faqButtons.forEach(function(button) {

    // Listen for clicks on each FAQ button
    button.addEventListener("click", function() {

        // Get the ID of the answer connected to this button
        const answerId = button.getAttribute("aria-controls");

        // Find the matching answer
        const answer = document.getElementById(answerId);

        // Stop if the answer does not exist
        if (!answer) return;

        // Toggle the answer's visibility
        answer.hidden = !answer.hidden;

        // Update the button's accessibility state
        button.setAttribute(
            "aria-expanded",
            String(!answer.hidden)
        );

    });

});