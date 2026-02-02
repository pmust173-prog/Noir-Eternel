// Noir Éternel - Luxury Perfume Website
// Advanced animations and interactions

 function initNoirEternelSite() {
     if (window.__noirEternelInitialized) return;
     window.__noirEternelInitialized = true;

     // Initialize GSAP animations
     initGSAPAnimations();

     // Initialize particle background
     initParticleBackground();

     // Initialize scroll effects
     initScrollEffects();

     // Initialize interactive elements
     initInteractiveElements();

     // Initialize mobile menu
     initMobileMenu();

     // Images / performance
     initImageOptimization();
     initPerformanceMonitoring();
     checkWebPSupport();

     // Fragrance discovery (adds buttons)
     initFragranceDiscovery();

     // Cart
     initShoppingCart();

     // Hero buttons
     initHeroButtons();

     // Mobile notes tap and checkout
     initMobileNotesTap();
     initCheckout();

     // Loading / preloader
     initLoadingScreen();
 }

 document.addEventListener('DOMContentLoaded', initNoirEternelSite);

// GSAP Animations - Optimized for Performance
function initGSAPAnimations() {
    // Set GSAP defaults for better performance
    gsap.defaults({
        ease: "power2.out",
        force3D: true
    });
    
    // Hero section animations with stagger
    gsap.timeline()
        .from("#perfume-bottle", {
            duration: 2.2,
            y: 90,
            opacity: 0,
            scale: 0.9,
            ease: "power3.out"
        })
        .from("#hero-logo", {
            duration: 1.8,
            y: 40,
            opacity: 0,
            ease: "power3.out"
        }, "-=1.5")
        .from("#hero-tagline", {
            duration: 1.4,
            y: 18,
            opacity: 0,
            ease: "power3.out"
        }, "-=1.1")
        .from("#hero-cta", {
            duration: 1.2,
            y: 12,
            opacity: 0,
            ease: "power3.out"
        }, "-=1.0");

    // Subtle breathing animation for the hero logo
    gsap.to("#hero-logo", {
        scale: 1.015,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
    
    // Optimized floating bottle animation
    gsap.to("#perfume-bottle", {
        y: -15,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        force3D: true
    });
    
    // Optimized mist animations with stagger
    gsap.timeline({ repeat: -1 })
        .to(".mist-1", {
            y: -80,
            opacity: 0.4,
            scale: 1.8,
            duration: 6,
            ease: "power2.out"
        })
        .to(".mist-2", {
            y: -80,
            opacity: 0.4,
            scale: 1.8,
            duration: 6,
            ease: "power2.out"
        }, "-=4.5")
        .to(".mist-3", {
            y: -80,
            opacity: 0.4,
            scale: 1.8,
            duration: 6,
            ease: "power2.out"
        }, "-=3")
        .to(".mist-4", {
            y: -80,
            opacity: 0.4,
            scale: 1.8,
            duration: 6,
            ease: "power2.out"
        }, "-=1.5");
}

// Particle Background
function initParticleBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

     const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     const isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
     if (prefersReducedMotion || isMobile) {
         canvas.style.display = 'none';
         return;
     }
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = isMobile ? 18 : 50;
    
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// Scroll Effects
function initScrollEffects() {
    // Parallax effects
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-slow, .parallax-medium, .parallax-fast');
        
        parallaxElements.forEach(element => {
            const speed = element.classList.contains('parallax-slow') ? 0.5 : 
                         element.classList.contains('parallax-medium') ? 0.3 : 0.1;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        // Header scroll effect
        const header = document.querySelector('nav');
        if (scrolled > 100) {
            header.classList.add('nav-fixed');
        } else {
            header.classList.remove('nav-fixed');
        }
    });
    
    // Fade in animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate fragrance cards
                if (entry.target.classList.contains('fragrance-card')) {
                    gsap.to(entry.target, {
                        duration: 0.8,
                        y: 0,
                        opacity: 1,
                        ease: "power2.out"
                    });
                }
                
                // Animate testimonial cards
                if (entry.target.classList.contains('testimonial-card')) {
                    gsap.to(entry.target, {
                        duration: 1,
                        y: 0,
                        opacity: 1,
                        ease: "power2.out"
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    document.querySelectorAll('.fragrance-card, .testimonial-card, .collection-showcase, .fade-in').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Interactive Elements
function initInteractiveElements() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: {
                        y: target,
                        offsetY: 80
                    },
                    ease: "power2.inOut"
                });
            }
        });
    });
    
    // Button hover effects
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1.05,
                ease: "power2.out"
            });
        });
        
        button.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.3,
                scale: 1,
                ease: "power2.out"
            });
        });
    });
    
    // Fragrance card interactions
    document.querySelectorAll('.fragrance-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            gsap.to(this, {
                duration: 0.4,
                y: -10,
                boxShadow: "0 20px 40px rgba(212, 175, 55, 0.3)",
                ease: "power2.out"
            });
        });
        
        card.addEventListener('mouseleave', function() {
            gsap.to(this, {
                duration: 0.4,
                y: 0,
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                ease: "power2.out"
            });
        });
    });
}

