// ============================================
// 1. DARK MODE
// ============================================

// Find the button in HTML
const darkModeBtn = document.getElementById('darkModeBtn');

// What happens when the button is clicked?
darkModeBtn.addEventListener('click', function() {

    // Add or remove "dark" class from body
    document.body.classList.toggle('dark');

    // Change button text
    if (document.body.classList.contains('dark')) {
        darkModeBtn.textContent = '☀️ Light Mode';
    } else {
        darkModeBtn.textContent = '🌙 Dark Mode';
    }
});


// ============================================
// 2. COUNTDOWN TIMER
// ============================================

// Set your internship end date here (YEAR, MONTH-1, DAY)
// Note: Months start from 0 in JavaScript!
// January=0, February=1 ... July=6, August=7
const internshipEnd = new Date(2026, 7, 10); // August 10, 2026

function updateCountdown() {

    // Get current time
    const now = new Date();

    // Calculate the difference in milliseconds
    const diff = internshipEnd - now;

    // If time is up
    if (diff <= 0) {
        document.getElementById('days').textContent    = '00';
        document.getElementById('hours').textContent   = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return; // Stop the function
    }

    // Convert milliseconds to days / hours / minutes / seconds
    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    // Update the boxes in HTML
    // padStart(2,'0') → shows single digit numbers as "05"
    document.getElementById('days').textContent    = String(days).padStart(2, '0');
    document.getElementById('hours').textContent   = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Run once immediately when page loads
updateCountdown();

// Then update every 1 second (1000 milliseconds = 1 second)
setInterval(updateCountdown, 1000);
