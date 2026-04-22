// 1. Sticky Navbar & Scroll Effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#000000';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        navbar.style.padding = '15px 8%';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.8)';
        navbar.style.padding = '20px 8%';
    }
});

// 2. Mobile Menu Toggle (Jodi icon add kora thake)
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        // Burger Animation (Optional)
        menuToggle.classList.toggle('toggle-icon');
    });
}

// 3. Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70, // Navbar height adjust
                behavior: 'smooth'
            });
        }

        // Mobile menu bondho kora click korar por
        if (navLinks.classList.contains('nav-active')) {
            navLinks.classList.remove('nav-active');
        }
    });
});

// 4. Reveal Animation on Scroll (Basic Implementation)
const revealElements = document.querySelectorAll('.portfolio-item, .service-item');

const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = revealElements[i].getBoundingClientRect().top;
        let elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            revealElements[i].style.opacity = '1';
            revealElements[i].style.transform = 'translateY(0)';
            revealElements[i].style.transition = '0.7s ease-out';
        }
    }
};

window.addEventListener('scroll', revealOnScroll);

// Initial call to check visibility on load
revealOnScroll();

// 5. Contact Button Simple Interaction
const contactBtn = document.querySelector('.contact-btn');
if (contactBtn) {
    contactBtn.addEventListener('click', (e) => {
        console.log("Contact section-e scroll hochche...");
    });
}