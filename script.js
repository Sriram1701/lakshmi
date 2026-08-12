document.addEventListener("DOMContentLoaded", () => {

    // 1. Mobile Menu Toggle & Auto-Close on Nav Link Click
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active-menu');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.className = navMenu.classList.contains('active-menu') ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            }
        });

        // Close mobile menu when clicking any nav link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (navMenu.classList.contains('active-menu')) {
                    navMenu.classList.remove('active-menu');
                    const icon = hamburger.querySelector('i');
                    if (icon) icon.className = 'fa-solid fa-bars';
                }
            });
        });
    }

    // 2. Smooth Scrolling for all Internal Anchor Links with Header Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    // 3. View All Specialized Services Dropdown Toggle
    const viewAllBtn = document.querySelector('.dropdown-trigger-btn');
    const viewAllContent = document.querySelector('.dropdown-target-grid');

    if (viewAllBtn && viewAllContent) {
        viewAllBtn.addEventListener('click', (e) => {
            e.preventDefault();
            viewAllContent.classList.toggle('show-dropdown');
            const icon = viewAllBtn.querySelector('i');
            if (icon) {
                icon.style.transform = viewAllContent.classList.contains('show-dropdown') ? 'rotate(180deg)' : 'rotate(0deg)';
            }
        });
    }

    // 4. Success Counter Animation
    const counters = document.querySelectorAll('.counter-number');
    const counterSection = document.querySelector('.counter-section');

    const startCounterAnimation = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target') || 0;
            let current = 0;
            const inc = Math.max(1, Math.ceil(target / 120));

            const updateCount = () => {
                current += inc;
                if (current < target) {
                    counter.innerText = current;
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target + "+";
                }
            };
            updateCount();
        });
    };

    if (counterSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startCounterAnimation();
                observer.disconnect();
            }
        }, { threshold: 0.3 });
        observer.observe(counterSection);
    }

    // 5. FAQ Accordion Single-Open Logic
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            if (!answer) return;
            const isOpening = !answer.style.maxHeight;

            // Close all other open FAQ answers
            document.querySelectorAll('.faq-question').forEach(otherQuestion => {
                const otherAnswer = otherQuestion.nextElementSibling;
                if (otherAnswer) otherAnswer.style.maxHeight = null;

                const otherIcon = otherQuestion.querySelector('i');
                if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
            });

            // Open clicked FAQ item if it was closed
            if (isOpening) {
                answer.style.maxHeight = answer.scrollHeight + "px";
                const icon = question.querySelector('i');
                if (icon) icon.style.transform = "rotate(180deg)";
            }
        });
    });

    // 6. Infrastructure Image Rotator
    const imageUrls = [
        "image/clinic-entry.jpg",
        "image/operation-1.jpg",
        "image/reception.jpg",
        "image/operation-2.jpg",
        "image/clinic-night-look.jpg"
    ];

    const altLabels = [
        "Sri Lakshmi Rajagopal Dental Care Clinic",
        "Operation Hall",
        "Reception Area",
        "Operation Chair Room",
        "Clinic Night Look"
    ];

    let currentIndex = 0;
    const mainImg = document.querySelector('.main-premium-pic');
    const subImgs = document.querySelectorAll('.sub-premium-pic');

    function rotateClinicImages() {
        if (!mainImg && subImgs.length === 0) return;
        currentIndex = (currentIndex + 1) % imageUrls.length;

        if (mainImg) {
            mainImg.src = imageUrls[currentIndex];
            mainImg.alt = altLabels[currentIndex];
        }

        if (subImgs.length > 0) {
            subImgs.forEach((img, i) => {
                let subIndex = (currentIndex + 1 + i) % imageUrls.length;
                img.src = imageUrls[subIndex];
                img.alt = altLabels[subIndex];
            });
        }
    }

    if (mainImg || subImgs.length > 0) {
        setInterval(rotateClinicImages, 3500);
    }

    // 7. Universal Image Fallback Handler (Prevents Broken Image Icons)
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function () {
            if (!this.getAttribute('data-fallback-applied')) {
                this.setAttribute('data-fallback-applied', 'true');
                if (this.classList.contains('hero-main-img') || this.classList.contains('main-premium-pic') || this.classList.contains('sub-premium-pic')) {
                    this.src = 'image/background.jpeg';
                } else {
                    this.src = 'image/logo.jpeg';
                }
            }
        });
    });

});