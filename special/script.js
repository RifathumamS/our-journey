// ===== TYPING EFFECT (OPTIMIZED) =====
const typingText = document.getElementById('typing-text');
const texts = [
    'Aku punya sesuatu buat kamu... 💝',
    'Sebuah perjalanan kecil kita... ✨',
    'Semua kenangan indah bersama... 🌸',
    'Scroll down ya sayang! 💕'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 80; // Faster on mobile

function typeEffect() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        typingDelay = 1200;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typingDelay = 250;
    } else {
        typingDelay = isDeleting ? 40 : 80;
    }

    setTimeout(typeEffect, typingDelay);
}

// ===== REVEAL ANIMATION ON SCROLL (PERFORMANT) =====
function revealOnScroll() {
    // Use requestAnimationFrame for better performance
    window.requestAnimationFrame(() => {
        // Reveal pages
        const pages = document.querySelectorAll('.container, .full-page');
        pages.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 80) {
                element.classList.add('reveal');
            }
        });
        
        // Reveal cards
        const animateElements = document.querySelectorAll('.scroll-animate');
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 50) {
                element.classList.add('visible');
            }
        });
        
        // Reveal individual items
        const fadeElements = document.querySelectorAll('.fade-in');
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 30) {
                element.classList.add('visible');
            }
        });
    });
}

// ===== SURPRISE BUTTON =====
document.getElementById('btnSurprise').addEventListener('click', function(e) {
    e.preventDefault();
    
    // Vibration feedback (if supported)
    if (window.navigator.vibrate) {
        window.navigator.vibrate(50);
    }
    
    // Create fewer hearts on mobile for performance
    const heartCount = window.innerWidth < 768 ? 8 : 15;
    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => createFloatingHeart(), i * 50);
    }
    
    // Show alert
    setTimeout(() => {
        alert('💖 I LOVE YOU MORE THAN ANYTHING! 💖');
    }, 300);
    
    // Smooth scroll
    document.getElementById('timeline').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
});

function createFloatingHeart() {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart';
    heart.style.position = 'fixed';
    heart.style.color = '#ff4d6d';
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '0';
    heart.style.opacity = Math.random() * 0.6 + 0.4;
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
    heart.style.animation = `floatUp ${Math.random() * 2 + 2}s linear forwards`;
    
    // Add keyframe animation
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// ===== VIDEO AUTOPLAY HANDLER =====
function initVideos() {
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        // Set attributes for mobile autoplay
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');
        video.setAttribute('muted', '');
        video.setAttribute('loop', '');
        
        // Try to play
        const playPromise = video.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Video autoplay failed:", error);
                // Add click to play fallback
                video.addEventListener('click', () => video.play());
            });
        }
    });
}

// ===== INITIALIZE =====
window.addEventListener('load', () => {
    // Initial reveal
    revealOnScroll();
    document.querySelector('.container').classList.add('reveal');
    
    // Initialize videos
    initVideos();
    
    // Add floating hearts background (fewer on mobile)
    const heartCount = window.innerWidth < 768 ? 5 : 10;
    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart';
        heart.style.position = 'fixed';
        heart.style.color = '#ffb6c1';
        heart.style.fontSize = Math.random() * 15 + 8 + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.top = Math.random() * 100 + 'vh';
        heart.style.opacity = '0.15';
        heart.style.zIndex = '-1';
        heart.style.pointerEvents = 'none';
        heart.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(heart);
    }
});

// ===== SCROLL EVENT WITH THROTTLE =====
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            revealOnScroll();
            ticking = false;
        });
        ticking = true;
    }
});

// ===== TOUCH OPTIMIZATIONS =====
// Prevent pull-to-refresh on some browsers
document.body.addEventListener('touchmove', (e) => {
    if (e.target.closest('.full-page, .container')) {
        // Allow normal scrolling
        return;
    }
}, { passive: false });

// Start typing
setTimeout(typeEffect, 500);