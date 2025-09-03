// Jordan Health Solution - Enhanced JavaScript with Mobile Optimizations

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initMenuToggle();
    initSmoothScrolling();
    initAnimations();
    initContactLinks();
    initSocialLinks();
    initMobileOptimizations();
    initTouchGestures();
    
    console.log('Jordan Health Solution - Website Loaded Successfully! 🏥');
});

// Enhanced Menu Toggle Functionality
function initMenuToggle() {
    const menuIcon = document.querySelector('.menu-icon');
    const navMenu = document.getElementById('navMenu');
    
    if (menuIcon && navMenu) {
        // Touch and click events for better mobile support
        const events = ['click', 'touchend'];
        
        events.forEach(eventType => {
            menuIcon.addEventListener(eventType, function(e) {
                e.preventDefault();
                e.stopPropagation();
                toggleMenu();
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && !menuIcon.contains(event.target)) {
                closeMenu();
            }
        });
        
        // Close menu when pressing Escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
        
        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
                closeMenu();
            }
        });
    }
}

function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.querySelector('.menu-icon');
    
    if (navMenu && menuIcon) {
        const isActive = navMenu.classList.contains('active');
        
        if (isActive) {
            closeMenu();
        } else {
            openMenu();
        }
    }
}

function openMenu() {
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.querySelector('.menu-icon');
    
    if (navMenu && menuIcon) {
        navMenu.classList.add('active');
        menuIcon.style.transform = 'rotate(90deg)';
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = 'hidden';
        
        // Focus first menu item for accessibility
        const firstMenuItem = navMenu.querySelector('a');
        if (firstMenuItem) {
            setTimeout(() => firstMenuItem.focus(), 100);
        }
    }
}

function closeMenu() {
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.querySelector('.menu-icon');
    
    if (navMenu && menuIcon) {
        navMenu.classList.remove('active');
        menuIcon.style.transform = 'rotate(0deg)';
        
        // Restore body scroll
        document.body.style.overflow = '';
    }
}

// Mobile Optimizations
function initMobileOptimizations() {
    // Set viewport height for mobile browsers
    setViewportHeight();
    
    // Handle orientation change
    window.addEventListener('orientationchange', function() {
        setTimeout(setViewportHeight, 100);
    });
    
    // Handle resize events
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(setViewportHeight, 250);
    });
    
    // Prevent zoom on double tap for iOS
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Add touch feedback for interactive elements
    addTouchFeedback();
}

function setViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

function addTouchFeedback() {
    const touchElements = document.querySelectorAll('.box, .contact-info a, .social-icons a');
    
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        element.addEventListener('touchcancel', function() {
            this.style.transform = '';
        });
    });
}

// Touch Gestures
function initTouchGestures() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    document.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    });
    
    document.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        endY = e.changedTouches[0].clientY;
        
        handleSwipe();
    });
    
    function handleSwipe() {
        const diffX = startX - endX;
        const diffY = startY - endY;
        const minSwipeDistance = 50;
        
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > minSwipeDistance) {
            // Horizontal swipe
            if (diffX > 0) {
                // Swipe left - could be used for navigation
                console.log('Swiped left');
            } else {
                // Swipe right - could be used for navigation
                console.log('Swiped right');
            }
        } else if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > minSwipeDistance) {
            // Vertical swipe
            if (diffY > 0) {
                // Swipe up
                console.log('Swiped up');
            } else {
                // Swipe down
                console.log('Swiped down');
            }
        }
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu after clicking
                closeMenu();
            }
        });
    });
}

// Enhanced Animations with Mobile Considerations
function initAnimations() {
    // Check if device supports reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        // Disable animations for users who prefer reduced motion
        document.body.classList.add('reduced-motion');
        return;
    }
    
    // Intersection Observer for scroll animations
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.box, .contact-section, .footer-content');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }
    
    // Add hover effects to boxes (only on devices that support hover)
    if (window.matchMedia('(hover: hover)').matches) {
        const boxes = document.querySelectorAll('.box');
        boxes.forEach(box => {
            box.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            box.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// Enhanced Contact Links
function initContactLinks() {
    const phoneLink = document.querySelector('a[href^="tel:"]');
    const emailLink = document.querySelector('a[href^="mailto:"]');
    
    if (phoneLink) {
        phoneLink.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Track phone clicks
            console.log('Phone number clicked');
        });
    }
    
    if (emailLink) {
        emailLink.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Track email clicks
            console.log('Email clicked');
        });
    }
}

// Enhanced Social Media Links
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-icons a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add click animation
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Track social media clicks
            const platform = this.querySelector('i').className.includes('instagram') ? 'Instagram' :
                           this.querySelector('i').className.includes('whatsapp') ? 'WhatsApp' :
                           this.querySelector('i').className.includes('facebook') ? 'Facebook' : 'Social';
            
            console.log(`User clicked on ${platform} link`);
        });
    });
}

// Enhanced Header scroll effect
let scrollTimer;
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (header) {
        // Clear previous timer
        clearTimeout(scrollTimer);
        
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
        
        // Add scroll class for styling
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
});

// Performance optimizations
function initPerformanceOptimizations() {
    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(function() {
            // Handle scroll-based operations here
        }, 100);
    });
}

// Initialize performance optimizations
initPerformanceOptimizations();

// Loading animation with mobile considerations
window.addEventListener('load', function() {
    // Check if page is loaded from cache
    if (performance.navigation.type === 1) {
        // Page reloaded, show loading animation
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    }
    
    // Remove loading class
    document.body.classList.remove('loading');
    
    // Initialize any deferred functionality
    initDeferredFeatures();
});

function initDeferredFeatures() {
    // Add any features that should load after the main page
    console.log('Deferred features initialized');
}

// Error handling for broken links
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
        const href = e.target.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#')) {
            // Check if the page exists
            fetch(href, { method: 'HEAD' })
                .catch(() => {
                    console.warn(`Page not found: ${href}`);
                    // You could show a user-friendly message here
                });
        }
    }
});

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Navigate menu with arrow keys
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const activeMenu = document.querySelector('.nav-menu.active');
        if (activeMenu) {
            e.preventDefault();
            const menuItems = activeMenu.querySelectorAll('a');
            const currentIndex = Array.from(menuItems).findIndex(item => item === document.activeElement);
            
            if (e.key === 'ArrowDown') {
                const nextIndex = (currentIndex + 1) % menuItems.length;
                menuItems[nextIndex].focus();
            } else if (e.key === 'ArrowUp') {
                const prevIndex = currentIndex <= 0 ? menuItems.length - 1 : currentIndex - 1;
                menuItems[prevIndex].focus();
            }
        }
    }
    
    // Close menu with Escape key
    if (e.key === 'Escape') {
        const activeMenu = document.querySelector('.nav-menu.active');
        if (activeMenu) {
            closeMenu();
        }
    }
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registration successful');
            })
            .catch(function(err) {
                console.log('ServiceWorker registration failed');
            });
    });
}

// Network status detection
window.addEventListener('online', function() {
    document.body.classList.remove('offline');
    console.log('Network connection restored');
});

window.addEventListener('offline', function() {
    document.body.classList.add('offline');
    console.log('Network connection lost');
});

// Page visibility API for better performance
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden, pause animations or heavy operations
        document.body.classList.add('page-hidden');
    } else {
        // Page is visible, resume operations
        document.body.classList.remove('page-hidden');
    }
});

// Export functions for global access if needed
window.JordanHealth = {
    toggleMenu,
    openMenu,
    closeMenu
};