// Hero Button Actions
function initHeroButtons() {
    const discoverBtn = document.getElementById('discover-fragrances-btn');
    const exclusiveBtn = document.getElementById('exclusive-access-btn');

    if (discoverBtn) {
        discoverBtn.addEventListener('click', () => {
            const target = document.getElementById('for-her');
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }

    if (exclusiveBtn) {
        exclusiveBtn.addEventListener('click', () => {
            showExclusiveAccessModal();
        });
    }
}

function showExclusiveAccessModal() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6';
    modal.innerHTML = `
        <div class="w-full max-w-md bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 text-center">
            <div class="mb-6">
                <div class="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold to-rose-gold flex items-center justify-center">
                    <svg class="w-10 h-10 text-black" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.405a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                    </svg>
                </div>
                <h3 class="text-gold text-2xl font-light tracking-wider mb-3">Exclusive Access</h3>
                <p class="text-gray-300 font-light leading-relaxed mb-6">
                    Exclusive access coming soon – follow <a href="https://instagram.com/musta.deo_11" target="_blank" rel="noopener noreferrer" class="text-gold hover:text-gold/80 transition-colors">@musta.deo_11</a> on Instagram for updates
                </p>
            </div>
            <button class="modal-close px-6 py-2 bg-gradient-to-r from-gold to-rose-gold text-black font-light tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300">
                Close
            </button>
        </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.modal-close');
    const remove = () => {
        if (modal.parentNode) modal.parentNode.removeChild(modal);
    };
    closeBtn.addEventListener('click', remove);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) remove();
    });

    // Animate modal appearance
    gsap.from(modal, { duration: 0.3, opacity: 0, ease: "power2.out" });
    gsap.from(modal.querySelector('div'), { duration: 0.5, scale: 0.9, ease: "power2.out" });
}

// Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    mobileMenu.innerHTML = `
        <div class="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-6">
            <button class="close-menu absolute top-6 right-6 text-gold text-3xl" aria-label="Close menu">&times;</button>
            <nav class="text-center space-y-8">
                <a href="#for-her" class="block text-4xl md:text-5xl font-light tracking-wider text-gold hover:text-gold/80 transition-colors">For Her</a>
                <a href="#for-him" class="block text-4xl md:text-5xl font-light tracking-wider text-gold hover:text-gold/80 transition-colors">For Him</a>
                <a href="#testimonials" class="block text-4xl md:text-5xl font-light tracking-wider text-gold hover:text-gold/80 transition-colors">Reviews</a>
                <button data-menu-action="cart" class="block text-4xl md:text-5xl font-light tracking-wider text-gold hover:text-gold/80 transition-colors flex items-center justify-center gap-3">
                    <span>Cart</span>
                    <span id="cart-count" class="min-w-[1.5rem] h-6 px-3 bg-gradient-to-r from-gold to-rose-gold text-black text-sm font-bold rounded-full flex items-center justify-center">0</span>
                </button>
                <button data-menu-action="shipping" class="block text-2xl md:text-3xl font-light tracking-wider text-gold/70 hover:text-gold/80 transition-colors">Shipping & Returns</button>
                <button data-menu-action="policy" class="block text-2xl md:text-3xl font-light tracking-wider text-gold/70 hover:text-gold/80 transition-colors">Store Policy</button>
            </nav>
            <div class="absolute bottom-6 left-0 right-0 text-center">
                <a href="https://instagram.com/musta.deo_11" target="_blank" rel="noopener noreferrer" class="text-gold/60 hover:text-gold/80 transition-colors text-sm tracking-wide">@musta.deo_11</a>
            </div>
        </div>
    `;
    
    document.body.appendChild(mobileMenu);
    
    if (!mobileMenuBtn) return;

    function closeMenu() {
        gsap.to(mobileMenu, {
            duration: 0.3,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                mobileMenu.classList.remove('active');
                if (mobileMenu.parentNode) mobileMenu.parentNode.removeChild(mobileMenu);
            }
        });
    }

    function openMenu() {
        mobileMenu.classList.add('active');
        gsap.from(mobileMenu, {
            duration: 0.3,
            opacity: 0,
            ease: "power2.out"
        });
    }

    function openTextModal(title, body) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6';
        modal.innerHTML = `
            <div class="w-full max-w-lg bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                <div class="flex items-start justify-between gap-4">
                    <h3 class="text-gold text-xl font-light tracking-wider">${title}</h3>
                    <button class="modal-close text-gold text-2xl" aria-label="Close">&times;</button>
                </div>
                <div class="mt-4 text-gray-300 font-light leading-relaxed">${body}</div>
            </div>
        `;
        document.body.appendChild(modal);

        const closeBtn = modal.querySelector('.modal-close');
        const remove = () => {
            if (modal.parentNode) modal.parentNode.removeChild(modal);
        };
        closeBtn.addEventListener('click', remove);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) remove();
        });
    }

    mobileMenuBtn.addEventListener('click', () => {
        openMenu();
    });
    
    const closeBtn = mobileMenu.querySelector('.close-menu');
    closeBtn.addEventListener('click', () => {
        closeMenu();
    });
    
    // Close menu on any nav link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
            closeMenu();
        });
    });

    mobileMenu.querySelectorAll('[data-menu-action]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const action = el.getAttribute('data-menu-action');

            if (action === 'cart') {
                if (window.__noirEternelCart && typeof window.__noirEternelCart.open === 'function') {
                    window.__noirEternelCart.open();
                }
                closeMenu();
                return;
            }

            if (action === 'policy') {
                openTextModal(
                    'Store Policy',
                    'All orders are prepared with care. By purchasing, you agree to our terms of sale, pricing, and availability. For any questions, contact us via Instagram.'
                );
                closeMenu();
                return;
            }

            if (action === 'shipping') {
                openTextModal(
                    'Shipping & Returns',
                    'Shipping times vary by location. If an item arrives damaged or incorrect, contact us within 48 hours. Returns may be accepted on unopened products only.'
                );
                closeMenu();
            }
        });
    });
}

// Image Loading and Optimization
function initImageOptimization() {
    // Lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('img-loading');
                
                img.addEventListener('load', () => {
                    img.classList.remove('img-loading');
                    img.classList.add('img-loaded');
                });
                
                img.addEventListener('error', () => {
                    console.error('Failed to load image:', img.src);
                    img.classList.remove('img-loading');
                    img.classList.add('img-error');
                });

                if (img.complete && img.naturalWidth > 0) {
                    img.classList.remove('img-loading');
                    img.classList.add('img-loaded');
                }
                
                observer.unobserve(img);
            }
        });
    }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
    
    images.forEach(img => imageObserver.observe(img));
    
    // Add shimmer effect to fragrance card images
    document.querySelectorAll('.fragrance-card img').forEach(img => {
        img.parentElement.classList.add('image-shimmer', 'image-glow', 'gpu-accelerated');
        
        // Add loading state
        img.classList.add('img-loading');
        img.addEventListener('load', () => {
            img.classList.remove('img-loading');
            img.classList.add('img-loaded');
        });

        img.addEventListener('error', () => {
            console.error('Failed to load image:', img.src);
            img.classList.remove('img-loading');
            img.classList.add('img-error');
        });

        if (img.complete && img.naturalWidth > 0) {
            img.classList.remove('img-loading');
            img.classList.add('img-loaded');
        }
    });
    
    // Hero image optimization
    const heroImage = document.querySelector('#home img');
    if (heroImage) {
        heroImage.classList.remove('img-loading');
        heroImage.classList.add('img-loaded');
        heroImage.style.transform = '';
        heroImage.style.willChange = '';
    }
    
    // Hero bottle optimization
    const heroBottle = document.querySelector('#perfume-bottle img');
    if (heroBottle) {
        heroBottle.classList.add('hero-bottle-img', 'img-loading');
        heroBottle.addEventListener('load', () => {
            heroBottle.classList.remove('img-loading');
            heroBottle.classList.add('img-loaded');
        });
    }
    
    // Image zoom on click with enhanced loading
    document.querySelectorAll('.fragrance-card img').forEach(img => {
        img.classList.add('image-zoom');
        img.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Create modal for zoomed image
            const modal = document.createElement('div');
            modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-8 cursor-zoom-out';
            modal.innerHTML = `
                <img src="${this.src}" alt="${this.alt}" class="max-w-full max-h-full object-contain img-loading">
                <button class="absolute top-4 right-4 text-gold text-3xl">&times;</button>
            `;
            
            document.body.appendChild(modal);
            
            // Handle modal image loading
            const modalImg = modal.querySelector('img');
            modalImg.addEventListener('load', () => {
                modalImg.classList.remove('img-loading');
                modalImg.classList.add('img-loaded');
            });
            
            // Animate modal appearance
            gsap.from(modal, {
                duration: 0.3,
                opacity: 0,
                ease: "power2.out"
            });
            
            gsap.from(modalImg, {
                duration: 0.5,
                scale: 0.8,
                ease: "power2.out"
            });
            
            // Close modal on click
            modal.addEventListener('click', () => {
                gsap.to(modal, {
                    duration: 0.3,
                    opacity: 0,
                    ease: "power2.in",
                    onComplete: () => {
                        document.body.removeChild(modal);
                    }
                });
            });
        });
    });
    
    // WebP support detection and fallback
    checkWebPSupport();
}

// WebP Support Detection
function checkWebPSupport() {
    const webP = new Image();
    webP.onload = webP.onerror = function() {
        const isSupported = webP.height > 0;
        if (!isSupported) {
            console.log('WebP not supported, applying fallback styles');
            document.body.classList.add('no-webp');
        }
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
}

// Enhanced Fragrance Discovery with Image Interactions
function initFragranceDiscovery() {
    const fragranceCards = document.querySelectorAll('.fragrance-card');
    
    fragranceCards.forEach(card => {
        const img = card.querySelector('img');
        const notes = card.querySelector('.fragrance-notes');
        const priceElement = card.querySelector('.text-2xl');
        
        // Add "View Notes" button
        const viewNotesBtn = document.createElement('button');
        viewNotesBtn.className = 'view-notes-btn mt-3 px-4 py-2 border border-gold/50 text-gold text-sm font-light tracking-wider rounded-full hover:bg-gold/10 transition-all duration-300';
        viewNotesBtn.textContent = 'View Notes';
        
        if (priceElement && priceElement.parentNode) {
            priceElement.parentNode.insertBefore(viewNotesBtn, priceElement.nextSibling);
        }
        
        // Add to Collection button
        const addToCartBtn = document.createElement('button');
        addToCartBtn.className = 'add-to-cart-btn mt-4 w-full px-6 py-2 bg-gradient-to-r from-gold to-rose-gold text-black font-light tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300';
        addToCartBtn.textContent = 'Add to Collection';
        
        if (priceElement && priceElement.parentNode) {
            priceElement.parentNode.appendChild(addToCartBtn);
        }
        
        // Add to cart functionality
        addToCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const name = card.querySelector('h4').textContent;
            const priceElement = card.querySelector('.product-price');
            const price = priceElement ? priceElement.textContent.trim() : '0 DZD';
            const image = card.querySelector('img').src;
            const id = name.toLowerCase().replace(/\s+/g, '-');
            
            console.log('[Cart] Adding item:', { id, name, price, image });
            console.log('[Cart] Price element found:', !!priceElement, 'Price text:', price);
            
            addToCart({ id, name, price, image });
        });
        
        // Enhanced image hover effects with glassmorphism
        card.addEventListener('mouseenter', function() {
            // Image effects
            gsap.to(img, {
                duration: 0.7,
                scale: 1.1,
                brightness: 1.15,
                contrast: 1.1,
                saturate: 1.2,
                ease: "power2.out"
            });
            
            // Glassmorphism card effects
            gsap.to(card, {
                duration: 0.5,
                y: -8,
                backdropFilter: "blur(25px)",
                webkitBackdropFilter: "blur(25px)",
                background: "rgba(0, 0, 0, 0.4)",
                borderColor: "rgba(201, 169, 110, 0.2)",
                boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5), 0 0 80px rgba(201, 169, 110, 0.08)",
                ease: "power2.out"
            });
            
            // Badge glassmorphism effect
            const badge = card.querySelector('.absolute.top-4.right-4 span');
            if (badge) {
                gsap.to(badge, {
                    duration: 0.3,
                    backdropFilter: "blur(15px)",
                    webkitBackdropFilter: "blur(15px)",
                    background: "rgba(0, 0, 0, 0.8)",
                    scale: 1.05,
                    ease: "power2.out"
                });
            }
            
            // Image container glassmorphism
            const imageContainer = card.querySelector('.relative.h-64');
            if (imageContainer) {
                gsap.to(imageContainer, {
                    duration: 0.5,
                    backdropFilter: "blur(10px)",
                    webkitBackdropFilter: "blur(10px)",
                    background: "rgba(0, 0, 0, 0.3)",
                    ease: "power2.out"
                });
            }
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset image effects
            gsap.to(img, {
                duration: 0.7,
                scale: 1,
                brightness: 1,
                contrast: 1,
                saturate: 1,
                ease: "power2.out"
            });
            
            // Reset glassmorphism card effects
            gsap.to(card, {
                duration: 0.5,
                y: 0,
                backdropFilter: "blur(12px)",
                webkitBackdropFilter: "blur(12px)",
                background: "rgba(0, 0, 0, 0.3)",
                borderColor: "rgba(255, 255, 255, 0.08)",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)",
                ease: "power2.out"
            });
            
            // Reset badge effects
            const badge = card.querySelector('.absolute.top-4.right-4 span');
            if (badge) {
                gsap.to(badge, {
                    duration: 0.3,
                    backdropFilter: "blur(10px)",
                    webkitBackdropFilter: "blur(10px)",
                    background: "rgba(0, 0, 0, 0.6)",
                    scale: 1,
                    ease: "power2.out"
                });
            }
            
            // Reset image container
            const imageContainer = card.querySelector('.relative.h-64');
            if (imageContainer) {
                gsap.to(imageContainer, {
                    duration: 0.5,
                    backdropFilter: "blur(5px)",
                    webkitBackdropFilter: "blur(5px)",
                    background: "rgba(0, 0, 0, 0.2)",
                    ease: "power2.out"
                });
            }
        });
        
        // View Notes button click handler
        viewNotesBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleNotes(notes, viewNotesBtn, img);
        });
        
        // Card click handler (excluding image)
        card.addEventListener('click', function(e) {
            if (e.target.tagName !== 'IMG' && !e.target.classList.contains('view-notes-btn')) {
                toggleNotes(notes, viewNotesBtn, img);
            }
        });

        // Mobile touch support: toggle notes on tap (but not on image zoom)
        if ('ontouchstart' in window) {
            card.addEventListener('touchend', function(e) {
                // Prevent triggering on image zoom area
                if (e.target.tagName !== 'IMG' && !e.target.classList.contains('view-notes-btn')) {
                    e.preventDefault();
                    toggleNotes(notes, viewNotesBtn, img);
                }
            });
        }
    });
    
    // Toggle notes function
    function toggleNotes(notes, button, img) {
        const isHidden = notes.classList.contains('hidden');
        
        // Hide all other notes
        document.querySelectorAll('.fragrance-notes').forEach(n => {
            if (n !== notes) {
                n.classList.add('hidden');
                // Reset other buttons
                const otherCard = n.closest('.fragrance-card');
                const otherBtn = otherCard.querySelector('.view-notes-btn');
                if (otherBtn) {
                    otherBtn.textContent = 'View Notes';
                    otherBtn.classList.remove('bg-gold', 'text-black');
                    otherBtn.classList.add('border-gold/50', 'text-gold');
                }
            }
        });
        
        if (isHidden) {
            notes.classList.remove('hidden');
            button.textContent = 'Hide Notes';
            button.classList.remove('border-gold/50', 'text-gold');
            button.classList.add('bg-gold', 'text-black');
            
            // Smooth reveal animation with image pulse
            gsap.timeline()
                .to(img, {
                    duration: 0.3,
                    scale: 1.05,
                    brightness: 1.2,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1
                })
                .from(notes, {
                    duration: 0.5,
                    opacity: 0,
                    y: 20,
                    scale: 0.95,
                    ease: "power2.out"
                });
        } else {
            button.textContent = 'View Notes';
            button.classList.remove('bg-gold', 'text-black');
            button.classList.add('border-gold/50', 'text-gold');
            
            gsap.to(notes, {
                duration: 0.3,
                opacity: 0,
                y: -20,
                scale: 0.95,
                ease: "power2.in",
                onComplete: () => {
                    notes.classList.add('hidden');
                }
            });
        }
    }
    
    // Initialize add to cart buttons
    // initAddToCartButtons(); // Removed - duplicate functionality
}

// Performance monitoring for images
function initPerformanceMonitoring() {
    // Monitor image loading performance
    const images = document.querySelectorAll('img');
    let loadedImages = 0;
    let totalImages = images.length;
    
    images.forEach(img => {
        if (img.complete) {
            loadedImages++;
        } else {
            img.addEventListener('load', () => {
                loadedImages++;
                if (loadedImages === totalImages) {
                    console.log('All images loaded successfully');
                    // Remove loading screen if all images are loaded
                    const loadingScreen = document.querySelector('.loading');
                    if (loadingScreen) {
                        gsap.to(loadingScreen, {
                            duration: 1,
                            opacity: 0,
                            ease: "power2.in",
                            onComplete: () => {
                                loadingScreen.style.display = 'none';
                            }
                        });
                    }
                }
            });
            
            img.addEventListener('error', () => {
                console.error('Failed to load image:', img.src);
                if (img.id === 'perfume-bottle-img') {
                    const localSrc = 'oud-tom-ford-fragrance-bottle.jpg';
                    const remoteSrc = 'https://images.unsplash.com/photo-1608248597788-357f3fc85933?w=800&auto=format&fit=crop&q=80';
                    if (!img.dataset.fallbackStage) img.dataset.fallbackStage = '0';

                    if (img.dataset.fallbackStage === '0' && img.src.indexOf(localSrc) === -1) {
                        img.dataset.fallbackStage = '1';
                        img.src = localSrc;
                        return;
                    }

                    if (img.dataset.fallbackStage === '1' && img.src !== remoteSrc) {
                        img.dataset.fallbackStage = '2';
                        img.src = remoteSrc;
                        return;
                    }
                }
                // Add placeholder for failed images
                img.style.display = 'none';
                const placeholder = document.createElement('div');
                placeholder.className = 'image-placeholder';
                placeholder.textContent = 'Image unavailable';
                img.parentNode.appendChild(placeholder);
            });
        }
    });
}

// WebP support detection
function checkWebPSupport() {
    const webP = new Image();
    webP.onload = webP.onerror = function() {
        const isSupported = webP.height > 0;
        if (!isSupported) {
            console.log('WebP not supported, consider using fallback images');
            // You could implement fallback logic here
        }
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
}

// Initialize all image-related functionality
 

// Shopping Cart Functionality
function initShoppingCart() {
    // Initialize cart from localStorage
    let cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    
    // Update cart display
    updateCartDisplay();
    
    // Cart toggle functionality
    const cartToggle = document.getElementById('cart-toggle');
    const miniCart = document.getElementById('mini-cart');
    const closeCart = document.getElementById('close-cart');

    if (!miniCart || !closeCart) return;

    let cartJustOpened = false;
    function openCartPanel() {
        console.log('[Cart] openCartPanel called', { miniCart, hasOpenClass: miniCart?.classList.contains('open') });
        miniCart.classList.add('open');
        console.log('[Cart] after add, .open?', miniCart?.classList.contains('open'));
        cartJustOpened = true;
        setTimeout(() => { cartJustOpened = false; }, 100);
    }

    function toggleCart() {
        miniCart.classList.toggle('open');
    }
    
    function closeCartPanel() {
        miniCart.classList.remove('open');
    }

    window.__noirEternelCart = window.__noirEternelCart || {};
    window.__noirEternelCart.open = openCartPanel;
    window.__noirEternelCart.close = closeCartPanel;
    window.__noirEternelCart.toggle = toggleCart;

    if (cartToggle) {
        cartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleCart();
        });
    }

    const desktopCartToggle = document.getElementById('desktop-cart-toggle');
    if (desktopCartToggle) {
        desktopCartToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleCart();
        });
    }

    closeCart.addEventListener('click', (e) => {
        e.preventDefault();
        closeCartPanel();
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', (e) => {
        if (cartJustOpened) return;
        if (miniCart.classList.contains('open') && 
            !miniCart.contains(e.target) && 
            (!cartToggle || !cartToggle.contains(e.target)) &&
            (!desktopCartToggle || !desktopCartToggle.contains(e.target)) &&
            !e.target.closest('.mobile-menu') &&
            !e.target.closest('#mobile-menu-btn')) {
            console.log('[Cart] click-outside closing cart, target:', e.target);
            closeCartPanel();
        }
    });
}

// Add to Cart Function
function addToCart({ id, name, price, image }) {
    console.log('[Cart] addToCart received:', { id, name, price, image });
    let cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    
    // Check if item already exists
    const existingItem = cart.find(item => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: id || Date.now(),
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    console.log('[Cart] Cart after adding:', cart);
    
    // Save to localStorage
    localStorage.setItem('noir-eternel-cart', JSON.stringify(cart));
    
    // Update display
    updateCartDisplay();
    
    // Show notification
    showCartNotification(`${name} added to your collection`);
}

// Update Cart Display
function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    const cartCount = document.getElementById('cart-count');
    const desktopCartCount = document.getElementById('desktop-cart-count');
    const cartItems = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cartTotal = document.getElementById('cart-total');
    
    console.log('[Cart] updateCartDisplay called', { 
        cartLength: cart.length, 
        cartItems: cart,
        elements: { cartCount, desktopCartCount, cartItems, emptyCart, cartTotal }
    });
    
    // Update count for both mobile and desktop
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    if (desktopCartCount) desktopCartCount.textContent = totalItems;
    
    // Add bounce animation to both badges
    [cartCount, desktopCartCount].forEach(el => {
        if (el) {
            el.classList.add('updated');
            setTimeout(() => el.classList.remove('updated'), 300);
        }
    });
    
    // Update cart items
    if (cart.length === 0) {
        if (cartItems) cartItems.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'flex';
        if (cartTotal) cartTotal.textContent = '0 DZD';
    } else {
        if (emptyCart) emptyCart.style.display = 'none';
        
        let total = 0;
        const itemsHTML = cart.map(item => {
            console.log('[Cart] Processing item:', item);
            console.log('[Cart] Item keys:', Object.keys(item));
            console.log('[Cart] Price type:', typeof item.price, 'Price value:', item.price);
            console.log('[Cart] Price is null/undefined:', item.price == null);
            
            const priceValue = item.price ? parseInt(item.price.replace(/[^0-9]/g, '')) : 0;
            console.log('[Cart] Extracted price value:', priceValue, 'from price:', item.price);
            total += priceValue * item.quantity;
            console.log('[Cart] Running total:', total);
            
            const displayPrice = item.price || '0 DZD';
            console.log('[Cart] Display price:', displayPrice);
            
            return `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image || ''}" alt="${item.name || 'Product'}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name || 'Unknown Product'}</div>
                        <div class="cart-item-price">${displayPrice}</div>
                        <div class="cart-item-quantity">
                            <button onclick="event.preventDefault(); event.stopPropagation(); updateQuantity('${item.id}', -1)">−</button>
                            <span>${item.quantity || 1}</span>
                            <button onclick="event.preventDefault(); event.stopPropagation(); updateQuantity('${item.id}', 1)">+</button>
                        </div>
                    </div>
                    <button class="cart-item-remove" onclick="event.preventDefault(); event.stopPropagation(); removeFromCart('${item.id}')">&times;</button>
                </div>
            `;
        }).join('');
        
        console.log('[Cart] Final total:', total);
        console.log('[Cart] Setting cart items HTML', itemsHTML);
        if (cartItems) cartItems.innerHTML = itemsHTML;
        if (cartTotal) {
            cartTotal.textContent = `${total.toLocaleString('fr-DZ')} DZD`;
            console.log('[Cart] Set total element to:', cartTotal.textContent);
        }
    }
}

// Update quantity
function updateQuantity(itemId, change) {
    let cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    const item = cart.find(i => String(i.id) === String(itemId));
    if (item) {
        item.quantity = Math.max(1, item.quantity + change);
        localStorage.setItem('noir-eternel-cart', JSON.stringify(cart));
        updateCartDisplay();
    }
}

// Remove from Cart
function removeFromCart(itemId) {
    console.log('[Cart] Removing item:', itemId);
    let cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    console.log('[Cart] Cart before removal:', cart);
    
    cart = cart.filter(item => String(item.id) !== String(itemId));
    
    console.log('[Cart] Cart after removal:', cart);
    localStorage.setItem('noir-eternel-cart', JSON.stringify(cart));
    updateCartDisplay();
}

// Random luxury button texts
const luxuryButtonTexts = [
    "Claim this scent",
    "Make it yours",
    "Secure this bottle",
    "Add to my signature",
    "Join the collection"
];

function setRandomButtonText(button) {
    const randomText = luxuryButtonTexts[Math.floor(Math.random() * luxuryButtonTexts.length)];
    button.textContent = randomText;
}

// Mobile notes: close on tap outside
function initMobileNotesTap() {
    if ('ontouchstart' in window) {
        document.addEventListener('touchend', function(e) {
            const card = e.target.closest('.fragrance-card');
            const notes = e.target.closest('.fragrance-notes');
            
            if (!card && !notes) {
                // Tap outside any card - hide all notes
                document.querySelectorAll('.fragrance-notes').forEach(n => {
                    n.classList.add('hidden');
                });
                // Reset all buttons
                document.querySelectorAll('.view-notes-btn').forEach(btn => {
                    btn.textContent = 'View Notes';
                    btn.classList.remove('bg-gold', 'text-black');
                    btn.classList.add('border-gold/50', 'text-gold');
                });
            }
        });
    }
}

// Checkout button handler
function initCheckout() {
    console.log('[Checkout] initCheckout called');
    const checkoutBtn = document.getElementById('checkout-btn');
    console.log('[Checkout] checkoutBtn found:', !!checkoutBtn);
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            console.log('[Checkout] Button clicked');
            const cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
            console.log('[Checkout] Cart items:', cart);
            
            if (cart.length === 0) {
                alert('Votre panier est vide');
                return;
            }
            
            showPurchaseForm();
        });
    } else {
        console.error('[Checkout] checkout-btn element not found!');
    }
}

// Show purchase form modal
function showPurchaseForm() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6';
    modal.innerHTML = `
        <div class="w-full max-w-md bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-gold text-xl font-light tracking-wider">Finaliser la commande</h3>
                <button class="close-form text-gold text-2xl" aria-label="Close">&times;</button>
            </div>
            
            <form id="purchase-form" class="space-y-4">
                <div>
                    <label class="block text-gray-300 text-sm mb-2">Nom complet *</label>
                    <input type="text" name="name" required class="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white focus:border-gold/50 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-gray-300 text-sm mb-2">Téléphone *</label>
                    <input type="tel" name="phone" required class="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white focus:border-gold/50 focus:outline-none">
                </div>
                
                <div>
                    <label class="block text-gray-300 text-sm mb-2">Adresse *</label>
                    <textarea name="address" required rows="3" class="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white focus:border-gold/50 focus:outline-none"></textarea>
                </div>
                
                <div>
                    <label class="block text-gray-300 text-sm mb-2">Instructions (optionnel)</label>
                    <textarea name="description" rows="2" placeholder="Instructions spéciales de livraison..." class="w-full px-4 py-2 bg-black/50 border border-white/20 rounded-lg text-white focus:border-gold/50 focus:outline-none"></textarea>
                </div>
                
                <button type="submit" class="w-full px-6 py-3 bg-gradient-to-r from-gold to-rose-gold text-black font-light tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300">
                    Envoyer la commande
                </button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Animate in
    gsap.from(modal, {
        duration: 0.3,
        opacity: 0,
        ease: "power2.out"
    });
    gsap.from(modal.querySelector('div'), {
        duration: 0.5,
        scale: 0.9,
        ease: "power2.out"
    });
    
    // Handle form submission
    const form = modal.querySelector('#purchase-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitPurchaseOrder(new FormData(form));
    });
    
    // Close modal
    const closeBtn = modal.querySelector('.close-form');
    closeBtn.addEventListener('click', () => {
        gsap.to(modal, {
            duration: 0.3,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                document.body.removeChild(modal);
            }
        });
    });
}

