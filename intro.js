// DOM Elements
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');
const backToTop = document.getElementById('backToTop');
const currentYear = document.getElementById('currentYear');
const contactForm = document.getElementById('contactForm');
const navLinksArray = document.querySelectorAll('.nav-link');
const statNumbers = document.querySelectorAll('.stat-number');

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  if (savedTheme === 'dark') {
    document.querySelector('.fa-moon').style.opacity = '0';
    document.querySelector('.fa-sun').style.opacity = '1';
  } else {
    document.querySelector('.fa-moon').style.opacity = '1';
    document.querySelector('.fa-sun').style.opacity = '0';
  }
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Animate icons
  const moonIcon = document.querySelector('.fa-moon');
  const sunIcon = document.querySelector('.fa-sun');
  
  if (newTheme === 'dark') {
    moonIcon.style.transform = 'translateX(-30px)';
    sunIcon.style.transform = 'translateX(0)';
    moonIcon.style.opacity = '0';
    sunIcon.style.opacity = '1';
  } else {
    moonIcon.style.transform = 'translateX(0)';
    sunIcon.style.transform = 'translateX(30px)';
    moonIcon.style.opacity = '1';
    sunIcon.style.opacity = '0';
  }
}

// Mobile Menu
function toggleMenu() {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
}

// Smooth Scroll and Active Navigation
function initSmoothScroll() {
  navLinksArray.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      // Close mobile menu if open
      if (navLinks.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      }
      
      // Smooth scroll to section
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });
}

// Back to Top
function initBackToTop() {
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
// Education Section JavaScript

// Intersection Observer for education section animation
const educationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate');
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
});

// Observe education items
document.querySelectorAll('.education-item').forEach(item => {
  educationObserver.observe(item);
});

// Education progress animation
function animateEducationProgress() {
  const educationItems = document.querySelectorAll('.education-item');
  
  educationItems.forEach((item, index) => {
    const progressBar = item.querySelector('.education-progress');
    if (progressBar) {
      setTimeout(() => {
        progressBar.style.width = '100%';
      }, 300 * index);
    }
  });
}

// Add animation classes to education items on scroll
function animateEducationOnScroll() {
  const educationSection = document.querySelector('.education');
  if (!educationSection) return;
  
  const sectionTop = educationSection.getBoundingClientRect().top;
  const windowHeight = window.innerHeight;
  
  if (sectionTop < windowHeight * 0.8) {
    educationSection.classList.add('animated');
    
    // Animate education items with delay
    const educationItems = document.querySelectorAll('.education-item');
    educationItems.forEach((item, index) => {
      setTimeout(() => {
        item.classList.add('show');
      }, 300 * index);
    });
    
    // Remove event listener after animation
    window.removeEventListener('scroll', animateEducationOnScroll);
  }
}

