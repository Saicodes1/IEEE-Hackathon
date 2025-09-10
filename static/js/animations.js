// Advanced animations for IEEE Hackathon Website
class AdvancedAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.initTypewriter();
        this.initScrollEffects();
        this.initHoverEffects();
        this.initLoadingAnimations();
        this.initParallaxEffects();
    }

    // Typewriter effect for hero subtitle
    initTypewriter() {
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        typewriterElements.forEach(element => {
            const text = element.getAttribute('data-text');
            if (!text) return;
            
            element.textContent = '';
            this.typeWriter(element, text, 0, 100);
        });
    }

    typeWriter(element, text, index, speed) {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            setTimeout(() => {
                this.typeWriter(element, text, index + 1, speed);
            }, speed);
        } else {
            // Add blinking cursor
            element.classList.add('typing-complete');
        }
    }

    // Advanced scroll effects
    initScrollEffects() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            const scrollTop = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            // Parallax background elements
            const bgElements = document.querySelectorAll('.bg-elements');
            bgElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrollTop * speed}px)`;
            });
            
            // Navigation blur effect
            const nav = document.querySelector('.nav');
            if (nav) {
                const blur = Math.min(scrollTop / 100, 1);
                nav.style.backdropFilter = `blur(${20 + blur * 10}px)`;
                nav.style.background = `rgba(0, 0, 0, ${0.95 + blur * 0.05})`;
            }
            
            // Floating code animation based on scroll
            const floatingCode = document.querySelector('.floating-code');
            if (floatingCode) {
                const rotation = scrollTop * 0.1;
                floatingCode.style.transform = `translateY(-20px) rotate(${rotation}deg)`;
            }
            
            ticking = false;
        };
        
        const requestScrollUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', requestScrollUpdate);
    }

    // Hover effects for various elements
    initHoverEffects() {
        // Card tilt effect
        const cards = document.querySelectorAll('.feature, .prize-card, .theme-card, .info-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
            });
        });

        // Text glow effect on hover
        const glowTexts = document.querySelectorAll('.hero-title, .section-title');
        glowTexts.forEach(text => {
            text.addEventListener('mouseenter', () => {
                text.style.textShadow = '0 0 30px rgba(0, 102, 255, 0.8), 0 0 60px rgba(0, 102, 255, 0.6)';
            });
            
            text.addEventListener('mouseleave', () => {
                text.style.textShadow = '';
            });
        });
    }

    // Loading animations for page elements
    initLoadingAnimations() {
        // Stagger animation for multiple elements
        const animateElements = (selector, delay = 100) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * delay);
            });
        };

        // Apply staggered animations
        setTimeout(() => animateElements('.nav-link', 50), 100);
        setTimeout(() => animateElements('.feature', 150), 300);
        setTimeout(() => animateElements('.prize-card', 200), 500);
    }

    // Parallax effects for background elements
    initParallaxEffects() {
        const parallaxElements = [
            { selector: '.hologram', speed: 0.3 },
            { selector: '.floating-elements', speed: 0.2 },
            { selector: '.floating-shapes', speed: 0.4 }
        ];

        let ticking = false;

        const updateParallax = () => {
            const scrollTop = window.pageYOffset;
            
            parallaxElements.forEach(({ selector, speed }) => {
                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    const yPos = scrollTop * speed;
                    element.style.transform = `translate3d(0, ${yPos}px, 0)`;
                });
            });
            
            ticking = false;
        };

        const requestParallaxUpdate = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestParallaxUpdate);
    }
}

// Magnetic button effect
class MagneticButtons {
    constructor() {
        this.init();
    }

    init() {
        const magneticButtons = document.querySelectorAll('.btn');
        
        magneticButtons.forEach(button => {
            button.addEventListener('mousemove', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                const moveX = x * 0.15;
                const moveY = y * 0.15;
                
                button.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
            
            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translate(0, 0)';
            });
        });
    }
}

// Text morphing animation
class TextMorpher {
    constructor() {
        this.init();
    }

    init() {
        const morphTexts = document.querySelectorAll('[data-morph]');
        
        morphTexts.forEach(element => {
            const texts = element.getAttribute('data-morph').split(',');
            let currentIndex = 0;
            
            setInterval(() => {
                this.morphText(element, texts[currentIndex], texts[(currentIndex + 1) % texts.length]);
                currentIndex = (currentIndex + 1) % texts.length;
            }, 3000);
        });
    }

    morphText(element, fromText, toText) {
        const steps = 20;
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
        
        let step = 0;
        const maxLength = Math.max(fromText.length, toText.length);
        
        const animate = () => {
            let result = '';
            
            for (let i = 0; i < maxLength; i++) {
                const fromChar = fromText[i] || '';
                const toChar = toText[i] || '';
                
                if (step * maxLength < i * steps) {
                    result += fromChar;
                } else if (step * maxLength < (i + 1) * steps) {
                    result += chars[Math.floor(Math.random() * chars.length)];
                } else {
                    result += toChar;
                }
            }
            
            element.textContent = result;
            
            if (step < steps) {
                step++;
                setTimeout(animate, 30);
            }
        };
        
        animate();
    }
}

// Liquid cursor effect
class LiquidCursor {
    constructor() {
        this.cursor = null;
        this.cursorInner = null;
        this.init();
    }

    init() {
        // Create cursor elements
        this.cursor = document.createElement('div');
        this.cursor.className = 'liquid-cursor';
        
        this.cursorInner = document.createElement('div');
        this.cursorInner.className = 'liquid-cursor-inner';
        
        this.cursor.appendChild(this.cursorInner);
        document.body.appendChild(this.cursor);
        
        // Add styles
        this.addStyles();
        
        // Track mouse movement
        document.addEventListener('mousemove', (e) => {
            this.cursor.style.left = e.clientX + 'px';
            this.cursor.style.top = e.clientY + 'px';
        });
        
        // Handle hover states
        const hoverElements = document.querySelectorAll('a, button, .btn, [data-hover]');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
            });
            
            element.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
            });
        });
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .liquid-cursor {
                position: fixed;
                width: 20px;
                height: 20px;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                transition: all 0.1s ease-out;
            }

            .liquid-cursor-inner {
                width: 100%;
                height: 100%;
                background: radial-gradient(circle, rgba(0, 102, 255, 0.8) 0%, rgba(0, 204, 255, 0.4) 100%);
                border-radius: 50%;
                filter: blur(1px);
                animation: liquidPulse 2s ease-in-out infinite;
            }

            .liquid-cursor.hover {
                width: 40px;
                height: 40px;
            }

            .liquid-cursor.hover .liquid-cursor-inner {
                background: radial-gradient(circle, rgba(255, 102, 0, 0.8) 0%, rgba(0, 102, 255, 0.4) 100%);
                animation: liquidExpand 0.3s ease-out;
            }

            @keyframes liquidPulse {
                0%, 100% { transform: scale(1); opacity: 0.8; }
                50% { transform: scale(1.2); opacity: 0.4; }
            }

            @keyframes liquidExpand {
                0% { transform: scale(0.5); }
                50% { transform: scale(1.3); }
                100% { transform: scale(1); }
            }

            @media (max-width: 768px) {
                .liquid-cursor {
                    display: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// 3D card effect
class Card3D {
    constructor() {
        this.init();
    }

    init() {
        const cards = document.querySelectorAll('.prize-card, .theme-card, .member-form');
        
        cards.forEach(card => {
            this.setupCard(card);
        });
    }

    setupCard(card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 8;
            const rotateY = (centerX - x) / 8;
            
            card.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                scale3d(1.02, 1.02, 1.02)
            `;
            
            // Add glow effect
            const glowX = (x / rect.width) * 100;
            const glowY = (y / rect.height) * 100;
            
            card.style.background = `
                radial-gradient(circle at ${glowX}% ${glowY}%, 
                rgba(0, 102, 255, 0.1) 0%, 
                transparent 50%),
                ${card.style.background || 'rgba(26, 26, 26, 0.8)'}
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.background = '';
        });
    }
}

// Initialize all animation classes
document.addEventListener('DOMContentLoaded', () => {
    new AdvancedAnimations();
    new MagneticButtons();
    new TextMorpher();
    new LiquidCursor();
    new Card3D();
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Add loading screen animation
window.addEventListener('load', () => {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-logo">IEEE HACKATHON</div>
            <div class="loading-bar">
                <div class="loading-progress"></div>
            </div>
            <div class="loading-text">Loading Experience...</div>
        </div>
    `;
    
    // Add loading styles
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        .loading-screen {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #000000, #0A0A0A);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeOutLoading 0.8s ease-out 1s forwards;
        }

        .loading-content {
            text-align: center;
            color: white;
        }

        .loading-logo {
            font-family: 'Orbitron', monospace;
            font-size: 3rem;
            font-weight: 900;
            color: #0066FF;
            text-shadow: 0 0 30px #0066FF;
            margin-bottom: 2rem;
            animation: glowPulse 1.5s ease-in-out infinite;
        }

        .loading-bar {
            width: 300px;
            height: 4px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 2px;
            overflow: hidden;
            margin: 2rem auto;
        }

        .loading-progress {
            width: 0;
            height: 100%;
            background: linear-gradient(90deg, #0066FF, #00CCFF);
            border-radius: 2px;
            animation: loadingProgress 1s ease-out forwards;
        }

        .loading-text {
            color: #CCCCCC;
            font-size: 1rem;
            animation: fadeInOut 2s ease-in-out infinite;
        }

        @keyframes glowPulse {
            0%, 100% { text-shadow: 0 0 30px #0066FF; }
            50% { text-shadow: 0 0 50px #0066FF, 0 0 80px #0066FF; }
        }

        @keyframes loadingProgress {
            to { width: 100%; }
        }

        @keyframes fadeInOut {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }

        @keyframes fadeOutLoading {
            to { 
                opacity: 0; 
                visibility: hidden; 
            }
        }
    `;
    
    document.head.appendChild(loadingStyle);
    document.body.appendChild(loadingScreen);
    
    // Remove loading screen after animation
    setTimeout(() => {
        loadingScreen.remove();
        loadingStyle.remove();
    }, 1800);
});