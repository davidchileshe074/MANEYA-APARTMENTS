document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Removal
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            document.body.style.overflow = 'auto';
            initAnimations();
        }, 1000);
    });

    // 2. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // 4. Scroll Reveal Animation
    const initAnimations = () => {
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    };

    // 5. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for sticky nav
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navLinks.classList.remove('active');
                mobileMenu.classList.remove('active');
            }
        });
    });

    // 6. Lightbox Logic
    window.openLightbox = (src) => {
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightbox-img');
        lightbox.style.display = 'flex';
        lightboxImg.src = src;
        document.body.style.overflow = 'hidden';
    };

    window.closeLightbox = () => {
        const lightbox = document.getElementById('lightbox');
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') closeLightbox();
    });

    // 7. Testimonial Slider
    const testimonials = [
        { text: "A hidden gem in Kabwe. The apartment was spotless and modern.", name: "Chileshe M." },
        { text: "Perfect for family stays. Excellent security and helpful staff.", name: "Sarah J." },
        { text: "The best value for money in town. Luxury finishes throughout.", name: "David K." }
    ];
    let currentT = 0;
    const tSlider = document.querySelector('.testimonial-slider');
    function updateT() {
        if (!tSlider) return;
        const item = testimonials[currentT];
        tSlider.innerHTML = `<div class="testimonial-item active"><div class="stars">★★★★★</div><p>"${item.text}"</p><span class="guest-name">— ${item.name}</span></div>`;
        currentT = (currentT + 1) % testimonials.length;
    }
    setInterval(updateT, 5000);
    updateT();

    // 8. FAQ Accordion
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
        });
    });

    // 9. Contact Form
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                formStatus.innerHTML = 'Thank you! Your message has been sent.';
                formStatus.className = 'success';
                contactForm.reset();
                btn.innerText = 'Send Inquiry';
                btn.disabled = false;
            }, 2000);
        });
    }
});
