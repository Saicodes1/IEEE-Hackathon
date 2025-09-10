// Particle System for IEEE Hackathon Website
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.canvas = null;
        this.ctx = null;
        this.init();
    }

    init() {
        // Create particle canvas
        this.canvas = document.createElement('canvas');
        this.canvas.id = 'particles';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        
        this.resize();
        this.createParticles();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push(new Particle(this.canvas.width, this.canvas.height));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Update and draw particles
        this.particles.forEach((particle, index) => {
            particle.update();
            particle.draw(this.ctx);
            
            // Remove dead particles
            if (particle.life <= 0) {
                this.particles.splice(index, 1);
                this.particles.push(new Particle(this.canvas.width, this.canvas.height));
            }
        });
        
        // Draw connections between nearby particles
        this.drawConnections();
        
        requestAnimationFrame(() => this.animate());
    }

    drawConnections() {
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const dx = this.particles[i].x - this.particles[j].x;
                const dy = this.particles[i].y - this.particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 100) {
                    this.ctx.strokeStyle = `rgba(0, 102, 255, ${0.2 * (1 - distance / 100)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
                    this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

class Particle {
    constructor(canvasWidth, canvasHeight) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 3 + 1;
        this.life = 1;
        this.decay = Math.random() * 0.01 + 0.001;
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.color = this.getRandomColor();
    }

    getRandomColor() {
        const colors = [
            '0, 102, 255',  // Primary blue
            '0, 204, 255',  // Secondary cyan
            '255, 102, 0',  // Accent orange
            '255, 255, 255' // White
        ];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Wrap around edges
        if (this.x < 0) this.x = this.canvasWidth;
        if (this.x > this.canvasWidth) this.x = 0;
        if (this.y < 0) this.y = this.canvasHeight;
        if (this.y > this.canvasHeight) this.y = 0;
        
        this.life -= this.decay;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = `rgba(${this.color}, ${this.life})`;
        
        // Draw particle with glow effect
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgb(${this.color})`;
        
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
}

// Floating geometric shapes
class FloatingShapes {
    constructor() {
        this.shapes = [];
        this.init();
    }

    init() {
        const container = document.querySelector('.floating-shapes');
        if (!container) return;

        // Create floating shapes
        for (let i = 0; i < 8; i++) {
            const shape = document.createElement('div');
            shape.className = 'floating-shape';
            
            const shapeType = Math.random();
            if (shapeType < 0.33) {
                shape.classList.add('triangle');
            } else if (shapeType < 0.66) {
                shape.classList.add('circle');
            } else {
                shape.classList.add('square');
            }
            
            // Random position
            shape.style.left = Math.random() * 100 + '%';
            shape.style.top = Math.random() * 100 + '%';
            
            // Random animation duration
            shape.style.animationDuration = (Math.random() * 10 + 10) + 's';
            shape.style.animationDelay = Math.random() * 5 + 's';
            
            container.appendChild(shape);
            this.shapes.push(shape);
        }

        this.addShapeStyles();
    }

    addShapeStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .floating-shape {
                position: absolute;
                width: 20px;
                height: 20px;
                opacity: 0.3;
                animation: floatAround 15s linear infinite;
                pointer-events: none;
            }

            .floating-shape.triangle {
                width: 0;
                height: 0;
                border-left: 10px solid transparent;
                border-right: 10px solid transparent;
                border-bottom: 20px solid rgba(0, 102, 255, 0.5);
            }

            .floating-shape.circle {
                border-radius: 50%;
                background: rgba(0, 204, 255, 0.5);
            }

            .floating-shape.square {
                background: rgba(255, 102, 0, 0.5);
                transform: rotate(45deg);
            }

            @keyframes floatAround {
                0% { transform: translate(0, 0) rotate(0deg); }
                25% { transform: translate(100px, -100px) rotate(90deg); }
                50% { transform: translate(-100px, -100px) rotate(180deg); }
                75% { transform: translate(-100px, 100px) rotate(270deg); }
                100% { transform: translate(0, 0) rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Matrix rain effect for background
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-canvas');
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.chars = '01ハックIEEE';
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];
        
        this.init();
    }

    init() {
        this.resize();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = Array(this.columns).fill(0).map(() => Math.random() * this.canvas.height / this.fontSize);
    }

    animate() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = 'rgba(0, 102, 255, 0.8)';
        this.ctx.font = this.fontSize + 'px monospace';
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.chars[Math.floor(Math.random() * this.chars.length)];
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            this.ctx.fillText(text, x, y);
            
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            
            this.drops[i]++;
        }
        
        setTimeout(() => requestAnimationFrame(() => this.animate()), 100);
    }
}

