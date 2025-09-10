// Main JavaScript for IEEE Hackathon Website
class HackathonApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupFormHandling();
        this.setupThemeUpdates();
        this.setupCountdown();
        this.setupLazyLoading();
        this.setupKeyboardShortcuts();
    }

    setupNavigation() {
        const nav = document.querySelector('.nav');
        const navLinks = document.querySelectorAll('.nav-link');
        
        // Active link highlighting based on scroll
        const sections = document.querySelectorAll('section[id]');
        const updateActiveLink = () => {
            const scrollPos = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    updateActiveLink();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Smooth scroll for nav links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const offsetTop = target.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });

        // Hide/show nav on scroll
        let lastScrollTop = 0;
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        }, false);
    }

    setupMobileMenu() {
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        
        if (navToggle && navLinks) {
            navToggle.addEventListener('click', () => {
                navLinks.classList.toggle('active');
                navToggle.classList.toggle('active');
                
                // Animate hamburger
                const spans = navToggle.querySelectorAll('span');
                spans.forEach((span, index) => {
                    if (navToggle.classList.contains('active')) {
                        if (index === 0) span.style.transform = 'rotate(45deg) translateY(8px)';
                        if (index === 1) span.style.opacity = '0';
                        if (index === 2) span.style.transform = 'rotate(-45deg) translateY(-8px)';
                    } else {
                        span.style.transform = '';
                        span.style.opacity = '';
                    }
                });
            });

            // Close menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    navToggle.classList.remove('active');
                    
                    const spans = navToggle.querySelectorAll('span');
                    spans.forEach(span => {
                        span.style.transform = '';
                        span.style.opacity = '';
                    });
                });
            });
        }
    }

    setupFormHandling() {
        // Enhanced form validation
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, select');
            
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateInput(input));
                input.addEventListener('input', () => this.clearError(input));
            });
        });
    }

    validateInput(input) {
        const value = input.value.trim();
        const type = input.type;
        let isValid = true;
        let message = '';

        // Remove existing error
        this.clearError(input);

        // Check if required field is empty
        if (input.required && !value) {
            isValid = false;
            message = 'This field is required';
        } else if (value) {
            // Validate specific input types
            switch (type) {
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        message = 'Please enter a valid email address';
                    }
                    break;
                case 'tel':
                    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
                    if (!phoneRegex.test(value)) {
                        isValid = false;
                        message = 'Please enter a valid phone number';
                    }
                    break;
                case 'text':
                    if (input.name.includes('name') && value.length < 2) {
                        isValid = false;
                        message = 'Name must be at least 2 characters long';
                    }
                    break;
            }
        }

        if (!isValid) {
            this.showError(input, message);
        }

        return isValid;
    }

    showError(input, message) {
        input.classList.add('error');
        
        // Create error message element
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.textContent = message;
        
        // Insert error message after input
        input.parentNode.appendChild(errorElement);
        
        // Add shake animation
        input.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            input.style.animation = '';
        }, 500);
    }

    clearError(input) {
        input.classList.remove('error');
        const errorMessage = input.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    setupThemeUpdates() {
        // Real-time theme updates via Server-Sent Events simulation
        const checkForThemeUpdates = () => {
            fetch('/api/themes')
                .then(response => response.json())
                .then(data => {
                    if (data.announced && !document.querySelector('.themes-revealed')) {
                        this.showThemeReveal(data.themes);
                    }
                })
                .catch(error => console.error('Error checking themes:', error));
        };

        // Check every 10 seconds
        setInterval(checkForThemeUpdates, 10000);
    }

    showThemeReveal(themes) {
        const themeContainer = document.getElementById('themeContainer');
        if (!themeContainer) return;

        // Create dramatic reveal animation
        const overlay = document.createElement('div');
        overlay.className = 'theme-reveal-overlay';
        overlay.innerHTML = `
            <div class="theme-reveal-content">
                <h2 class="reveal-title">🚨 THEMES REVEALED! 🚨</h2>
                <div class="revealed-themes">
                    ${themes.map(theme => `
                        <div class="revealed-theme">
                            <div class="theme-icon">🚀</div>
                            <h3>${theme}</h3>
                        </div>
                    `).join('')}
                </div>
                <button class="close-reveal">Continue</button>
            </div>
        `;

        document.body.appendChild(overlay);

        // Add styles for reveal animation
        const style = document.createElement('style');
        style.textContent = `
            .theme-reveal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.5s ease-out;
            }

            .theme-reveal-content {
                text-align: center;
                max-width: 800px;
                padding: 3rem;
                background: linear-gradient(135deg, rgba(0, 102, 255, 0.1), rgba(0, 204, 255, 0.1));
                border: 2px solid #0066FF;
                border-radius: 20px;
                backdrop-filter: blur(20px);
            }

            .reveal-title {
                font-size: 2.5rem;
                color: #FF6600;
                margin-bottom: 2rem;
                animation: bounceIn 1s ease-out;
            }

            .revealed-themes {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 2rem;
                margin: 3rem 0;
            }

            .revealed-theme {
                background: rgba(0, 102, 255, 0.2);
                border: 1px solid #0066FF;
                border-radius: 15px;
                padding: 2rem;
                animation: slideUp 0.8s ease-out;
            }

            .revealed-theme .theme-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
                animation: bounce 2s infinite;
            }

            .close-reveal {
                background: linear-gradient(45deg, #0066FF, #00CCFF);
                color: white;
                border: none;
                padding: 1rem 2rem;
                border-radius: 25px;
                font-size: 1.1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
            }

            .close-reveal:hover {
                transform: translateY(-5px);
                box-shadow: 0 10px 30px rgba(0, 102, 255, 0.5);
            }
        `;
        document.head.appendChild(style);

        // Handle close button
        overlay.querySelector('.close-reveal').addEventListener('click', () => {
            overlay.style.animation = 'fadeOut 0.5s ease-out';
            setTimeout(() => {
                overlay.remove();
                style.remove();
                location.reload(); // Refresh to show updated themes
            }, 500);
        });

        // Add celebration particles
        this.createCelebrationEffect();
    }

    createCelebrationEffect() {
        const colors = ['🎉', '🚀', '⭐', '💻', '🔥', '⚡'];
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.textContent = colors[Math.floor(Math.random() * colors.length)];
                particle.style.cssText = `
                    position: fixed;
                    font-size: 2rem;
                    pointer-events: none;
                    z-index: 10001;
                    left: ${Math.random() * 100}%;
                    top: 100%;
                    animation: celebrationFloat 3s ease-out forwards;
                `;
                
                document.body.appendChild(particle);
                
                setTimeout(() => particle.remove(), 3000);
            }, i * 100);
        }
    }

    setupCountdown() {
        const countdownElement = document.getElementById('countdown');
        if (!countdownElement) return;

        const updateCountdown = () => {
            const eventDate = new Date('2024-09-17T09:00:00').getTime();
            const now = new Date().getTime();
            const distance = eventDate - now;

            if (distance < 0) {
                countdownElement.innerHTML = `
                    <div class="event-live">
                        <span class="live-indicator">🔴</span>
                        <span>EVENT LIVE!</span>
                    </div>
                `;
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownElement.innerHTML = `
                <div class="countdown-units">
                    <div class="countdown-unit">
                        <span class="countdown-number">${days}</span>
                        <span class="countdown-label">Days</span>
                    </div>
                    <div class="countdown-unit">
                        <span class="countdown-number">${hours}</span>
                        <span class="countdown-label">Hours</span>
                    </div>
                    <div class="countdown-unit">
                        <span class="countdown-number">${minutes}</span>
                        <span class="countdown-label">Min</span>
                    </div>
                    <div class="countdown-unit">
                        <span class="countdown-number">${seconds}</span>
                        <span class="countdown-label">Sec</span>
                    </div>
                </div>
            `;
        };

        updateCountdown();
        setInterval(updateCountdown, 1000);

        // Add countdown styles
        const style = document.createElement('style');
        style.textContent = `
            .countdown-units {
                display: flex;
                gap: 1rem;
            }

            .countdown-unit {
                display: flex;
                flex-direction: column;
                align-items: center;
                padding: 0.5rem;
                background: rgba(0, 102, 255, 0.1);
                border: 1px solid rgba(0, 102, 255, 0.3);
                border-radius: 8px;
                min-width: 50px;
            }

            .countdown-number {
                font-family: 'Orbitron', monospace;
                font-size: 1.2rem;
                font-weight: 900;
                color: #00CCFF;
            }

            .countdown-label {
                font-size: 0.7rem;
                color: #CCCCCC;
            }

            .event-live {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                padding: 0.5rem 1rem;
                background: rgba(255, 0, 0, 0.2);
                border: 1px solid #FF0000;
                border-radius: 25px;
                color: #FF0000;
                font-weight: 600;
            }

            .live-indicator {
                animation: pulse 1s ease-in-out infinite;
            }

            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
        `;
        document.head.appendChild(style);
    }

    setupLazyLoading() {
        // Lazy load images and heavy content
        const lazyElements = document.querySelectorAll('[data-lazy]');
        
        const lazyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const src = element.getAttribute('data-lazy');
                    
                    if (element.tagName === 'IMG') {
                        element.src = src;
                    } else {
                        element.style.backgroundImage = `url(${src})`;
                    }
                    
                    element.removeAttribute('data-lazy');
                    lazyObserver.unobserve(element);
                }
            });
        });

        lazyElements.forEach(element => {
            lazyObserver.observe(element);
        });
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + K to open registration
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                window.location.href = '/register';
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                const modals = document.querySelectorAll('.modal, .overlay');
                modals.forEach(modal => {
                    modal.style.animation = 'fadeOut 0.3s ease-out';
                    setTimeout(() => modal.remove(), 300);
                });
            }
            
            // Arrow keys for navigation
            if (e.key === 'ArrowDown' && !e.target.matches('input, textarea, select')) {
                e.preventDefault();
                window.scrollBy({ top: 100, behavior: 'smooth' });
            }
            
            if (e.key === 'ArrowUp' && !e.target.matches('input, textarea, select')) {
                e.preventDefault();
                window.scrollBy({ top: -100, behavior: 'smooth' });
            }
        });
    }

    // Utility functions
    static debounce(func, wait) {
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

    static throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Performance monitoring
class PerformanceMonitor {
    constructor() {
        this.metrics = {};
        this.init();
    }

    init() {
        // Monitor page load time
        window.addEventListener('load', () => {
            const navigation = performance.getEntriesByType('navigation')[0];
            this.metrics.loadTime = navigation.loadEventEnd - navigation.loadEventStart;
            console.log(`Page loaded in ${this.metrics.loadTime}ms`);
        });

        // Monitor scroll performance
        let scrollCount = 0;
        const scrollHandler = HackathonApp.throttle(() => {
            scrollCount++;
        }, 16); // 60fps

        window.addEventListener('scroll', scrollHandler);

        // Log performance metrics every 30 seconds
        setInterval(() => {
            console.log('Performance Metrics:', this.metrics);
        }, 30000);
    }
}

// Error handling
class ErrorHandler {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('error', (event) => {
            this.logError('JavaScript Error', event.error);
        });

        window.addEventListener('unhandledrejection', (event) => {
            this.logError('Unhandled Promise Rejection', event.reason);
        });
    }

    logError(type, error) {
        console.error(`${type}:`, error);
        
        // In production, you would send this to your error tracking service
        // For development, we'll just log it
        if (process.env.NODE_ENV === 'development') {
            console.trace();
        }
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    window.hackathonApp = new HackathonApp();
    window.performanceMonitor = new PerformanceMonitor();
    window.errorHandler = new ErrorHandler();
    
    console.log('🚀 IEEE Hackathon Website Initialized!');
});

// Service Worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}