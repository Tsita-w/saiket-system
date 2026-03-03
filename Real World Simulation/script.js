// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Hero Email Form
const emailInput = document.getElementById('emailInput');
const startBtn = document.getElementById('startBtn');

startBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();

    if (email && isValidEmail(email)) {
        // Animate button
        startBtn.style.background = '#28a745';
        startBtn.textContent = 'Welcome aboard! ✓';

        // Reset after 3 seconds
        setTimeout(() => {
            startBtn.style.background = '#1a1a1a';
            startBtn.textContent = 'Start now';
            emailInput.value = '';
        }, 3000);
    } else {
        // Show error state
        emailInput.style.borderColor = '#dc3545';
        emailInput.placeholder = 'Please enter a valid email';

        setTimeout(() => {
            emailInput.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            emailInput.placeholder = 'Email address';
        }, 3000);
    }
});

// Payment Form Interaction
const payBtn = document.getElementById('payBtn');
const successBtn = document.getElementById('successBtn');

payBtn.addEventListener('click', (e) => {
    e.preventDefault();

    // Simulate payment processing
    payBtn.textContent = 'Processing...';
    payBtn.style.background = '#ffc107';
    payBtn.disabled = true;

    setTimeout(() => {
        payBtn.style.display = 'none';
        successBtn.style.display = 'block';

        // Reset after 4 seconds
        setTimeout(() => {
            payBtn.style.display = 'block';
            successBtn.style.display = 'none';
            payBtn.textContent = 'Pay $49';
            payBtn.style.background = '#1a1a1a';
            payBtn.disabled = false;
        }, 4000);
    }, 2000);
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
const newsletterSuccess = document.getElementById('newsletterSuccess');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(newsletterForm);
    const email = formData.get('email') || newsletterForm.querySelector('input[type="email"]').value;

    if (email && isValidEmail(email)) {
        newsletterForm.style.display = 'none';
        newsletterSuccess.style.display = 'block';

        // Reset after 5 seconds
        setTimeout(() => {
            newsletterForm.style.display = 'flex';
            newsletterSuccess.style.display = 'none';
            newsletterForm.reset();
        }, 5000);
    }
});

// Revenue Chart Animation
const canvas = document.getElementById('revenueChart');
const ctx = canvas.getContext('2d');

function drawChart() {
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Chart data points
    const dataPoints = [20, 45, 30, 60, 40, 80, 65, 90, 75, 95];
    const maxValue = Math.max(...dataPoints);

    // Draw grid lines
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    // Draw chart line
    ctx.strokeStyle = '#635bff';
    ctx.lineWidth = 3;
    ctx.beginPath();

    dataPoints.forEach((point, index) => {
        const x = (width / (dataPoints.length - 1)) * index;
        const y = height - (point / maxValue) * height;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw data points
    ctx.fillStyle = '#635bff';
    dataPoints.forEach((point, index) => {
        const x = (width / (dataPoints.length - 1)) * index;
        const y = height - (point / maxValue) * height;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fill();
    });
}

// Animate chart on load
window.addEventListener('load', () => {
    setTimeout(drawChart, 1000);
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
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

// Observe elements for animation
document.querySelectorAll('.product-section, .company-logo').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Tab switching functionality
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all tabs
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        // Add active class to clicked tab
        tab.classList.add('active');

        // Redraw chart with animation
        setTimeout(drawChart, 300);
    });
});

// Utility function for email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add loading states and micro-interactions
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});