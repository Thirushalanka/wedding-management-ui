document.addEventListener("DOMContentLoaded", function() {
    // 1. Select all elements that should animate on scroll
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');

    // 2. Set up the Intersection Observer
    const observerOptions = {
        root: null, // use the viewport
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            // If the element is in view
            if (entry.isIntersecting) {
                // Add the 'active' class to fire the CSS animation
                entry.target.classList.add('active');
                
                // Stop observing the element so the animation only happens once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 3. Tell the observer to watch every selected element
    revealElements.forEach(el => {
        scrollObserver.observe(el);
    });
});