// Submit purchase order
function submitPurchaseOrder(formData) {
    const cart = JSON.parse(localStorage.getItem('noir-eternel-cart')) || [];
    
    let message = '🌟 NOIR ÉTERNEL - NOUVELLE COMMANDE 🌟\n\n';
    message += '📋 INFORMATIONS CLIENT:\n';
    message += `Nom: ${formData.get('name')}\n`;
    message += `Téléphone: ${formData.get('phone')}\n`;
    message += `Adresse: ${formData.get('address')}\n`;
    if (formData.get('description')) {
        message += `Instructions: ${formData.get('description')}\n`;
    }
    
    message += '\n🛍️ COMMANDE:\n';
    cart.forEach(item => {
        message += `${item.quantity}x ${item.name} - ${item.price}\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + parseInt(item.price.replace(/[^0-9]/g, '')) * item.quantity, 0);
    message += `\n💰 Total: ${total.toLocaleString('fr-DZ')} DZD\n`;
    message += '\n🚚 Livraison: Paiement à la livraison';
    
    const whatsappUrl = `https://wa.me/213125678934?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear cart after successful order
    localStorage.removeItem('noir-eternel-cart');
    updateCartDisplay();
    
    // Show thank you message
    showThankYouMessage();
    
    // Close form modal
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        gsap.to(modal, {
            duration: 0.3,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                document.body.removeChild(modal);
            }
        });
    }
}

