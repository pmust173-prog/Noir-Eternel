// Mobile Navigation Toggle
const hamburger = document.querySelector('#mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
if (navMenu) {
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scrolling for navigation links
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

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('nav');
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.2)';
            header.style.backdropFilter = 'blur(12px)';
        }
    }
});

// Shopping Cart functionality
let cart = [];
let cartCount = 0;

// Update cart count display
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.classList.add('updated');
        setTimeout(() => {
            cartCountElement.classList.remove('updated');
        }, 300);
    }
}

// Add to cart buttons
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Discover') || button.textContent.includes('Explore') || button.textContent.includes('Request')) {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Find the nearest fragrance card
            const card = this.closest('.fragrance-card, .collection-showcase');
            if (card) {
                const productName = card.querySelector('h4')?.textContent || 'Luxury Fragrance';
                const price = card.querySelector('.text-2xl')?.textContent || 'Price upon request';
                
                // Add item to cart
                const item = {
                    name: productName,
                    price: price,
                    quantity: 1
                };
                
                cart.push(item);
                cartCount += 1;
                updateCartCount();
                
                // Show success message
                showNotification(`${productName} added to boutique experience!`);
                
                // Button animation
                const originalText = this.textContent;
                this.textContent = 'Added ✓';
                this.style.background = 'linear-gradient(135deg, #28a745, #20c997)';
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                }, 1500);
            }
        });
    }
});

// Update cart UI
function updateCartUI() {
    updateCartCount();
    console.log('Cart updated:', cart);
    console.log('Total items:', cartCount);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #d4af37, #b8941f);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(212, 175, 55, 0.4);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact form submission
const contactForm = document.querySelector('.contact-form form, form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nameInput = this.querySelector('input[type="text"], input[name="name"]');
        const emailInput = this.querySelector('input[type="email"], input[name="email"]');
        const messageInput = this.querySelector('textarea');
        
        const name = nameInput?.value || '';
        const email = emailInput?.value || '';
        const message = messageInput?.value || '';
        
        if (name && email && message) {
            showNotification('Thank you for your message! We will contact you soon.');
            this.reset();
        } else {
            showNotification('Please fill in all fields.');
        }
    });
}

// CTA button interaction
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Discover Fragrances')) {
        button.addEventListener('click', function() {
            const collectionsSection = document.querySelector('#fragrances');
            if (collectionsSection) {
                collectionsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.fragrance-card, .collection-showcase, .testimonial-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Perfume bottle hover effects
document.querySelectorAll('.floating-bottle img').forEach(bottle => {
    bottle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.filter = 'brightness(1.1) contrast(1.05)';
    });
    
    bottle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.filter = 'brightness(1) contrast(1)';
    });
});

// Dynamic year in footer
document.addEventListener('DOMContentLoaded', () => {
    const year = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p, footer p');
    if (footerYear) {
        footerYear.innerHTML = `&copy; ${year} Noir Éternel. All rights reserved. | Luxury Niche Fragrances`;
    }
});

// Luxury Preloader
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 800);
        }, 1500);
    }
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('#home');
    const heroContent = hero?.querySelector('.relative.z-10');
    
    if (hero && heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / (window.innerHeight * 0.8));
    }
});

// Collection filter functionality (for future expansion)
function filterCollections(category) {
    const cards = document.querySelectorAll('.collection-card');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        const mobileMenu = document.querySelector('.nav-menu');
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
        }
    }
});

// Performance optimization - debounce scroll events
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

// Debounced scroll handlers
const debouncedScroll = debounce(() => {
    // Scroll-based animations
    const scrolled = window.pageYOffset;
    const header = document.querySelector('nav');
    
    if (header) {
        if (scrolled > 100) {
            header.style.background = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(20px)';
        } else {
            header.style.background = 'rgba(0, 0, 0, 0.2)';
            header.style.backdropFilter = 'blur(12px)';
        }
    }
}, 10);

window.addEventListener('scroll', debouncedScroll);
