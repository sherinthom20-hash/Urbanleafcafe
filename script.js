document.addEventListener('DOMContentLoaded', function() {
  const bookingForm = document.getElementById('bookingForm');
  
  if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const fullname = document.getElementById('fullname').value;
      const email = document.getElementById('email').value;
      const date = document.getElementById('date').value;
      const time = document.getElementById('time').value;
      const guests = document.getElementById('guests').value;
      
      alert(`Demo Booking Submitted!\n\nName: ${fullname || 'Not provided'}\nEmail: ${email || 'Not provided'}\nDate: ${date || 'Not provided'}\nTime: ${time || 'Not provided'}\nGuests: ${guests}\n\nThis is a demonstration form. No actual booking has been made.`);
      
      bookingForm.reset();
    });
  }

  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const nav = document.querySelector('.nav');
  
  if (mobileMenuBtn && nav) {
    mobileMenuBtn.addEventListener('click', function() {
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
  }

  const navLinks = document.querySelectorAll('.nav-link, .hero-buttons .btn, .header-buttons .btn');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  const header = document.querySelector('.header');
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(15, 15, 26, 0.98)';
    } else {
      header.style.background = 'rgba(15, 15, 26, 0.95)';
    }
    lastScrollY = window.scrollY;
  });
});