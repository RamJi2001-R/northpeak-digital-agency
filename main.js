// main.js
import './style.css';

document.addEventListener('DOMContentLoaded', () => {
  // Hamburger Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isActive = navLinks.classList.contains('active');
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', !isActive);
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Set current year in footer
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // Client-side Form Validation
  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      
      // Fields
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const service = document.getElementById('service-interest');
      const message = document.getElementById('message');

      // Error containers
      const nameError = document.getElementById('nameError');
      const emailError = document.getElementById('emailError');
      const serviceError = document.getElementById('serviceError');
      const messageError = document.getElementById('messageError');

      // Helper function to show error
      const showError = (input, errorElement, message) => {
        input.parentElement.classList.add('has-error');
        errorElement.textContent = message;
        isValid = false;
      };

      // Helper function to clear error
      const clearError = (input, errorElement) => {
        input.parentElement.classList.remove('has-error');
        errorElement.textContent = '';
      };

      // Validate Name
      if (!name.value.trim()) {
        showError(name, nameError, 'Name is required');
      } else {
        clearError(name, nameError);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email.value.trim()) {
        showError(email, emailError, 'Email is required');
      } else if (!emailRegex.test(email.value.trim())) {
        showError(email, emailError, 'Please enter a valid email address');
      } else {
        clearError(email, emailError);
      }

      // Validate Service
      if (!service.value) {
        showError(service, serviceError, 'Please select a service');
      } else {
        clearError(service, serviceError);
      }

      // Validate Message
      if (!message.value.trim()) {
        showError(message, messageError, 'Message is required');
      } else if (message.value.trim().length < 10) {
        showError(message, messageError, 'Message must be at least 10 characters');
      } else {
        clearError(message, messageError);
      }

      // If valid, show success and reset
      if (isValid) {
        successMessage.classList.add('show');
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          successMessage.classList.remove('show');
        }, 5000);
      }
    });
    
    // Clear errors on input
    form.querySelectorAll('input, select, textarea').forEach(element => {
      element.addEventListener('input', () => {
        if (element.parentElement.classList.contains('has-error')) {
          element.parentElement.classList.remove('has-error');
        }
      });
    });
  }
});
