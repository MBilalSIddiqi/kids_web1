document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Playful bounce effect for all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.1) rotate(' + (Math.random() * 4 - 2) + 'deg)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Simple Form Submission Playfulness
    const contactForm = document.getElementById('playfulContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending Magic... ✨';
            btn.style.backgroundColor = '#FFE66D';
            btn.style.color = '#1A535C';
            btn.disabled = true;

            setTimeout(() => {
                alert('Whoosh! Your message has been sent to our fun factory! 🎈');
                contactForm.reset();
                btn.innerText = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                btn.disabled = false;
            }, 1500);
        });
    }
});