// Show golden thank you message
function showThankYouMessage() {
    const message = document.createElement('div');
    message.className = 'fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/90 backdrop-blur-xl border border-gold/30 rounded-2xl p-8 z-50 text-center';
    message.innerHTML = `
        <div class="text-gold text-2xl font-light tracking-wider mb-4">Merci!</div>
        <div class="text-gold/80 text-lg font-light">You will not regret it</div>
        <div class="text-gold/60 text-sm mt-4">Votre commande a été envoyée via WhatsApp</div>
    `;
    
    document.body.appendChild(message);
    
    // Animate in
    gsap.from(message, {
        duration: 0.5,
        scale: 0.8,
        opacity: 0,
        ease: "power2.out"
    });
    
    // Remove after 4 seconds
    setTimeout(() => {
        gsap.to(message, {
            duration: 0.3,
            scale: 0.9,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }
        });
    }, 4000);
}

// Show Cart Notification
function showCartNotification(message) {
    console.log('[Cart] Showing notification:', message);
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Make removeFromCart globally accessible
window.removeFromCart = removeFromCart;

// Random perfume images for products without photos
const perfumeImages = [
    'https://images.unsplash.com/photo-1594035910215-a419b6775c5c?w=600&h=600&fit=crop&auto=format&q=80',
    'https://images.unsplash.com/photo-1587019158091-1a103c5dd0b6?w=600&h=600&fit=crop&auto=format&q=80',
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop&sat=-100&bri=-30&hue=20',
    'https://images.unsplash.com/photo-1594035910215-a419b6775c5c?w=600&h=600&fit=crop&sat=-100&bri=-30&hue=40',
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop&auto=format&q=80',
    'https://images.unsplash.com/photo-1594035910215-a419b6775c5c?w=600&h=600&fit=crop&auto=format&q=90',
    'https://images.unsplash.com/photo-1587019158091-1a103c5dd0b6?w=600&h=600&fit=crop&auto=format&q=90',
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=600&fit=crop&sat=-50&bri=-20&hue=30'
];

// Fix missing product images
function fixMissingImages() {
    document.querySelectorAll('.fragrance-card img').forEach((img, index) => {
        const currentSrc = img.src;
        
        // Check if image is missing or placeholder
        if (!currentSrc || currentSrc.includes('undefined') || currentSrc.includes('placeholder') || img.naturalWidth === 0) {
            // Assign random image
            const randomIndex = Math.floor(Math.random() * perfumeImages.length);
            img.src = perfumeImages[randomIndex];
            img.onerror = function() {
                // If random image fails, try another one
                const fallbackIndex = Math.floor(Math.random() * perfumeImages.length);
                this.src = perfumeImages[fallbackIndex];
            };
        }
    });
}

// Call this function after page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(fixMissingImages, 1000); // Give images time to load
});

