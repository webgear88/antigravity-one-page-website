// Initialize Lucide icons
lucide.createIcons();

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission handler
const leadForm = document.getElementById('lead-form');
if (leadForm) {
    leadForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Show success state
        const originalContent = this.innerHTML;
        this.innerHTML = `
            <div style="text-align: center; padding: 2rem;">
                <div style="color: #2563eb; margin-bottom: 1rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h3>Request Sent!</h3>
                <p>We'll get back to you within 24 hours to start your project.</p>
                <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 1.5rem;">Send Another</button>
            </div>
        `;
    });
}

// Reveal animations on scroll
const reveal = () => {
    const cards = document.querySelectorAll('.feature-card, .pricing-card');
    cards.forEach(card => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        const revealTop = card.getBoundingClientRect().top;
        
        if (revealTop < windowHeight - revealPoint) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
};

// Initial setup for reveal animations
document.querySelectorAll('.feature-card, .pricing-card').forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
});

window.addEventListener('scroll', reveal);
// Run once on load
reveal();
