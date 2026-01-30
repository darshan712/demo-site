/*
    RADIANT GOLD - JAVASCRIPT FILE
    Interactivity and Functionality
*/

// ==========================================
// DOCUMENT READY / INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeCollectionFilters();
    initializeModalHandlers();
    initializeFormHandlers();
    initializeSmoothScroll();
    updateGoldRates();
});

// ==========================================
// COLLECTION FILTER FUNCTIONALITY
// ==========================================

function initializeCollectionFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const collectionItems = document.querySelectorAll('.collection-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter items
            collectionItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ==========================================
// MODAL HANDLERS
// ==========================================

function initializeModalHandlers() {
    const modalButtons = document.querySelectorAll('.view-details-btn');

    modalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemName = this.getAttribute('data-item');
            const modal = document.getElementById('itemModal');
            const modalTitle = document.getElementById('modalItemName');

            if (modalTitle) {
                modalTitle.textContent = itemName;
            }
        });
    });
}

// ==========================================
// FORM HANDLERS
// ==========================================

function initializeFormHandlers() {
    const form = document.getElementById('enquiryForm');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            const whatsappCheckbox = document.getElementById('whatsapp').checked;

            // Validate form
            if (!name || !phone || !subject || !message) {
                showAlert('Please fill in all required fields', 'warning');
                return;
            }

            // Validate phone number (basic check)
            if (!/^\+?[0-9]{10,}$/.test(phone.replace(/[-\s]/g, ''))) {
                showAlert('Please enter a valid phone number', 'warning');
                return;
            }

            // If WhatsApp is checked, open WhatsApp
            if (whatsappCheckbox) {
                const whatsappMessage = `Hello Radiant Gold,\n\nName: ${name}\nPhone: ${phone}\nSubject: ${subject}\n\nMessage: ${message}`;
                const whatsappUrl = `https://wa.me/918657673226?text=${encodeURIComponent(whatsappMessage)}`;
                window.open(whatsappUrl, '_blank');
            }

            // Show success message
            showAlert('Thank you for your inquiry! We will contact you soon.', 'success');

            // Reset form
            form.reset();
        });
    }
}

// ==========================================
// SMOOTH SCROLL FUNCTIONALITY
// ==========================================

function initializeSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href !== '#' && href !== '#!') {
                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

// ==========================================
// ALERT NOTIFICATIONS
// ==========================================

function showAlert(message, type = 'info') {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.setAttribute('role', 'alert');
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '100px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.minWidth = '300px';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    document.body.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ==========================================
// GOLD RATE UPDATES (PLACEHOLDER)
// ==========================================

function updateGoldRates() {
    // This function can be connected to a live gold rate API in the future
    // For now, it serves as a placeholder for dynamic rate updates

    const rates = {
        '24k': Math.floor(7350 + Math.random() * 200),
        '22k': Math.floor(6750 + Math.random() * 200),
        '18k': Math.floor(5500 + Math.random() * 200),
        'silver': Math.floor(90 + Math.random() * 20)
    };

    // Optional: Uncomment to update rates dynamically
    /*
    const rateDisplay24k = document.querySelector('[data-rate="24k"]');
    if (rateDisplay24k) {
        rateDisplay24k.textContent = `₹${rates['24k']}/gm`;
    }
    */
}

// ==========================================
// NAVBAR ACTIVE STATE
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentLocation.includes(href) && href !== '#') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// ==========================================
// LAZY LOAD IMAGES (Performance Optimization)
// ==========================================

function initializeLazyLoad() {
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
}

// ==========================================
// SCROLL TO TOP BUTTON
// ==========================================

window.addEventListener('scroll', function() {
    const scrollButton = document.getElementById('scrollTopBtn');

    if (scrollButton) {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==========================================
// MOBILE MENU CLOSE ON LINK CLICK
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarNav = document.querySelector('.navbar-collapse');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarNav.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    if (window.scrollY > 20) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// ==========================================
// FORM VALIDATION
// ==========================================

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhoneNumber(phone) {
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// ==========================================
// ANALYTICS TRACKING (Optional)
// ==========================================

function trackEvent(eventName, eventData = {}) {
    // This function can be used to track user interactions
    // Can be integrated with Google Analytics or other tracking services
    console.log(`Event tracked: ${eventName}`, eventData);
}

// Track WhatsApp clicks
document.addEventListener('click', function(e) {
    if (e.target.closest('a[href*="wa.me"]')) {
        trackEvent('whatsapp_click', {
            page: window.location.pathname
        });
    }
});

// Track call button clicks
document.addEventListener('click', function(e) {
    if (e.target.closest('a[href^="tel:"]')) {
        trackEvent('call_click', {
            page: window.location.pathname
        });
    }
});

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Debounce function for performance optimization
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

// Format currency
function formatCurrency(amount, currency = 'INR') {
    const formatter = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
    return formatter.format(amount);
}

// ==========================================
// INITIALIZATION COMPLETE
// ==========================================

console.log('Radiant Gold - JavaScript initialized successfully');
