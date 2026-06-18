// =============================================
// INITIALIZATION
// =============================================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize AOS
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100
  });

  // Initialize all components
  initMobileMenu();
  initScrollEffects();
  initSmoothScroll();
  initWhatsAppForm();
  initParticles();
});

// =============================================
// MOBILE MENU
// =============================================
function initMobileMenu() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle) {
    navToggle.addEventListener('click', function() {
      navMenu.classList.toggle('active');
      const icon = this.querySelector('i');
      
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
}

// =============================================
// SCROLL EFFECTS
// =============================================
function initScrollEffects() {
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', function() {
    // Header shadow on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active nav link based on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// =============================================
// SMOOTH SCROLL
// =============================================
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // Don't prevent default for WhatsApp links
      if (href === '#' || href === '#contato') {
        // Allow default behavior for contact section
      }
      
      if (href !== '#' && href.length > 1) {
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
          const headerHeight = document.getElementById('header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });
}

// =============================================
// WHATSAPP FORM
// =============================================
function initWhatsAppForm() {
  const form = document.getElementById('whatsapp-form');
  const whatsappFloat = document.getElementById('whatsapp-float');
  const whatsappNumber = '5551987654321'; // Número do WhatsApp (DDD + número)

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const nome = document.getElementById('nome').value;
      const telefone = document.getElementById('telefone').value;
      const servico = document.getElementById('servico').value;
      const data = document.getElementById('data').value;
      const horario = document.getElementById('horario').value;
      const mensagem = document.getElementById('mensagem').value;

      // Format date if provided
      let dataFormatada = '';
      if (data) {
        const dateObj = new Date(data + 'T00:00:00');
        dataFormatada = dateObj.toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      }

      // Build WhatsApp message
      let message = `*Olá! Gostaria de agendar uma consulta*\n\n`;
      message += `📋 *Dados do Paciente*\n`;
      message += `👤 Nome: ${nome}\n`;
      message += `📱 Telefone: ${telefone}\n\n`;
      
      if (servico) {
        message += `🦷 *Serviço de Interesse*\n${servico}\n\n`;
      }
      
      if (data || horario) {
        message += `📅 *Preferência de Agendamento*\n`;
        if (data) message += `Data: ${dataFormatada}\n`;
        if (horario) message += `Horário: ${horario}\n`;
        message += `\n`;
      }
      
      if (mensagem) {
        message += `💬 *Observações*\n${mensagem}\n`;
      }

      // Encode message for URL
      const encodedMessage = encodeURIComponent(message);
      
      // Open WhatsApp
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');

      // Show success animation
      showSuccessMessage();
      
      // Reset form
      form.reset();
    });
  }

  // WhatsApp float button click
  if (whatsappFloat) {
    whatsappFloat.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Simple message for float button
      const message = encodeURIComponent('Olá! Gostaria de agendar uma avaliação gratuita. 😊');
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // All WhatsApp CTAs
  const whatsappButtons = document.querySelectorAll('a[href="#contato"]');
  whatsappButtons.forEach(button => {
    // Check if it's not the form submit button
    if (button.closest('form')) return;
    
    button.addEventListener('click', function(e) {
      // Allow default scroll behavior
      const contactSection = document.getElementById('contato');
      if (contactSection) {
        e.preventDefault();
        const headerHeight = document.getElementById('header').offsetHeight;
        const targetPosition = contactSection.offsetTop - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Focus on first form field after scroll
        setTimeout(() => {
          const firstInput = document.getElementById('nome');
          if (firstInput) firstInput.focus();
        }, 800);
      }
    });
  });
}

// =============================================
// SUCCESS MESSAGE
// =============================================
function showSuccessMessage() {
  const message = document.createElement('div');
  message.className = 'success-toast';
  message.innerHTML = `
    <i class="fas fa-check-circle"></i>
    <span>Mensagem enviada! Aguarde nosso contato.</span>
  `;
  
  // Add styles
  message.style.cssText = `
    position: fixed;
    top: 100px;
    right: 2rem;
    background: linear-gradient(135deg, #10B981 0%, #059669 100%);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 1rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-weight: 600;
    z-index: 10000;
    animation: slideInToast 0.5s ease, slideOutToast 0.5s ease 2.5s;
  `;

  // Add animation styles
  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes slideInToast {
        from {
          opacity: 0;
          transform: translateX(100%);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes slideOutToast {
        from {
          opacity: 1;
          transform: translateX(0);
        }
        to {
          opacity: 0;
          transform: translateX(100%);
        }
      }
    `;
    document.head.appendChild(style);
  }

  document.body.appendChild(message);

  // Remove after animation
  setTimeout(() => {
    message.remove();
  }, 3000);
}

// =============================================
// PARTICLES
// =============================================
function initParticles() {
  const particlesContainer = document.getElementById('particles');
  
  if (!particlesContainer) return;

  // Create floating particles
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 8 + 4;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const duration = Math.random() * 20 + 15;
    const delay = Math.random() * 5;
    
    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: radial-gradient(circle, rgba(43, 159, 217, 0.4) 0%, transparent 70%);
      border-radius: 50%;
      left: ${posX}%;
      top: ${posY}%;
      animation: floatParticle ${duration}s ease-in-out ${delay}s infinite;
      pointer-events: none;
    `;
    
    particlesContainer.appendChild(particle);
  }
}

// =============================================
// FORM VALIDATION
// =============================================
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

formInputs.forEach(input => {
  input.addEventListener('blur', function() {
    validateField(this);
  });

  input.addEventListener('input', function() {
    if (this.classList.contains('error')) {
      validateField(this);
    }
  });
});

function validateField(field) {
  const formGroup = field.closest('.form-group');
  
  // Remove existing error
  const existingError = formGroup.querySelector('.error-message');
  if (existingError) existingError.remove();
  field.classList.remove('error');
  
  // Check if required and empty
  if (field.hasAttribute('required') && !field.value.trim()) {
    showError(field, 'Este campo é obrigatório');
    return false;
  }
  
  // Validate phone
  if (field.type === 'tel' && field.value) {
    const phoneRegex = /^[\d\s\-\(\)]+$/;
    if (!phoneRegex.test(field.value)) {
      showError(field, 'Telefone inválido');
      return false;
    }
  }
  
  return true;
}

function showError(field, message) {
  field.classList.add('error');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  errorDiv.style.cssText = `
    color: #EF4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  `;
  
  field.parentNode.appendChild(errorDiv);
  
  // Add error styles to field
  if (!document.getElementById('validation-styles')) {
    const style = document.createElement('style');
    style.id = 'validation-styles';
    style.textContent = `
      .form-group input.error,
      .form-group select.error,
      .form-group textarea.error {
        border-color: #EF4444 !important;
      }
    `;
    document.head.appendChild(style);
  }
}

// =============================================
// PHONE MASK
// =============================================
const phoneInput = document.getElementById('telefone');

if (phoneInput) {
  phoneInput.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length <= 11) {
      value = value.replace(/^(\d{2})(\d)/g, '($1) $2');
      value = value.replace(/(\d)(\d{4})$/, '$1-$2');
    }
    
    e.target.value = value;
  });
}

