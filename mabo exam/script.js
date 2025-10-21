// Professional JavaScript for portfolio functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', function() {
            navbar.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.navbar a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbar.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    // Resume Modal functionality
    const resumeModal = document.getElementById('resumeModal');
    const resumeBtns = document.querySelectorAll('.resume-btn');
    const closeModal = document.querySelector('.close-modal');

    // Open resume modal
    resumeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            resumeModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close resume modal
    closeModal.addEventListener('click', function() {
        resumeModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === resumeModal) {
            resumeModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Active navigation highlighting
    function updateActiveNav() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navbar a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    }

    // Typing effect function
    function typeEffect() {
        const typedText = document.querySelector('.typed-text');
        if (!typedText) return;
        
        const texts = [
            { text: 'Web Developer', color: '#ff6b6b' },
            { text: 'UI/UX Designer', color: '#4ecdc4' },
            { text: 'Student', color: '#45b7d1' }
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        function type() {
            const current = texts[textIndex];
            
            if (isDeleting) {
                // Delete text
                typedText.textContent = current.text.substring(0, charIndex - 1);
                charIndex--;
            } else {
                // Type text
                typedText.textContent = current.text.substring(0, charIndex + 1);
                charIndex++;
            }

            // Apply color to the current text
            typedText.style.color = current.color;

            // Existing typing logic
            if (!isDeleting && charIndex === current.text.length) {
                isDeleting = true;
                setTimeout(type, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 500);
            } else {
                setTimeout(type, isDeleting ? 100 : 150);
            }
        }
        
        // Start typing
        setTimeout(type, 1000);
    }

    // Scroll animations
    function animateOnScroll() {
        const elements = document.querySelectorAll('.timeline-item, .project-card, .work-item, .lab-item, .resume-section');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Animate skill bars when in view
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-level');
        const skillsSection = document.querySelector('.skills-section');
        
        if (!skillsSection) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            skillBars.forEach(bar => {
                const level = bar.getAttribute('data-level');
                bar.style.width = level + '%';
            });
        }
    }

    // Contact form validation
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = contactForm.querySelector('input[type="text"]').value;
                const email = contactForm.querySelector('input[type="email"]').value;
                const subject = contactForm.querySelector('input[placeholder="Subject"]').value;
                const message = contactForm.querySelector('textarea').value;
                
                // Simple validation
                if (name && email && subject && message) {
                    // Show success message
                    alert('Thank you for your message! I will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('Please fill in all fields.');
                }
            });
        }
    }

    // Initialize animations
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.timeline-item, .project-card, .work-item, .lab-item, .resume-section');
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        // Set skill bars to 0 initially
        const skillBars = document.querySelectorAll('.skill-level');
        skillBars.forEach(bar => {
            bar.style.width = '0';
            bar.style.transition = 'width 1s ease-in-out';
        });
    }
    

    // Initialize everything
    function init() {
        initAnimations();
        typeEffect();
        initContactForm();
        
        // Event listeners
        window.addEventListener('scroll', function() {
            updateActiveNav();
            animateOnScroll();
            animateSkillBars();
        });
        
        // Initial check
        updateActiveNav();
        animateOnScroll();
        animateSkillBars();
    }

    // Start the application
    init();
});