// ==================== AUTOMATIC FOOTER YEAR ====================

// Get the current year
const currentYear = new Date().getFullYear();

// Find the year element in the HTML
const yearElement = document.getElementById("year");

// Display the current year
yearElement.textContent = currentYear;