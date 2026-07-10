// ========================================
// EduTech Academy - Main JavaScript File
// ========================================

/**
 * Display current time in an alert
 * Called when user clicks "Show Current Time" button
 */
function showTime() {
    const now = new Date();
    const currentTime = now.toLocaleTimeString();
    alert("Current Time: " + currentTime);
}

// Optional: Add smooth scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    console.log('EduTech Academy - Website Loaded Successfully');
});
