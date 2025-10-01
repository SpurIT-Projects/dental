// Main JavaScript for Dental Clinic Website

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all components
    initScrollToTop();
    initSmoothScrolling();
    initMobileMenu();
    initAppointmentModal();
    initHeaderScroll();
    initActiveNavigation();
    initFormHandlers();
    
});

// Scroll to Top Button
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    
    if (!scrollToTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when clicked
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip empty href or just "#"
            if (href === '#' || href === '') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });
}

// Mobile Menu
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('nav');
    
    if (!mobileMenuToggle) return;
    
    // Create mobile menu if it doesn't exist
    let mobileNav = document.querySelector('.mobile-nav');
    if (!mobileNav) {
        mobileNav = createMobileMenu();
    }
    
    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu
    const mobileNavClose = mobileNav.querySelector('.mobile-nav-close');
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', closeMobileMenu);
    }
    
    // Close mobile menu when clicking outside
    mobileNav.addEventListener('click', function(e) {
        if (e.target === mobileNav) {
            closeMobileMenu();
        }
    });
}

function createMobileMenu() {
    const navList = document.querySelector('.nav-list');
    if (!navList) return null;
    
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.innerHTML = `
        <div class="mobile-nav-header">
            <div class="logo">
                <h3><i class="fas fa-tooth"></i> Dental Clinic</h3>
            </div>
            <button class="mobile-nav-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <ul class="mobile-nav-list">
            ${Array.from(navList.children).map(li => {
                const link = li.querySelector('a');
                return `<li><a href="${link.href}" class="mobile-nav-link">${link.textContent}</a></li>`;
            }).join('')}
        </ul>
        <div style="margin-top: 2rem;">
            <a href="tel:+375293800646" class="btn btn-primary btn-large" style="width: 100%; justify-content: center;">
                <i class="fas fa-phone"></i>
                Позвонить
            </a>
        </div>
    `;
    
    document.body.appendChild(mobileNav);
    return mobileNav;
}

function closeMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Appointment Modal
function initAppointmentModal() {
    const appointmentBtns = document.querySelectorAll('.appointment-btn, .btn:contains("Записаться")');
    
    // Create modal if it doesn't exist
    let modal = document.querySelector('.appointment-modal');
    if (!modal) {
        modal = createAppointmentModal();
    }
    
    // Open modal when appointment buttons are clicked
    appointmentBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Close modal
    const modalClose = modal.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeAppointmentModal);
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeAppointmentModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeAppointmentModal();
        }
    });
}

function createAppointmentModal() {
    const modal = document.createElement('div');
    modal.className = 'modal appointment-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">
                <i class="fas fa-times"></i>
            </button>
            <h3>Записаться на прием</h3>
            <form class="appointment-form">
                <div class="form-group">
                    <label class="form-label">Имя *</label>
                    <input type="text" name="name" class="form-input" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Телефон *</label>
                    <input type="tel" name="phone" class="form-input" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" name="email" class="form-input">
                </div>
                <div class="form-group">
                    <label class="form-label">Услуга</label>
                    <select name="service" class="form-select">
                        <option value="">Выберите услугу</option>
                        <option value="consultation">Консультация</option>
                        <option value="hygiene">Гигиена и профилактика</option>
                        <option value="therapy">Терапевтическая стоматология</option>
                        <option value="aesthetic">Эстетическая стоматология</option>
                        <option value="orthodontics">Ортодонтия</option>
                        <option value="prosthetics">Протезирование</option>
                        <option value="surgery">Хирургическая стоматология</option>
                        <option value="implantation">Имплантация зубов</option>
                        <option value="emergency">Экстренная помощь</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Предпочитаемая дата</label>
                    <input type="date" name="date" class="form-input" min="${new Date().toISOString().split('T')[0]}">
                </div>
                <div class="form-group">
                    <label class="form-label">Комментарий</label>
                    <textarea name="comment" class="form-textarea" placeholder="Опишите ваши пожелания или проблемы"></textarea>
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-outline" onclick="closeAppointmentModal()">Отмена</button>
                    <button type="submit" class="btn btn-primary">Отправить заявку</button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    return modal;
}

function closeAppointmentModal() {
    const modal = document.querySelector('.appointment-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add shadow when scrolled
        if (scrollTop > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}

// Active Navigation Highlighting
function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    if (!navLinks.length || !sections.length) return;
    
    function updateActiveNavigation() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.scrollY;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', throttle(updateActiveNavigation, 100));
}

// Form Handlers
function initFormHandlers() {
    const appointmentForm = document.querySelector('.appointment-form');
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    }
}

function handleAppointmentSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validation
    if (!data.name || !data.phone) {
        showMessage('Пожалуйста, заполните обязательные поля', 'error');
        return;
    }
    
    // Phone validation
    const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
        showMessage('Пожалуйста, введите корректный номер телефона', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Отправка...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        showMessage('Ваша заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Close modal after success
        setTimeout(() => {
            closeAppointmentModal();
        }, 2000);
    }, 1500);
}

// Utility Functions
function showMessage(text, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const message = document.createElement('div');
    message.className = `message message-${type}`;
    message.textContent = text;
    
    const form = document.querySelector('.appointment-form');
    if (form) {
        form.insertBefore(message, form.firstChild);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            message.remove();
        }, 5000);
    }
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Page Transition Effect
function initPageTransitions() {
    // Add fade-in effect to sections when they come into view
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
    
    // Observe all service cards and advantage cards
    const animatedElements = document.querySelectorAll('.service-card, .advantage-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Initialize page transitions when DOM is loaded
document.addEventListener('DOMContentLoaded', initPageTransitions);

// Auto-scroll to top when page changes (for SPA navigation)
window.addEventListener('beforeunload', function() {
    window.scrollTo(0, 0);
});

// Handle click events for buttons that should trigger appointment modal
document.addEventListener('click', function(e) {
    const target = e.target.closest('button, a');
    if (!target) return;
    
    const text = target.textContent.toLowerCase();
    if (text.includes('записаться') || text.includes('консультацию') || target.classList.contains('appointment-btn')) {
        e.preventDefault();
        const modal = document.querySelector('.appointment-modal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
});

// Handle service link clicks (placeholder functionality)
document.addEventListener('click', function(e) {
    const serviceLink = e.target.closest('.service-link');
    if (serviceLink) {
        e.preventDefault();
        // You can add navigation to service pages here
        console.log('Navigate to service:', serviceLink.closest('.service-card').querySelector('h3').textContent);
    }
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease-in-out';
    });
});