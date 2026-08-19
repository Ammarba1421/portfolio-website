// Dark / Light Theme Toggle
const themeToggleBtn = document.getElementById('theme-toggle');
const bodyElement = document.body;

// Check for saved theme preference in localStorage
const savedTheme = localStorage.getItem('theme') || 'dark-theme';
bodyElement.className = savedTheme;

themeToggleBtn.addEventListener('click', () => {
    if (bodyElement.classList.contains('dark-theme')) {
        bodyElement.classList.remove('dark-theme');
        bodyElement.classList.add('light-theme');
        localStorage.setItem('theme', 'light-theme');
    } else {
        bodyElement.classList.remove('light-theme');
        bodyElement.classList.add('dark-theme');
        localStorage.setItem('theme', 'dark-theme');
    }
});

// Interactive Timeline: Toggle Role Details
function toggleDetails(element) {
    // Check if the clicked item is already active
    const isActive = element.classList.contains('active');
    
    // Close all other timeline items first (optional, for accordion effect)
    document.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle active class on clicked element
    if (!isActive) {
        element.classList.add('active');
    }
}

// Fade-in Elements on Scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select sections and cards to observe
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll(
        '.about-text-card, .stat-item, .timeline-item, .education-card, .skill-tag, .cert-card, .contact-card'
    );
    
    fadeElements.forEach(el => {
        el.classList.add('scroll-fade');
        observer.observe(el);
    });
});
