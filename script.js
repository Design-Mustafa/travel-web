document.addEventListener('DOMContentLoaded', function () {
    console.log("Jadoo website loaded successfully!");

    // Example: Add a simple active class toggle to service cards on click
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('click', () => {
            // First, remove active class from all cards
            serviceCards.forEach(c => c.classList.remove('active'));
            // Then, add it to the clicked card
            card.classList.add('active');
        });
    });
});