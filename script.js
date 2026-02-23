// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    
    mobileMenuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.className = 'ri-close-line';
        } else {
            icon.className = 'ri-menu-line';
        }
    });
    
    // Close mobile menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            mobileMenuToggle.querySelector('i').className = 'ri-menu-line';
        });
    });
    
    // Smooth scrolling for all navigation links
    const allNavLinks = [...navLinks, ...mobileNavLinks];
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active navigation link on scroll
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navHeight = document.querySelector('.navbar').offsetHeight;
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Navbar background change on scroll
    function updateNavbarBackground() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = 'none';
        }
    }
    
    window.addEventListener('scroll', function() {
        updateActiveNavLink();
        updateNavbarBackground();
    });
    
    // Animated counters
    function animateCounters() {
        const counters = document.querySelectorAll('[data-target]');
        const options = {
            threshold: 0.5,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.getAttribute('data-target'));
                    const duration = 2000; // 2 seconds
                    const step = target / (duration / 16); // 60fps
                    let current = 0;
                    
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            counter.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 16);
                    
                    observer.unobserve(counter);
                }
            });
        }, options);
        
        counters.forEach(counter => {
            observer.observe(counter);
        });
    }
    
    // Portfolio filtering
    function initPortfolioFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterBtns.forEach(filterBtn => filterBtn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                portfolioItems.forEach(item => {
                    if (filterValue === 'all') {
                        item.style.display = 'block';
                        item.classList.remove('hidden');
                    } else {
                        const categories = item.getAttribute('data-category');
                        if (categories && categories.includes(filterValue)) {
                            item.style.display = 'block';
                            item.classList.remove('hidden');
                        } else {
                            item.style.display = 'none';
                            item.classList.add('hidden');
                        }
                    }
                });
                
                // Add animation delay for filtered items
                setTimeout(() => {
                    const visibleItems = document.querySelectorAll('.portfolio-item:not(.hidden)');
                    visibleItems.forEach((item, index) => {
                        item.style.animationDelay = `${index * 0.1}s`;
                    });
                }, 100);
            });
        });
    }
    
    // Form submissions
    function initForms() {
        // Search form
        const searchForm = document.getElementById('searchForm');
        if (searchForm) {
            searchForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const searchInput = this.querySelector('input');
                const searchTerm = searchInput.value.trim();
                
                if (searchTerm) {
                    // Show loading state
                    const submitBtn = this.querySelector('button');
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Searching...';
                    submitBtn.disabled = true;
                    
                    // Simulate search (replace with actual search logic)
                    setTimeout(() => {
                        alert(`Searching for properties in: ${searchTerm}`);
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        searchInput.value = '';
                    }, 1500);
                }
            });
        }
        
        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(this);
                const data = Object.fromEntries(formData);
                
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual API call)
                setTimeout(() => {
                    alert('Thank you for your message! We will get back to you soon.');
                    this.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 2000);
            });
        }
        
        // Newsletter form
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value.trim();
                
                if (email) {
                    // Show loading state
                    const submitBtn = this.querySelector('button');
                    const originalText = submitBtn.textContent;
                    submitBtn.textContent = 'Subscribing...';
                    submitBtn.disabled = true;
                    
                    // Simulate subscription (replace with actual API call)
                    setTimeout(() => {
                        alert('Successfully subscribed to our newsletter!');
                        emailInput.value = '';
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                }
            });
        }
    }
    
    // Intersection Observer for animations
    function initScrollAnimations() {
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
        
        // Observe elements that should animate on scroll
        const animatedElements = document.querySelectorAll('.card-3d, .service-card, .blog-card, .contact-card, .stat-card, .process-card');
        animatedElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
            observer.observe(el);
        });
    }
    
    // Parallax effect for floating elements
    function initParallaxEffect() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            floatingElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.2);
                element.style.transform = `translateY(${rate * speed}px)`;
            });
        });
    }
    
    // Initialize all functions
    animateCounters();
    initPortfolioFilter();
    initForms();
    initScrollAnimations();
    initParallaxEffect();
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '1';
    });
    
    // Add click effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Add CSS for ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        .hero-img {
            animation: float 6s ease-in-out infinite;
        }
        
        .social-link:hover {
            animation: bounce 0.5s ease;
        }
        
        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            60% {
                transform: translateY(-5px);
            }
        }
        
        .portfolio-item:hover {
            animation: pulse 1s ease-in-out;
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.02);
            }
            100% {
                transform: scale(1);
            }
        }
        
        .blog-card:hover .blog-image img {
            animation: zoom 0.3s ease forwards;
        }
        
        @keyframes zoom {
            to {
                transform: scale(1.1);
            }
        }
        
        /* Loading animation for buttons */
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        .ri-loader-4-line {
            animation: spin 1s linear infinite;
        }
        
        /* Smooth transitions for all interactive elements */
        a, button, .card-3d, .flip-card, .service-card, .blog-card, .contact-card {
            transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        
        /* Enhanced hover effects */
        .process-card:hover {
            transform: translateY(-10px) scale(1.02);
        }
        
        .service-card:hover {
            transform: translateY(-15px) rotateX(5deg);
        }
        
        .achievement-item:hover {
            transform: translateY(-3px) scale(1.05);
        }
        
        /* Text selection */
        ::selection {
            background: rgba(102, 126, 234, 0.3);
            color: #2d3748;
        }
        
        /* Scrollbar styling */
        ::-webkit-scrollbar {
            width: 8px;
        }
        
        ::-webkit-scrollbar-track {
            background: #f1f1f1;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%);
        }
    `;
    document.head.appendChild(style);
    
    // Add smooth page transitions
    let isTransitioning = false;
    
    // Add click handlers for service buttons
    document.querySelectorAll('.service-card .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const serviceTitle = this.closest('.service-card').querySelector('h4').textContent;
            alert(`Learn more about our ${serviceTitle} service. Contact us for detailed information!`);
        });
    });
    
    // Add click handlers for portfolio items
    document.querySelectorAll('.portfolio-item .btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const portfolioTitle = this.closest('.flip-card-back').querySelector('h3').textContent;
            alert(`View details for ${portfolioTitle}. Contact us for more information and scheduling a visit!`);
        });
    });
    
    // Add typing effect for hero title
    function initTypingEffect() {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const text = heroTitle.innerHTML;
            heroTitle.innerHTML = '';
            heroTitle.style.borderRight = '2px solid #fff';
            
            let index = 0;
            function typeText() {
                if (index < text.length) {
                    if (text.charAt(index) === '<') {
                        // Skip HTML tags
                        const endTag = text.indexOf('>', index);
                        heroTitle.innerHTML += text.substring(index, endTag + 1);
                        index = endTag + 1;
                    } else {
                        heroTitle.innerHTML += text.charAt(index);
                        index++;
                    }
                    setTimeout(typeText, 50);
                } else {
                    // Remove cursor after typing is complete
                    setTimeout(() => {
                        heroTitle.style.borderRight = 'none';
                    }, 1000);
                }
            }
            
            // Start typing effect after a short delay
            setTimeout(typeText, 1000);
        }
    }
    
    // Initialize typing effect
    initTypingEffect();
    
    // Add dynamic background gradient
    function initDynamicBackground() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            let mouseX = 0;
            let mouseY = 0;
            
            document.addEventListener('mousemove', function(e) {
                mouseX = (e.clientX / window.innerWidth) * 100;
                mouseY = (e.clientY / window.innerHeight) * 100;
                
                heroSection.style.background = `
                    radial-gradient(circle at ${mouseX}% ${mouseY}%, 
                    rgba(102, 126, 234, 0.8) 0%, 
                    rgba(118, 75, 162, 0.9) 50%, 
                    rgba(102, 126, 234, 1) 100%)
                `;
            });
        }
    }
    
    initDynamicBackground();
    
    console.log('SmartSpace website loaded successfully! 🏠✨');
});