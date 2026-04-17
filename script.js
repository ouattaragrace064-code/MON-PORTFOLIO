// === 1. DÉFILEMENT FLUIDE POUR LA NAVIGATION ===
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// === 2. ANIMATION D'APPARITION DES CARTES ===
const cards = document.querySelectorAll('.card, .section-title');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(15px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(card);
});

// === 3. COPIE DE L'EMAIL AVEC NOTIFICATION ===
function copierEmail() {
    const email = "ouattaragrace064@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        const toast = document.getElementById("toast-notification");
        toast.classList.add("show");
        setTimeout(() => {
            toast.classList.remove("show");
        }, 2000);
    });
}