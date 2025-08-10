 document.addEventListener('DOMContentLoaded', function() {
        
        // Register GSAP plugins
        gsap.registerPlugin(ScrollTrigger);

        // ==========================================================================
        // 0. General Setup
        // ==========================================================================

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Header scroll effect
        const header = document.querySelector('.header');
        ScrollTrigger.create({
            start: 'top -80',
            end: 99999,
            toggleClass: {className: 'scrolled', targets: '.header'}
        });


        // ==========================================================================
        // 1. Hero Section Animations
        // ==========================================================================
        const tlHero = gsap.timeline();

        // Initial entrance animation for text
        tlHero.from('.hero-title, .hero-subtitle, .cta-button', {
            opacity: 0,
            y: 50,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Initial entrance for food items
        gsap.from('.hero-food', {
            y: 100,
            x: (i) => (i % 2 === 0 ? -100 : 100), // Alternate starting side
            opacity: 0,
            scale: 0.5,
            rotate: () => Math.random() * 90 - 45, // Random rotation
            duration: 1.5,
            stagger: 0.15,
            ease: 'elastic.out(1, 0.5)',
            delay: 0.5
        });

        // Parallax scroll effect for food items
        const foodItems = gsap.utils.toArray('.hero-food');
        foodItems.forEach(item => {
            gsap.to(item, {
                y: (i, target) => ScrollTrigger.maxScroll(window) * (parseFloat(target.dataset.speed) || Math.random() * 0.5 - 0.25),
                z: () => Math.random() * 500 - 250, // 3D depth
                rotation: () => Math.random() * 360,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true // Smooth scrubbing
                }
            });
        });

        // ==========================================================================
        // 2. Section Title Animations
        // ==========================================================================
        const sectionTitles = gsap.utils.toArray('.section-title');
        sectionTitles.forEach(title => {
            gsap.from(title, {
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: title,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // ==========================================================================
        // 3. Menu Card Animations
        // ==========================================================================
        const menuCards = gsap.utils.toArray('.menu-card');

        // Staggered entrance animation
        gsap.from(menuCards, {
            opacity: 0,
            y: 50,
            scale: 0.9,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
                trigger: '.menu-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        // Hover animation for menu cards
        menuCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                gsap.to(card, { 
                    y: -15, 
                    scale: 1.05, 
                    boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)',
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
            card.addEventListener('mouseleave', () => {
                gsap.to(card, { 
                    y: 0, 
                    scale: 1, 
                    boxShadow: '0 5px 15px var(--shadow-color)',
                    duration: 0.3, 
                    ease: 'power2.out' 
                });
            });
        });

        // ==========================================================================
        // 4. Special Deals 3D Flip Card Animation
        // ==========================================================================
        const dealCards = gsap.utils.toArray('.deal-card');
        dealCards.forEach(card => {
            let isFlipped = false;
            
            // Set initial 3D state
            gsap.set(card, { transformStyle: 'preserve-3d', transformPerspective: 1000 });
            
            card.addEventListener('click', () => {
                isFlipped = !isFlipped;
                gsap.to(card, {
                    rotationY: isFlipped ? 180 : 0,
                    duration: 0.7,
                    ease: 'power2.inOut'
                });
            });
            
            // Entrance animation
            gsap.from(card.parentElement, {
                opacity: 0,
                y: 100,
                scale: 0.8,
                rotationX: -45,
                duration: 0.8,
                scrollTrigger: {
                    trigger: card.parentElement,
                    start: 'top 85%',
                    toggleActions: 'play none none none'
                }
            });
        });

        // ==========================================================================
        // 5. About Us Text Reveal Animation
        // ==========================================================================
        const aboutText = document.querySelector('.about-text p');
        // Split text into words wrapped in spans
        aboutText.innerHTML = aboutText.textContent.split(' ').map(word => `<span>${word}</span>`).join(' ');

        gsap.from('.about-text span', {
            opacity: 0,
            y: 30,
            rotationX: -90,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '.about-text',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        
        gsap.from('.about-image', {
            opacity: 0,
            x: -100,
            rotation: -15,
            duration: 1,
            ease: 'power3.out',
             scrollTrigger: {
                trigger: '.about-content',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        

        // ==========================================================================
        // 6. Testimonials Fade-In Animation
        // ==========================================================================
        gsap.from('.testimonial-card', {
            opacity: 0,
            y: 50,
            duration: 0.6,
            stagger: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.testimonials-grid',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });

        // ==========================================================================
        // 7. Contact Form Animation
        // ==========================================================================
        gsap.from('.form-group, .form-button', {
            opacity: 0,
            y: 50,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '.contact-form',
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
        
    });