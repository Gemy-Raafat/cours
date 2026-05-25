// ============ DOM ELEMENTS ============
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const backToTop = document.getElementById('backToTop');
const contactForm = document.getElementById('contactForm');
const successModal = document.getElementById('successModal');
const typingText = document.getElementById('typingText');

// ============ WHATSAPP CONFIG ============
const WHATSAPP_NUMBER = '201022780435'; // رقم المهندس جمال

// ============ NAVBAR SCROLL ============
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    
    updateActiveNavLink();
    animateSkillBars();
    animateStats();
});

// ============ HAMBURGER MENU ============
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ============ ACTIVE NAV LINK ============
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        
        if (link) {
            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
}

// ============ BACK TO TOP ============
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============ TYPING EFFECT ============
const phrases = [
    'مدرب IT & تكنولوجيا المعلومات 💻',
    'خبير شبكات و Network Security 🔒',
    'مطور Frontend محترف 🎨',
    'متخصص علوم الحاسب 🧠',
    'بحول المبتدئين لمحترفين! 🚀'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 500;
    }
    
    setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// ============ ANIMATE STATS ============
let statsAnimated = false;

function animateStats() {
    const statsSection = document.querySelector('.hero-stats');
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible && !statsAnimated) {
        statsAnimated = true;
        document.querySelectorAll('.stat-number').forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const counter = setInterval(() => {
                current += step;
                if (current >= target) {
                    current = target;
                    clearInterval(counter);
                }
                stat.textContent = Math.floor(current);
            }, 16);
        });
    }
}

// ============ ANIMATE SKILL BARS ============
let skillsAnimated = false;

function animateSkillBars() {
    const skillsSection = document.querySelector('.skills');
    if (!skillsSection) return;
    
    const rect = skillsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100;
    
    if (isVisible && !skillsAnimated) {
        skillsAnimated = true;
        document.querySelectorAll('.skill-progress').forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            setTimeout(() => {
                bar.style.width = progress + '%';
            }, 300);
        });
    }
}

// ============ TESTIMONIALS SLIDER ============
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
}

function nextSlide() {
    const next = (currentSlide + 1) % testimonialCards.length;
    showSlide(next);
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

startAutoSlide();

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        stopAutoSlide();
        showSlide(parseInt(dot.getAttribute('data-index')));
        startAutoSlide();
    });
});

// ============ WHATSAPP CONTACT FORM ============
let pendingWhatsAppURL = '';

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name) {
        shakeInput('name');
        return;
    }
    if (!phone) {
        shakeInput('phone');
        return;
    }
    if (!subject) {
        shakeInput('subject');
        return;
    }
    if (!message) {
        shakeInput('message');
        return;
    }
    
    // Phone validation (Egyptian numbers)
    const phoneRegex = /^(01)[0-9]{9}$/;
    const cleanPhone = phone.replace(/[\s\-\+]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        shakeInput('phone');
        showToast('❌ من فضلك دخل رقم موبايل صحيح (01xxxxxxxxx)');
        return;
    }
    
    // Build WhatsApp message
    const whatsappMessage = buildWhatsAppMessage(name, phone, subject, message);
    
    // Create WhatsApp URL
    pendingWhatsAppURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Show modal with info
    const modalInfo = document.getElementById('modalInfo');
    modalInfo.innerHTML = `
        <p><strong>📛 الاسم:</strong> ${name}</p>
        <p><strong>📱 الموبايل:</strong> ${phone}</p>
        <p><strong>📌 الموضوع:</strong> ${subject}</p>
        <p><strong>💬 الرسالة:</strong> ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}</p>
    `;
    
    successModal.classList.add('show');
    
    // Set up the WhatsApp button
    document.getElementById('btnOpenWhatsapp').onclick = () => {
        window.open(pendingWhatsAppURL, '_blank');
        closeModal();
        contactForm.reset();
        showToast('✅ تم فتح واتساب بنجاح!');
    };
});