// Mouse trail effect
class MouseTrail {
    constructor() {
        this.trail = [];
        this.maxTrailLength = 20;
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.addTrailPoint(e.clientX, e.clientY);
        });
        
        this.animate();
    }

    addTrailPoint(x, y) {
        this.trail.push({ x, y, life: 1 });
        
        if (this.trail.length > this.maxTrailLength) {
            this.trail.shift();
        }
    }

    animate() {
        // Remove existing trail elements
        document.querySelectorAll('.mouse-trail').forEach(el => el.remove());
        
        // Create new trail elements
        this.trail.forEach((point, index) => {
            if (point.life > 0) {
                const trailElement = document.createElement('div');
                trailElement.className = 'mouse-trail';
                trailElement.style.cssText = `
                    position: fixed;
                    left: ${point.x - 5}px;
                    top: ${point.y - 5}px;
                    width: 10px;
                    height: 10px;
                    background: radial-gradient(circle, rgba(0, 102, 255, ${point.life}) 0%, transparent 70%);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 10;
                    transition: opacity 0.2s ease-out;
                `;
                
                document.body.appendChild(trailElement);
                
                // Fade out
                point.life -= 0.05;
                setTimeout(() => {
                    if (trailElement.parentNode) {
                        trailElement.remove();
                    }
                }, 200);
            }
        });
        
        // Clean up dead points
        this.trail = this.trail.filter(point => point.life > 0);
        
        requestAnimationFrame(() => this.animate());
    }
}

// Button particle effects
class ButtonParticles {
    constructor() {
        this.init();
    }

    init() {
        const glowButtons = document.querySelectorAll('.btn-glow');
        
        glowButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.createParticleExplosion(button);
            });
            
            button.addEventListener('click', () => {
                this.createClickEffect(button);
            });
        });
    }

    createParticleExplosion(button) {
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'btn-particle';
            
            const angle = (i / 12) * Math.PI * 2;
            const distance = 50 + Math.random() * 30;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            particle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 4px;
                height: 4px;
                background: rgba(0, 102, 255, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1001;
                box-shadow: 0 0 10px rgba(0, 102, 255, 0.8);
                transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            `;
            
            document.body.appendChild(particle);
            
            // Animate particle
            requestAnimationFrame(() => {
                particle.style.left = endX + 'px';
                particle.style.top = endY + 'px';
                particle.style.opacity = '0';
                particle.style.transform = 'scale(0)';
            });
            
            // Remove particle
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 600);
        }
    }

    createClickEffect(button) {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('div');
        ripple.className = 'btn-ripple';
        
        ripple.style.cssText = `
            position: absolute;
            left: 50%;
            top: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        // Add ripple animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ripple {
                to {
                    width: 300px;
                    height: 300px;
                    opacity: 0;
                }
            }
        `;
        
        if (!document.querySelector('style[data-ripple]')) {
            style.setAttribute('data-ripple', 'true');
            document.head.appendChild(style);
        }
        
        button.style.position = 'relative';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);
    }
}

// Scroll-triggered animations
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        this.triggerCustomAnimation(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '-50px'
            }
        );

        // Observe elements
        const elementsToAnimate = document.querySelectorAll(
            '.section-title, .feature, .prize-card, .rule-item, .theme-card'
        );
        
        elementsToAnimate.forEach(el => {
            el.classList.add('animate-ready');
            this.observer.observe(el);
        });

        // Add animation styles
        this.addScrollAnimationStyles();
    }

    addScrollAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-ready {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
            }

            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }

            .prize-card.animate-ready {
                transform: translateY(50px) scale(0.9);
            }

            .prize-card.animate-in {
                transform: translateY(0) scale(1) !important;
            }

            .feature.animate-ready {
                transform: translateX(-30px);
            }

            .feature:nth-child(even).animate-ready {
                transform: translateX(30px);
            }
        `;
        document.head.appendChild(style);
    }

    triggerCustomAnimation(element) {
        if (element.classList.contains('prize-card')) {
            this.animatePrizeCard(element);
        }
    }

    animatePrizeCard(card) {
        setTimeout(() => {
            const rank = card.querySelector('.prize-rank');
            if (rank) {
                rank.style.animation = 'bounce 0.6s ease-out';
            }
        }, 200);
    }
}

// Initialize all particle systems when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize particle systems with slight delays for better performance
    setTimeout(() => new ParticleSystem(), 100);
    setTimeout(() => new FloatingShapes(), 200);
    setTimeout(() => new MatrixRain(), 300);
    setTimeout(() => new MouseTrail(), 400);
    setTimeout(() => new ButtonParticles(), 500);
    setTimeout(() => new ScrollAnimations(), 600);
});

// Performance optimization - pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    const canvas = document.getElementById('particles');
    const matrixCanvas = document.getElementById('matrix-canvas');
    
    if (document.hidden) {
        if (canvas) canvas.style.display = 'none';
        if (matrixCanvas) matrixCanvas.style.display = 'none';
    } else {
        if (canvas) canvas.style.display = 'block';
        if (matrixCanvas) matrixCanvas.style.display = 'block';
    }
});