// =============================================
// DATE INPUT MIN DATE
// =============================================
const dateInput = document.getElementById('data');

if (dateInput) {
  // Set min date to today
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${year}-${month}-${day}`;
}

// =============================================
// LOADING OPTIMIZATION
// =============================================
// Lazy load images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add('loaded');
        observer.unobserve(img);
      }
    });
  });

  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => imageObserver.observe(img));
}

// =============================================
// PERFORMANCE MONITORING
// =============================================
window.addEventListener('load', function() {
  // Hide loading animations after page load
  document.body.classList.add('loaded');
  
  // Log performance metrics (optional - remove in production)
  if (performance && performance.timing) {
    const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
    console.log(`Page loaded in ${loadTime}ms`);
  }
});

// =============================================
// SERVICE WORKER (Optional PWA)
// =============================================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    // Uncomment to enable service worker
    // navigator.serviceWorker.register('/sw.js')
    //   .then(registration => console.log('SW registered'))
    //   .catch(err => console.log('SW registration failed'));
  });
}

// =============================================
// ACCESSIBILITY
// =============================================
// Keyboard navigation for custom elements
document.addEventListener('keydown', function(e) {
  // Escape key closes mobile menu
  if (e.key === 'Escape') {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (navMenu && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      const icon = navToggle.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  }
});

// Focus trap for mobile menu
const navMenu = document.getElementById('nav-menu');
if (navMenu) {
  navMenu.addEventListener('keydown', function(e) {
    if (e.key === 'Tab' && this.classList.contains('active')) {
      const focusableElements = this.querySelectorAll('a, button');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (e.shiftKey && document.activeElement === firstElement) {
        e.preventDefault();
        lastElement.focus();
      } else if (!e.shiftKey && document.activeElement === lastElement) {
        e.preventDefault();
        firstElement.focus();
      }
    }
  });
}

// =============================================
// ANALYTICS (Optional)
// =============================================
function trackEvent(category, action, label) {
  // Implement your analytics tracking here
  // Example: Google Analytics, Mixpanel, etc.
  console.log('Event:', category, action, label);
}

// Track button clicks
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', function() {
    const buttonText = this.textContent.trim();
    trackEvent('Button', 'Click', buttonText);
  });
});
