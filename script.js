// Enhanced Portfolio JavaScript with Maximum Cool Effects

// Loading Screen
window.addEventListener('load', () => {
    const loading = document.getElementById('loading');
    setTimeout(() => {
        loading.style.display = 'none';
        document.body.classList.add('loaded');
    }, 2000);
});

// Particle Animation System
class ParticleSystem {
    constructor() {
        this.particles = document.querySelectorAll('.particle');
        this.init();
    }

    init() {
        this.particles.forEach((particle, index) => {
            this.randomizeParticle(particle, index);
        });
    }

    randomizeParticle(particle, index) {
        const delay = index * 0.5;
        const duration = 10 + Math.random() * 20;
        const size = 2 + Math.random() * 6;

        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.animationDelay = delay + 's';
        particle.style.animationDuration = duration + 's';

        // Re-randomize after animation completes
        setTimeout(() => {
            this.randomizeParticle(particle, index);
        }, (delay + duration) * 1000);
    }
}

// Smooth scroll with enhanced easing
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Enhanced Intersection Observer with stagger effects
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            const delay = index * 0.2;
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.classList.add('animate-in');
            }, delay * 1000);
        }
    });
}, observerOptions);

// Observe all sections and cards
document.querySelectorAll('section, .card, .contact-box, .tool-icon').forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(50px) scale(0.95)';
    element.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    observer.observe(element);
});

// Navbar scroll effect with glassmorphism enhancement
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else if (scrollTop < 100) {
        navbar.classList.remove('scrolled');
    }

    lastScrollTop = scrollTop;

    // Update active nav link
    updateActiveNavLink();
});

// Active navigation link highlighting
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;

        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Enhanced hover effects for cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

// Typing effect for hero text
class TypeWriter {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        this.type();
    }

    type() {
        if (this.index < this.text.length) {
            this.element.innerHTML += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Initialize typing effect on load
window.addEventListener('load', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle && !heroTitle.classList.contains('typed')) {
            heroTitle.classList.add('typed');
            heroTitle.innerHTML = '';
            new TypeWriter(heroTitle, 'Portfolio', 150);
        }
    }, 500);
});

// Magnetic buttons effect
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0) scale(1)';
    });
});

// Parallax effect for background elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    document.querySelectorAll('.hero::before, .about::before, .projects::before, .contact::before').forEach(bg => {
        if (bg) {
            bg.style.transform = `translateY(${rate * 0.1}px)`;
        }
    });
});

// Skill badges interactive effect
document.querySelectorAll('.skill-badge').forEach(badge => {
    badge.addEventListener('click', () => {
        badge.classList.add('clicked');
        setTimeout(() => {
            badge.classList.remove('clicked');
        }, 300);
    });
});

// Contact icons animation
document.querySelectorAll('.contact-box').forEach(box => {
    box.addEventListener('mouseenter', () => {
        const icon = box.querySelector('.contact-icon');
        if (icon) {
            icon.style.animation = 'bounce 0.6s ease';
        }
    });

    box.addEventListener('mouseleave', () => {
        const icon = box.querySelector('.contact-icon');
        if (icon) {
            icon.style.animation = '';
        }
    });
});

// Add bounce animation
const style = document.createElement('style');
style.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
        40% { transform: translateY(-10px); }
        60% { transform: translateY(-5px); }
    }

    .skill-badge.clicked {
        animation: pulse 0.3s ease;
    }

    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// Initialize particle system
const particleSystem = new ParticleSystem();

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debounced scroll handler
window.addEventListener('scroll', debounce(() => {
    // Scroll-based animations can be added here
}, 16));

// Mouse trail effect (optional advanced feature)
class MouseTrail {
    constructor() {
        this.trails = [];
        this.maxTrails = 5;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.createTrail(e.clientX, e.clientY);
        });
    }

    createTrail(x, y) {
        const trail = document.createElement('div');
        trail.className = 'mouse-trail';
        trail.style.left = x + 'px';
        trail.style.top = y + 'px';

        document.body.appendChild(trail);
        this.trails.push(trail);

        // Remove old trails
        if (this.trails.length > this.maxTrails) {
            const oldTrail = this.trails.shift();
            oldTrail.remove();
        }

        // Animate and remove trail
        setTimeout(() => {
            trail.style.opacity = '0';
            trail.style.transform = 'scale(0)';
            setTimeout(() => trail.remove(), 300);
        }, 100);
    }
}

// Add mouse trail styles
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    .mouse-trail {
        position: fixed;
        width: 10px;
        height: 10px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: all 0.3s ease;
        opacity: 0.7;
    }
`;
document.head.appendChild(trailStyle);

// Initialize mouse trail (comment out if too distracting)
// const mouseTrail = new MouseTrail();

// Console message for developers
console.log(`
╔══════════════════════════════════════════════════════════════╗
║                    🎉 PORTFOLIO LOADED! 🎉                   ║
║                                                              ║
║  Welcome to Rava's Ultra-Modern Portfolio!                   ║
║  Built with: HTML5, CSS3, JavaScript                         ║
║  Features: Glassmorphism, Animations, Particle Effects       ║
║                                                              ║
║  🚀 Enjoy the experience!                                    ║
╚══════════════════════════════════════════════════════════════╝
`);
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Prevent default link behavior for contact links
document.querySelectorAll('.contact-box').forEach(box => {
    box.addEventListener('click', () => {
        box.style.transform = 'scale(1.05)';
        setTimeout(() => {
            box.style.transform = 'scale(1)';
        }, 200);
    });
});

console.log('Portfolio loaded successfully!');
