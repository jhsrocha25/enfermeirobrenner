document.addEventListener('DOMContentLoaded', () => {
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('nav-links');
  
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when a link is clicked
  const links = navLinks.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
      }
    });
  });

  // Form submission handler (Redirect to WhatsApp)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const message = document.getElementById('message').value;
      
      const whatsappMessage = `Olá, meu nome é ${name} (E-mail: ${email}).\n\n${message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      const whatsappUrl = `https://wa.me/5538992283967?text=${encodedMessage}`;
      
      window.open(whatsappUrl, '_blank');
      
      const btn = contactForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      btn.textContent = 'Redirecionando...';
      btn.disabled = true;
      btn.style.opacity = '0.7';
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';
        contactForm.reset();
      }, 2000);
    });
  }

  // Optional: Intersection Observer for simple scroll animations
  const fadeElements = document.querySelectorAll('.service-card, .about-content, .contact-wrapper');
  
  // Adjust video speed on mobile
  const heroVideo = document.querySelector('.hero-bg-video');
  if (heroVideo) {
    const adjustVideoSpeed = () => {
      if (window.innerWidth <= 768) {
        heroVideo.playbackRate = 2.0; // Dobra a velocidade no mobile
      } else {
        heroVideo.playbackRate = 1.0; // Velocidade normal no desktop
      }
    };
    
    adjustVideoSpeed(); // Check on load
    window.addEventListener('resize', adjustVideoSpeed); // Check on resize
  }
  
  // Carousel logic
  const carousel = document.getElementById('servicesCarousel');
  const btnPrev = document.getElementById('carouselPrev');
  const btnNext = document.getElementById('carouselNext');

  if (carousel && btnPrev && btnNext) {
    btnNext.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.service-card').clientWidth;
      carousel.scrollBy({ left: cardWidth + 32, behavior: 'smooth' }); // 32 is the gap
    });

    btnPrev.addEventListener('click', () => {
      const cardWidth = carousel.querySelector('.service-card').clientWidth;
      carousel.scrollBy({ left: -(cardWidth + 32), behavior: 'smooth' });
    });
  }
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
});
