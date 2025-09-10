document.addEventListener('DOMContentLoaded', function() {
    
    // Animation de la barre de progression
    function animateProgressBar() {
        const progressBar = document.querySelector('.progress-fill');
        if (progressBar) {
            setTimeout(() => {
                progressBar.style.width = '100%';
            }, 500);
        }
    }
    
    // Animation des cartes
    function animateCards() {
        const cards = document.querySelectorAll('.transfer-progress-card, .details-card, .participant-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in');
            }, 100 * index);
        });
    }
    
    animateProgressBar();
    animateCards();
    
    console.log('Site ING Bank chargé avec succès!');
});