/* ===================================
   Al-Yoshua Telecom - Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ============= NAVIGATION ============= //
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    // ============= SCROLL HEADER ============= //
    function scrollHeader() {
        if (window.scrollY >= 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    }
    window.addEventListener('scroll', scrollHeader);

    // ============= ACTIVE LINK ON SCROLL ============= //
    const sections = document.querySelectorAll('section[id]');

    function scrollActive() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', scrollActive);

    // ============= SMOOTH SCROLL ============= //
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const targetId = href.substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                e.preventDefault();
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============= SCROLL TO TOP BUTTON ============= //
    const scrollTopBtn = document.getElementById('scroll-top');

    function toggleScrollTopButton() {
        if (window.scrollY >= 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    }

    window.addEventListener('scroll', toggleScrollTopButton);

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============= GALLERY LIGHTBOX (Simple) ============= //
    const galleryItems = document.querySelectorAll('.gallery__item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            // Simple click effect - can be extended with lightbox library
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // ============= INTERSECTION OBSERVER FOR ANIMATIONS ============= //
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.service-card, .feature-box, .about__content, .gallery__item'
    );

    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // ============= UPDATE YEAR IN FOOTER ============= //
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // ============= POPULATE CONTACT INFORMATION ============= //
    function updateContactInformation() {
        // WhatsApp Links
        const whatsappLink = document.getElementById('whatsapp-link');
        const whatsappDisplay = document.getElementById('whatsapp-display');
        const footerWhatsapp = document.getElementById('footer-whatsapp');
        const footerWhatsappNumber = document.getElementById('footer-whatsapp-number');

        if (isAvailable(SHOP_CONFIG.contact.whatsapp)) {
            const whatsappUrl = getWhatsAppLink();
            const displayNumber = formatPhoneNumber(SHOP_CONFIG.contact.whatsapp);

            if (whatsappLink) {
                whatsappLink.href = whatsappUrl;
            }
            if (whatsappDisplay) {
                whatsappDisplay.textContent = displayNumber;
            }
            if (footerWhatsapp) {
                footerWhatsapp.href = whatsappUrl;
            }
            if (footerWhatsappNumber) {
                footerWhatsappNumber.textContent = displayNumber;
            }
        } else {
            if (whatsappDisplay) {
                whatsappDisplay.textContent = getDisplayText('', 'whatsapp');
            }
            if (footerWhatsappNumber) {
                footerWhatsappNumber.textContent = getDisplayText('', 'whatsapp');
            }
        }

        // Instagram Links
        const instagramLink = document.getElementById('instagram-link');
        const instagramDisplay = document.getElementById('instagram-display');
        const footerInstagram = document.getElementById('footer-instagram');

        if (isAvailable(SHOP_CONFIG.contact.instagram)) {
            const instagramUrl = getInstagramLink();
            const displayName = '@' + SHOP_CONFIG.contact.instagram;

            if (instagramLink) {
                instagramLink.href = instagramUrl;
            }
            if (instagramDisplay) {
                instagramDisplay.textContent = displayName;
            }
            if (footerInstagram) {
                footerInstagram.href = instagramUrl;
            }
        } else {
            if (instagramDisplay) {
                instagramDisplay.textContent = getDisplayText('', 'instagram');
            }
        }

        // Address
        const addressDisplay = document.getElementById('address-display');
        const footerAddress = document.getElementById('footer-address');

        if (isAvailable(SHOP_CONFIG.contact.address)) {
            if (addressDisplay) {
                addressDisplay.textContent = SHOP_CONFIG.contact.address;
            }
            if (footerAddress) {
                footerAddress.textContent = SHOP_CONFIG.contact.address;
            }
        } else {
            if (addressDisplay) {
                addressDisplay.textContent = getDisplayText('', 'address');
            }
            if (footerAddress) {
                footerAddress.textContent = getDisplayText('', 'address');
            }
        }

        // Working Hours
        const hoursDisplay = document.getElementById('hours-display');

        if (isAvailable(SHOP_CONFIG.contact.workingHours)) {
            if (hoursDisplay) {
                hoursDisplay.textContent = SHOP_CONFIG.contact.workingHours;
            }
        } else {
            if (hoursDisplay) {
                hoursDisplay.textContent = getDisplayText('', 'workingHours');
            }
        }

        // Google Maps
        const mapLink = document.getElementById('map-link');
        const mapContainer = document.getElementById('map-container');

        if (isAvailable(SHOP_CONFIG.social.googleMapsUrl)) {
            if (mapLink) {
                mapLink.href = SHOP_CONFIG.social.googleMapsUrl;
                mapLink.style.display = 'inline-flex';
            }
            if (mapContainer) {
                const placeholder = mapContainer.querySelector('.contact__map-placeholder p');
                if (placeholder) {
                    placeholder.textContent = 'انقر على الزر أدناه لعرض موقعنا على الخريطة';
                }
            }
        }
    }

    // ============= UTILITY FUNCTIONS ============= //
    /**
     * Format phone number for display
     */
    function formatPhoneNumber(phone) {
        if (!phone) return '';

        // Simple formatting - can be customized based on country
        // Example: 966501234567 -> +966 50 123 4567
        if (phone.startsWith('966') && phone.length === 12) {
            return `+966 ${phone.substring(3, 5)} ${phone.substring(5, 8)} ${phone.substring(8)}`;
        }

        return `+${phone}`;
    }

    /**
     * Initialize all dynamic content
     */
    function init() {
        updateContactInformation();
        scrollHeader();
        toggleScrollTopButton();
        scrollActive();
    }

    // Initialize the website
    init();

    // ============= PERFORMANCE OPTIMIZATION ============= //
    // Lazy loading for images (if browser doesn't support native lazy loading)
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }

    // ============= KEYBOARD ACCESSIBILITY ============= //
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
            navMenu.classList.remove('show-menu');
        }
    });

    // Trap focus in mobile menu when open
    const focusableElements = navMenu.querySelectorAll(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    navMenu.addEventListener('keydown', function(e) {
        if (e.key === 'Tab' && navMenu.classList.contains('show-menu')) {
            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                }
            } else {
                // Tab
                if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            }
        }
    });

    // ============= ERROR HANDLING ============= //
    window.addEventListener('error', function(e) {
        console.error('An error occurred:', e.message);
        // Silently handle errors without breaking the user experience
    });

    // ============= CONSOLE MESSAGE ============= //
    console.log('%c🎉 اليوشع للاتصالات', 'font-size: 20px; font-weight: bold; color: #C62828;');
    console.log('%cWebsite loaded successfully!', 'font-size: 14px; color: #5F6368;');
    console.log('%cTo update shop information, edit js/config.js', 'font-size: 12px; color: #9AA0A6;');
});