// Add this CSS dynamically for education animations
function addEducationAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    .education-item {
      opacity: 0;
      transform: translateX(-30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .education-item.show {
      opacity: 1;
      transform: translateX(0);
    }
    
    .education-content {
      position: relative;
      overflow: hidden;
    }
    
    .education-content::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 0;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(74, 108, 247, 0.05), transparent);
      transition: width 0.6s ease;
    }
    
    .education-item.show .education-content::before {
      width: 100%;
    }
    
    .highlight-list li {
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .education-item.show .highlight-list li {
      opacity: 1;
      transform: translateY(0);
    }
    
    .education-item.show .highlight-list li:nth-child(1) { transition-delay: 0.1s; }
    .education-item.show .highlight-list li:nth-child(2) { transition-delay: 0.2s; }
    .education-item.show .highlight-list li:nth-child(3) { transition-delay: 0.3s; }
    .education-item.show .highlight-list li:nth-child(4) { transition-delay: 0.4s; }
    
    .achievement-tag {
      opacity: 0;
      transform: scale(0.8);
      transition: opacity 0.3s ease, transform 0.3s ease;
    }
    
    .education-item.show .achievement-tag {
      opacity: 1;
      transform: scale(1);
    }
    
    .education-item.show .achievement-tag:nth-child(1) { transition-delay: 0.2s; }
    .education-item.show .achievement-tag:nth-child(2) { transition-delay: 0.3s; }
    .education-item.show .achievement-tag:nth-child(3) { transition-delay: 0.4s; }
    
    .education-institution {
      position: relative;
      overflow: hidden;
    }
    
    .education-institution::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: -100%;
      width: 100%;
      height: 2px;
      background: var(--primary-color);
      transition: left 0.4s ease;
    }
    
    .education-item.show .education-institution::after {
      left: 0;
    }
  `;
  document.head.appendChild(style);
}

// Add progress bars to education items
function addEducationProgressBars() {
  const educationItems = document.querySelectorAll('.education-item');
  
  educationItems.forEach((item, index) => {
    // Calculate progress based on completion (you can adjust this)
    const progress = index === 0 ? 80 : index === 1 ? 100 : 100; // Current study is 80% complete
    
    const progressBar = document.createElement('div');
    progressBar.className = 'education-progress';
    progressBar.style.cssText = `
      position: absolute;
      bottom: 0;
      left: 0;
      height: 3px;
      width: 0;
      background: linear-gradient(90deg, var(--primary-color), #6a82fb);
      transition: width 1.5s ease ${index * 0.2}s;
      border-radius: 0 0 15px 15px;
    `;
    
    item.querySelector('.education-content').appendChild(progressBar);
    
    // Animate progress bar when item comes into view
    setTimeout(() => {
      progressBar.style.width = `${progress}%`;
    }, 100);
  });
}

// Initialize education section
function initEducationSection() {
  // Add animations
  addEducationAnimations();
  
  // Add progress bars
  addEducationProgressBars();
  
  // Start animation on scroll
  window.addEventListener('scroll', animateEducationOnScroll);
  
  // Trigger once on load
  animateEducationOnScroll();
}

// Call initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', initEducationSection);

// Reinitialize when theme changes (if you have theme toggle)
document.addEventListener('themeChanged', initEducationSection);
// Animated Counter
function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numberElement = entry.target;
        const target = parseInt(numberElement.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            clearInterval(timer);
            current = target;
          }
          numberElement.textContent = Math.floor(current) + (numberElement.textContent.includes('+') ? '+' : '');
        }, 16);
        
        observer.unobserve(numberElement);
      }
    });
  }, { threshold: 0.5 });
  
  statNumbers.forEach(number => observer.observe(number));
}

// Form Submission
function initContactForm() {
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      // Success feedback
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = 'var(--success-color)';
      
      // Reset form
      this.reset();
      
      // Reset button after 3 seconds
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

// Intersection Observer for Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements with animation classes
  document.querySelectorAll('.project-card, .glass-card, .stat').forEach(el => {
    el.style.animationPlayState = 'paused';
    el.style.animationDelay = Math.random() * 0.5 + 's';
    observer.observe(el);
  });
}

// Set Current Year
function setCurrentYear() {
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
}

// Initialize everything when DOM loads
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initSmoothScroll();
  initBackToTop();
  initCounters();
  initContactForm();
  initScrollAnimations();
  setCurrentYear();
  
  // Event Listeners
  themeToggle.addEventListener('click', toggleTheme);
  menuToggle.addEventListener('click', toggleMenu);
  
  // Close menu when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && 
        !e.target.closest('.nav-links') && 
        !e.target.closest('.menu-toggle') &&
        navLinks.classList.contains('active')) {
      toggleMenu();
    }
  });
  
  // Update active nav link on scroll
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY + 100;
    
    navLinksArray.forEach(link => {
      const section = document.querySelector(link.getAttribute('href'));
      if (!section) return;
      
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  });
});

// Add floating particles background
function initParticles() {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles-container';
  particlesContainer.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
  `;
  document.body.appendChild(particlesContainer);
  
  const particleCount = window.innerWidth < 768 ? 15 : 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: absolute;
      background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
      border-radius: 50%;
      opacity: 0.1;
    `;
    
    const size = Math.random() * 100 + 20;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    
    // Animation
    const animationDuration = Math.random() * 20 + 10;
    particle.style.animation = `float ${animationDuration}s ease-in-out infinite`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    particlesContainer.appendChild(particle);
  }
}

// Initialize particles
window.addEventListener('load', initParticles);

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navLinks.classList.contains('active')) {
    toggleMenu();
  }
  
  if (e.key === 't' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    toggleTheme();
  }
});