// Also call after dynamic content is added
const originalInitFragranceDiscovery = window.initFragranceDiscovery;
if (originalInitFragranceDiscovery) {
    window.initFragranceDiscovery = function() {
        originalInitFragranceDiscovery();
        setTimeout(fixMissingImages, 500);
    };
}
window.removeFromCart = removeFromCart;

// Loading Screen
function initLoadingScreen() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 900);
            }, 900);
        });
        return;
    }

    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading';
    loadingScreen.innerHTML = `
        <div class="loading-spinner"></div>
    `;

    document.body.appendChild(loadingScreen);

    // Hide loading screen after everything is loaded
    window.addEventListener('load', () => {
        gsap.to(loadingScreen, {
            duration: 1,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                loadingScreen.style.display = 'none';
            }
        });
    });
}

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-6 bg-gradient-to-r from-gold to-rose-gold text-black px-6 py-3 rounded-full shadow-lg z-50';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    gsap.from(notification, {
        duration: 0.5,
        x: 100,
        opacity: 0,
        ease: "power2.out"
    });
    
    setTimeout(() => {
        gsap.to(notification, {
            duration: 0.5,
            x: 100,
            opacity: 0,
            ease: "power2.in",
            onComplete: () => {
                document.body.removeChild(notification);
            }
        });
    }, 3000);
}