function buildWhatsAppMessage(name, phone, subject, message) {
    const now = new Date();
    const dateStr = now.toLocaleDateString('ar-EG', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    const timeStr = now.toLocaleTimeString('ar-EG', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    return `
━━━━━━━━━━━━━━━━━━
🌟 *رسالة جديدة من الموقع*
━━━━━━━━━━━━━━━━━━

📛 *الاسم:* ${name}
📱 *رقم الموبايل:* ${phone}
📌 *الموضوع:* ${subject}

💬 *الرسالة:*
${message}

━━━━━━━━━━━━━━━━━━
📅 *التاريخ:* ${dateStr}
⏰ *الوقت:* ${timeStr}
━━━━━━━━━━━━━━━━━━
    `.trim();
}

// ============ DIRECT WHATSAPP BUTTON ============
function openWhatsApp() {
    const defaultMessage = 'السلام عليكم يا مهندس جمال 👋\nعايز أستفسر عن الكورسات المتاحة';
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
}

// ============ INPUT SHAKE ANIMATION ============
function shakeInput(inputId) {
    const input = document.getElementById(inputId);
    const wrapper = input.closest('.input-wrapper');
    wrapper.style.animation = 'shake 0.5s ease';
    wrapper.style.borderColor = '#e17055';
    
    setTimeout(() => {
        wrapper.style.animation = '';
        wrapper.style.borderColor = '';
    }, 1000);
    
    input.focus();
}

// Add shake keyframes
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

// ============ TOAST NOTIFICATION ============
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Style the toast
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '100px',
        left: '50%',
        transform: 'translateX(-50%) translateY(20px)',
        background: 'var(--dark-2)',
        color: 'var(--white)',
        padding: '15px 30px',
        borderRadius: '50px',
        fontFamily: "'Cairo', sans-serif",
        fontSize: '0.95rem',
        fontWeight: '600',
        zIndex: '3000',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        border: '1px solid rgba(37, 211, 102, 0.3)',
        opacity: '0',
        transition: 'all 0.3s ease'
    });
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============ MODAL ============
function closeModal() {
    successModal.classList.remove('show');
}

successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ============ PARTICLES EFFECT ============
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        const colors = ['#6c5ce7', '#00cec9', '#fd79a8', '#a29bfe', '#25d366'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
}

createParticles();

// ============ SCROLL REVEAL ============
function revealOnScroll() {
    const elements = document.querySelectorAll('[data-aos]');
    
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 80;
        
        if (isVisible) {
            el.classList.add('aos-animate');
        }
    });
}

const aosStyle = document.createElement('style');
aosStyle.textContent = `
    [data-aos] {
        opacity: 0;
        transition: all 0.6s ease;
    }
    [data-aos="fade-up"] { transform: translateY(40px); }
    [data-aos="fade-right"] { transform: translateX(-40px); }
    [data-aos="fade-left"] { transform: translateX(40px); }
    [data-aos="zoom-in"] { transform: scale(0.9); }
    [data-aos].aos-animate {
        opacity: 1;
        transform: translateY(0) translateX(0) scale(1);
    }
`;
document.head.appendChild(aosStyle);

document.querySelectorAll('[data-aos-delay]').forEach(el => {
    const delay = el.getAttribute('data-aos-delay');
    el.style.transitionDelay = delay + 'ms';
});

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============ WHATSAPP FLOAT VISIBILITY ============
const whatsappFloat = document.getElementById('whatsappFloat');
if (whatsappFloat) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            whatsappFloat.style.opacity = '1';
            whatsappFloat.style.visibility = 'visible';
        } else {
            whatsappFloat.style.opacity = '0';
            whatsappFloat.style.visibility = 'hidden';
        }
    });
    
    // Initially hidden
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.visibility = 'hidden';
    whatsappFloat.style.transition = 'all 0.3s ease';
}

// ============ INITIAL LOAD ============
window.addEventListener('load', () => {
    animateStats();
    animateSkillBars();
    revealOnScroll();
});

console.log('🚀 موقع المهندس جمال - WhatsApp Edition - تم التحميل بنجاح!');
console.log('📱 WhatsApp: +20 102 278 0435');