document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Animation for Cards
    const cards = document.querySelectorAll('.card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

    // 2. Form Submission & Success Animation
    const form = document.getElementById('consultationForm');
    const formContent = document.getElementById('formContent');
    const successMessage = document.getElementById('successMessage');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Loading state
        submitBtn.innerHTML = 'Sending...';
        submitBtn.style.opacity = '0.7';
        submitBtn.style.pointerEvents = 'none';

        // Simulate API call
        setTimeout(() => {
            formContent.classList.add('hidden');
            successMessage.classList.add('visible');
            
            // Reset button (though form is hidden)
            submitBtn.innerHTML = 'Request consultation';
            submitBtn.style.opacity = '1';
            submitBtn.style.pointerEvents = 'auto';
        }, 1200);
    });
});