// Form Submissions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Button loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            submitBtn.textContent = 'Sent!';
            submitBtn.classList.add('bg-green-600');
            
            showNotification('Your request has been received. We will contact you soon.');
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.classList.remove('bg-green-600');
                this.reset();
            }, 2000);
        }, 1500);
    });
});

// Performance optimization
let ticking = false;
function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateAnimations);
        ticking = true;
    }
}

function updateAnimations() {
    // Update any ongoing animations
    ticking = false;
}

// Initialize custom cursor (optional)
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.querySelectorAll('button, a, .clickable').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const mobileMenu = document.querySelector('.mobile-menu');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
        }
        
        // Close any open fragrance notes
        document.querySelectorAll('.fragrance-notes:not(.hidden)').forEach(notes => {
            notes.classList.add('hidden');
        });
    }
});

// Touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        if (touchEndX < touchStartX - 50) {
            // Swipe left to close menu
            mobileMenu.classList.remove('active');
        }
    }
}

// Analytics and performance monitoring
function trackUserInteraction(element, action) {
    // This would integrate with your analytics service
    console.log(`User ${action} on:`, element);
}

// Add tracking to interactive elements
document.querySelectorAll('button, a, .fragrance-card').forEach(element => {
    element.addEventListener('click', () => {
        trackUserInteraction(element, 'click');
    });
    
    element.addEventListener('mouseenter', () => {
        trackUserInteraction(element, 'hover');
    });
});

// Export functions for potential use in other modules
window.NoirEternel = {
    showNotification,
    initGSAPAnimations,
    initParticleBackground,
    initScrollEffects
};
