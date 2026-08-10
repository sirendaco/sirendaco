/* ========================================
   Beijing Sirenda Trade Co., Ltd.
   Main JavaScript File
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // 1. Loading Screen
    // ========================================
    const loader = document.querySelector('.loader');
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
        }, 800);
    });
    
    // ========================================
    // 2. Scroll Progress Bar
    // ========================================
    const scrollProgress = document.querySelector('.scroll-progress');
    
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }
    }
    
    window.addEventListener('scroll', updateScrollProgress);
    
    // ========================================
    // 3. Header Scroll Effect
    // ========================================
    const header = document.querySelector('.header');
    
    function handleHeaderScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleHeaderScroll);
    
    // ========================================
    // 4. Scroll Animations
    // ========================================
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .animate-left, .animate-right, .animate-scale, .stagger-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
    
    // ========================================
    // 5. Mobile Menu Toggle
    // ========================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (navMenu) {
                navMenu.classList.toggle('active');
            }
        });
    }
    
    // ========================================
    // 6. Counter Animation
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-value'));
        const suffix = element.getAttribute('data-suffix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        function updateCounter() {
            current += step;
            
            if (current < target) {
                if (target >= 1000000) {
                    element.textContent = Math.floor(current / 1000000).toLocaleString() + 'M' + suffix;
                } else if (target >= 1000) {
                    element.textContent = Math.floor(current / 1000).toLocaleString() + 'K' + suffix;
                } else {
                    element.textContent = Math.floor(current) + suffix;
                }
                requestAnimationFrame(updateCounter);
            } else {
                if (target >= 1000000) {
                    element.textContent = (target / 1000000).toLocaleString() + 'M' + suffix;
                } else if (target >= 1000) {
                    element.textContent = (target / 1000).toLocaleString() + 'K' + suffix;
                } else {
                    element.textContent = target + suffix;
                }
            }
        }
        
        updateCounter();
    }
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(function(stat) {
        counterObserver.observe(stat);
    });
    
    // ========================================
    // 7. Smooth Scroll for Anchor Links
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ========================================
    // 8. Form Validation
    // ========================================
    const contactForm = document.querySelector('form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(function(input) {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e94560';
                } else {
                    input.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                }
            });
            
            if (isValid) {
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    // ========================================
    // 9. Parallax Effect for Hero
    // ========================================
    const heroSection = document.querySelector('.hero');
    const heroOrbs = document.querySelectorAll('.hero-orb');
    
    if (heroSection && heroOrbs.length > 0) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * 0.3;
            
            heroOrbs.forEach(function(orb, index) {
                if (index === 0) {
                    orb.style.transform = 'translateY(' + rate + 'px)';
                } else {
                    orb.style.transform = 'translateY(' + (rate * 0.5) + 'px)';
                }
            });
        });
    }
    
    // ========================================
    // 10. Magnetic Button Effect
    // ========================================
    const magneticBtns = document.querySelectorAll('.magnetic-btn');
    
    magneticBtns.forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = 'translate(' + (x * 0.1) + 'px, ' + (y * 0.1) + 'px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0, 0)';
        });
    });
    
    // ========================================
    // 11. Reveal Animations
    // ========================================
    const revealElements = document.querySelectorAll('.audi-reveal, .reveal-up, .reveal-left, .reveal-scale');
    
    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });
    
    // ========================================
    // 12. Active Navigation Link
    // ========================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(function(link) {
        const linkPage = link.getAttribute('href');
        
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // ========================================
    // 13. Performance: Throttle Scroll Events
    // ========================================
    let ticking = false;
    
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateScrollProgress();
                handleHeaderScroll();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // ========================================
    // 14. Preload Images (if any)
    // ========================================
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(function(img) {
        imageObserver.observe(img);
    });
    
    // ========================================
    // 15. Newsletter Form (if exists)
    // ========================================
    const newsletterForm = document.querySelector('form');
    
    if (newsletterForm && newsletterForm.querySelector('input[type="email"]')) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value.trim()) {
                alert('Thank you for subscribing! You will receive our latest updates.');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
    
    console.log('Beijing Sirenda Trade Co., Ltd. - Website Loaded Successfully');
});
