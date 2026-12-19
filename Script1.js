function startNow() {
  window.location.href = "contact1.html";
}

function toggleMenu() {
  try {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
      navLinks.classList.toggle('active');
      console.log('Menu toggled:', navLinks.classList.contains('active') ? 'Open' : 'Closed');
    } else {
      console.error('Error: .nav-links element not found');
    }
  } catch (error) {
    console.error('Error in toggleMenu:', error);
  }
}

// Webvoro visitor analytics
fetch("/.netlify/functions/track", {
  method: "POST"
}).catch(error => {
  console.error("Analytics request failed:", error);
});
