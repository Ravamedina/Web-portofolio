const root = document.documentElement;
const accentButton = document.querySelector('.accent-toggle');
const palettes = [
    {
        name: 'Sky',
        accent: '#8dc5ff',
        accent2: '#9b87f5',
        glow: 'rgba(141, 197, 255, 0.14)',
        glowSecondary: 'rgba(155, 135, 245, 0.08)'
    },
    {
        name: 'Lilac',
        accent: '#c4a4ff',
        accent2: '#8dc5ff',
        glow: 'rgba(196, 164, 255, 0.15)',
        glowSecondary: 'rgba(141, 197, 255, 0.08)'
    },
    {
        name: 'Coral',
        accent: '#ff9c7d',
        accent2: '#ffd27a',
        glow: 'rgba(255, 156, 125, 0.15)',
        glowSecondary: 'rgba(255, 210, 122, 0.08)'
    },
    {
        name: 'Mint',
        accent: '#7fe0bf',
        accent2: '#8dc5ff',
        glow: 'rgba(127, 224, 191, 0.14)',
        glowSecondary: 'rgba(141, 197, 255, 0.08)'
    }
];

if (accentButton) {
    let activePalette = 0;

    accentButton.addEventListener('click', () => {
        activePalette = (activePalette + 1) % palettes.length;
        const palette = palettes[activePalette];

        root.style.setProperty('--accent', palette.accent);
        root.style.setProperty('--accent-2', palette.accent2);
        root.style.setProperty('--accent-glow', palette.glow);
        root.style.setProperty('--accent-glow-secondary', palette.glowSecondary);
        accentButton.setAttribute('aria-label', `Change accent color. Current: ${palette.name}`);
    });
}

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
    const nameField = contactForm.querySelector('#contact-name');
    const emailField = contactForm.querySelector('#contact-email');
    const messageField = contactForm.querySelector('#contact-message');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = nameField.value.trim();
        const email = emailField.value.trim();
        const message = messageField.value.trim();

        nameField.setCustomValidity(name ? '' : 'Please enter your name.');
        messageField.setCustomValidity(message ? '' : 'Please enter a message.');

        if (!contactForm.reportValidity()) {
            return;
        }

        const messageParts = [`Hi Rava, my name is ${name}.`];

        if (email) {
            messageParts.push(`Email: ${email}`);
        }

        messageParts.push('', message);

        const whatsappUrl = new URL('https://wa.me/6282261819078');
        whatsappUrl.searchParams.set('text', messageParts.join('\n'));
        window.location.assign(whatsappUrl.href);
    });

    contactForm.addEventListener('input', (event) => {
        const field = event.target;

        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
            field.setCustomValidity('');
        }
    });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const openingScreen = document.querySelector('#opening-screen');

if (openingScreen) {
    const skipIntro = openingScreen.querySelector('.opening-skip');

    skipIntro.addEventListener('click', () => {
        openingScreen.classList.add('is-exiting');
    });
}

if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    let framePending = false;

    window.addEventListener('pointermove', (event) => {
        if (framePending) {
            return;
        }

        framePending = true;
        requestAnimationFrame(() => {
            root.style.setProperty('--glow-x', `${event.clientX + window.scrollX}px`);
            root.style.setProperty('--glow-y', `${event.clientY + window.scrollY}px`);
            framePending = false;
        });
    }, { passive: true });
}

const navigationLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
const sections = [...document.querySelectorAll('section[id]')];

const setCurrentSection = (sectionId) => {
    navigationLinks.forEach((link) => {
        if (link.hash === `#${sectionId}`) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
};

setCurrentSection('home');

if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting);

        if (visibleSection) {
            setCurrentSection(visibleSection.target.id);
        }
    }, { rootMargin: '-25% 0px -65% 0px' });

    sections.forEach((section) => sectionObserver.observe(section));

    if (!reduceMotion) {
        const revealTargets = document.querySelectorAll(
            '.hero-text, .hero-img-container, .about-text, .about-img-container, .projects > h1, .section-subtitle, .card, .contact-content > h1, .contact-intro, .contact-box'
        );
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

        document.body.classList.add('js-enhanced');
        revealTargets.forEach((element, index) => {
            element.classList.add('reveal');
            element.style.setProperty('--reveal-delay', `${(index % 4) * 70}ms`);
            revealObserver.observe(element);
        });
    }
}
