// Preloader Logic
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    
    // Ensure the animation plays for at least 3.5 seconds
    setTimeout(() => {
        preloader.classList.add('preloader-hidden');
        
        // Remove from DOM after fade transition
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1000);
    }, 3500);
});

// Hero Time & Quote Logic
function updateHeroClock() {
    const timeDisplay = document.getElementById('current-time');
    if (!timeDisplay) return;

    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    const s = String(now.getSeconds()).padStart(2, '0');
    timeDisplay.textContent = `${h}:${m}:${s}`;
}
setInterval(updateHeroClock, 1000);
updateHeroClock();

// Nav Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.querySelector('i').classList.add('fa-bars');
        hamburger.querySelector('i').classList.remove('fa-times');
    });
});

// Scroll Reveal Animation (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-up').forEach(el => {
    observer.observe(el);
});

// Form Submission & WhatsApp Integration
const form = document.getElementById('gymForm');
const formFeedback = document.getElementById('formFeedback');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get input values
    const fullName = document.getElementById('fullName').value.trim();
    const age = document.getElementById('age').value.trim();
    const gender = document.getElementById('gender').value;
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const goal = document.getElementById('goal').value;
    const timing = document.getElementById('timing').value;
    const notes = document.getElementById('notes').value.trim();

    // Basic Validation check
    if (!fullName || !age || !gender || !phone || !email || !goal || !timing) {
        formFeedback.textContent = "Please fill in all required fields.";
        formFeedback.className = "form-feedback error";
        return;
    }

    // Format WhatsApp Message
    const targetPhone = "918903252764"; // Contact number provided by user
    
    let message = `*🌟 New Registration: IDEAL Fitness 🌟*%0A%0A`;
    message += `*Full Name:* ${fullName}%0A`;
    message += `*Age:* ${age}%0A`;
    message += `*Gender:* ${gender}%0A`;
    message += `*Phone Number:* ${phone}%0A`;
    message += `*Email Address:* ${email}%0A`;
    message += `*Fitness Goal:* ${goal}%0A`;
    message += `*Preferred Timing:* ${timing}%0A`;
    
    if(notes) {
        message += `*Message / Notes:* ${notes}%0A`;
    }

    // Open WhatsApp link
    const whatsappLink = `https://wa.me/${targetPhone}?text=${message}`;
    
    // Provide user feedback
    formFeedback.textContent = "Redirecting to WhatsApp...";
    formFeedback.className = "form-feedback success";
    
    // Open in new tab
    window.open(whatsappLink, "_blank");

    // Reset Form Optionally
    setTimeout(() => {
        form.reset();
        formFeedback.style.display = "none";
    }, 3000);
});
