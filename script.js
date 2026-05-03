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
        { text: "A hidden gem in Kabwe. The apartment was spotless, modern, and much more comfortable than any hotel I've stayed at in the area.", name: "Chileshe M." },
        { text: "Perfect for family stays. The rooms were spacious, the area felt safe, and the staff were very helpful.", name: "Sarah J." },
        { text: "The best value for money in town. Luxury finishes throughout and everything we needed was already there.", name: "David K." },
        { text: "I stayed for work and loved how quiet it was. Reliable Wi-Fi, comfortable bedding, and easy access around Kabwe.", name: "Brian M." },
        { text: "The kitchen made our stay so convenient. We could cook, relax, and enjoy the privacy of a real apartment.", name: "Grace N." },
        { text: "Clean rooms, secure parking, and a peaceful neighborhood. It felt safe and well looked after from arrival to check-out.", name: "Patrick S." },
        { text: "Beautiful place for a short stay. The apartment looked exactly like the photos and the booking process was simple.", name: "Natasha C." },
        { text: "Great location behind Urban Bliss. The apartment was neat, modern, and ideal for visiting family in Kabwe.", name: "Mumba K." }
    ];
    let currentT = 0;
    const tSlider = document.querySelector('.testimonial-slider');
    function updateT() {
        if (!tSlider) return;
        const item = testimonials[currentT];
        tSlider.innerHTML = `
            <div class="testimonial-item active">
                <div class="stars" aria-label="5 star review">
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                    <i class="fas fa-star"></i>
                </div>
                <p>"${item.text}"</p>
                <span class="guest-name">- ${item.name}</span>
            </div>
        `;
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
        const whatsappNumber = '260977593138';
        const formatDate = (value) => {
            if (!value) return 'Not specified';

            const [year, month, day] = value.split('-').map(Number);
            return new Intl.DateTimeFormat('en-ZM', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
            }).format(new Date(year, month - 1, day));
        };

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const formData = new FormData(contactForm);
            const checkin = formData.get('checkin');
            const checkout = formData.get('checkout');

            if (checkin && checkout && checkout <= checkin) {
                formStatus.textContent = 'Please choose a check-out date after your check-in date.';
                formStatus.className = 'error';
                return;
            }

            const bookingMessage = [
                'Hello Maneya Apartments, I would like to book a stay.',
                '',
                `Name: ${formData.get('name')}`,
                `Email: ${formData.get('email')}`,
                `Phone: ${formData.get('phone')}`,
                `Check-in: ${formatDate(checkin)}`,
                `Check-out: ${formatDate(checkout)}`,
                `Guests: ${formData.get('guests')}`,
                `Details: ${formData.get('message') || 'No extra details'}`
            ].join('\n');

            btn.innerText = 'Opening WhatsApp...';
            btn.disabled = true;
            formStatus.textContent = 'Opening WhatsApp with your booking details.';
            formStatus.className = 'success';

            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`, '_blank', 'noopener,noreferrer');

            setTimeout(() => {
                btn.innerText = 'Send via WhatsApp';
                btn.disabled = false;
            }, 800);
        });
    }
});
