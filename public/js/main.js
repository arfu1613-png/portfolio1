/* ==========================================================================
   PORTFOLIO MAIN FRONTEND CONTROLLER (ES6+)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initThemeEngine();
  initNavigation();
  initTypingAnimation();
  initParticlesBackground();
  initIntersectionObserver();
  initContactForm();
  initBackToTop();
  initCurrencyConverter();
});

/* --- 1. Systems Preloader --- */
function initPreloader() {
  const loaderScreen = document.getElementById('loader-screen');
  const loaderFill = document.getElementById('loader-fill');
  const loaderStatus = document.querySelector('.loader-status');
  
  if (!loaderScreen) return;
  
  const diagnosticSteps = [
    'Initializing Systems...',
    'Loading PLC Modules...',
    'Calibrating CAD Vectors...',
    'Setting Up Controls...',
    'Telemetry Online.'
  ];
  
  let progress = 0;
  let currentStep = 0;
  
  const progressInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 2; // increments progress
    if (progress > 100) progress = 100;
    
    // Update progress bar width
    loaderFill.style.width = `${progress}%`;
    
    // Rotate through diagnostics messages
    if (progress >= (currentStep + 1) * 20 && currentStep < diagnosticSteps.length - 1) {
      currentStep++;
      loaderStatus.textContent = diagnosticSteps[currentStep];
    }
    
    // Once complete, fade out loader
    if (progress === 100) {
      clearInterval(progressInterval);
      loaderStatus.textContent = 'System Ready';
      setTimeout(() => {
        loaderScreen.classList.add('fade-out');
        // Initialize GSAP reveals after loader finishes
        revealHeroElements();
      }, 400);
    }
  }, 40);

  // Fallback for safety in case of hang-ups
  window.addEventListener('load', () => {
    progress = 100;
  });
}

/* --- 2. Theme Engine (Dark / Light Mode) --- */
function initThemeEngine() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (!themeToggleBtn) return;

  const getTheme = () => localStorage.getItem('theme') || 'light';
  
  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.className = theme === 'dark' ? 'theme-dark' : 'theme-light';
    localStorage.setItem('theme', theme);
  };

  // Click listener
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });

  // Init theme
  setTheme(getTheme());
}

/* --- 3. Navigation Controls --- */
function initNavigation() {
  const header = document.querySelector('.navbar-container');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  
  // Header scroll effects
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  // Mobile menu toggle
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.classList.toggle('overflow-hidden'); // prevent background scroll
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.classList.remove('overflow-hidden');
      });
    });
  }

  // Find out which section is current in view and add .active to navLink
  function updateActiveNavLink() {
    let scrollPos = window.scrollY + 100;
    
    navLinks.forEach(link => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        const section = document.querySelector(targetId);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          
          if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(item => item.classList.remove('active'));
            link.classList.add('active');
          }
        }
      }
    });
  }
}

/* --- 4. Typing Text Subtitle Loop --- */
function initTypingAnimation() {
  const typingSpan = document.querySelector('.typing-txt');
  if (!typingSpan) return;

  const roles = [
    'Robotics Engineer',
    'Automation Engineer',
    'PLC Programmer',
    'CAD Designer',
    'Industrial Automation Enthusiast'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      typingSpan.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // faster deletion
    } else {
      typingSpan.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // natural typing speed
    }

    // Determine state switches
    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Kickstart typing after preloader
  setTimeout(type, 1500);
}

/* --- 5. Interactive Particle Node Background --- */
function initParticlesBackground() {
  const canvas = document.getElementById('hero-particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  let width = canvas.width = canvas.parentElement.offsetWidth;
  let height = canvas.height = canvas.parentElement.offsetHeight;

  const particles = [];
  // Adjust particle count based on viewport density
  const particleDensity = Math.min((width * height) / 9000, 110);
  const connectionDistance = 110;
  const mouse = { x: null, y: null, radius: 150 };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.6; // horizontal velocity
      this.vy = (Math.random() - 0.5) * 0.6; // vertical velocity
      this.radius = Math.random() * 2 + 1.5;
    }

    update() {
      // Move particle
      this.x += this.vx;
      this.y += this.vy;

      // Wrap-around or bounce boundaries
      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;

      // Mouse interactive push/pull
      if (mouse.x !== null && mouse.y !== null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          let force = (mouse.radius - dist) / mouse.radius;
          let angle = Math.atan2(dy, dx);
          this.x += Math.cos(angle) * force * 1.5;
          this.y += Math.sin(angle) * force * 1.5;
        }
      }
    }

    draw() {
      // Pick current theme color primary (Wise Green #9fe870 is rgb: 159, 232, 112)
      ctx.fillStyle = 'rgba(159, 232, 112, 0.55)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Populate particles array
  for (let i = 0; i < particleDensity; i++) {
    particles.push(new Particle());
  }

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.parentElement.offsetWidth;
    height = canvas.height = canvas.parentElement.offsetHeight;
  });

  // Main Loop
  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Update and draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw lines connecting close particles
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const strokeColor = isLight ? 'rgba(14, 15, 12,' : 'rgba(159, 232, 112,';

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let p1 = particles[i];
        let p2 = particles[j];
        let dx = p1.x - p2.x;
        let dy = p1.y - p2.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          let alpha = (1 - dist / connectionDistance) * 0.18;
          ctx.strokeStyle = `${strokeColor}${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  // Start Animation
  animate();
}

/* --- 6. GSAP Reveals after Loader --- */
function revealHeroElements() {
  if (typeof gsap !== 'undefined') {
    // Enable Lucide icons render
    lucide.createIcons();

    const tl = gsap.timeline();
    tl.to('[data-reveal]', {
      opacity: 1,
      y: 0,
      x: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  } else {
    // Fallback: simple CSS class reveal if GSAP isn't loaded
    document.querySelectorAll('[data-reveal]').forEach(el => {
      el.classList.add('revealed');
    });
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }
}

/* --- 7. Intersection Observer for Scroll Reveals & Counters --- */
function initIntersectionObserver() {
  // 1. Text & Section scroll reveal
  const revealItems = document.querySelectorAll('[data-reveal]');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // GSAP animate individual entry when it scrolls in if available
        if (typeof gsap !== 'undefined' && !entry.target.classList.contains('gsap-triggered')) {
          entry.target.classList.add('gsap-triggered');
          
          let animationParams = {
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
          };
          
          const direction = entry.target.getAttribute('data-reveal');
          if (direction === 'up') animationParams.y = 0;
          if (direction === 'left') animationParams.x = 0;
          if (direction === 'right') animationParams.x = 0;
          
          gsap.to(entry.target, animationParams);
        }
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

  // 2. Metrics Counter Animation
  const metricsSection = document.querySelector('.about-metrics');
  let metricsAnimated = false;

  const countUp = (element, targetValue, duration = 2000, decimals = 0) => {
    let start = 0;
    const stepTime = Math.abs(Math.floor(duration / targetValue));
    
    const timer = setInterval(() => {
      start += decimals > 0 ? 0.1 : 1;
      
      if (decimals > 0) {
        element.textContent = start.toFixed(decimals);
      } else {
        element.textContent = Math.floor(start);
      }
      
      if (start >= targetValue) {
        element.textContent = targetValue.toFixed(decimals);
        clearInterval(timer);
      }
    }, decimals > 0 ? stepTime * 10 : stepTime);
  };

  if (metricsSection) {
    const metricsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !metricsAnimated) {
          metricsAnimated = true;
          countUp(document.getElementById('metric-cgpa'), 6.5, 1500, 1);
          countUp(document.getElementById('metric-projects'), 1, 1000, 0);
          countUp(document.getElementById('metric-internships'), 2, 1000, 0);
        }
      });
    }, { threshold: 0.5 });

    metricsObserver.observe(metricsSection);
  }

  // 3. Technical skill progress bars
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetVal = fill.getAttribute('data-level');
        fill.style.width = `${targetVal}%`;
      }
    });
  }, { threshold: 0.1 });

  skillBars.forEach(bar => {
    skillObserver.observe(bar);
  });

  // 4. Soft skill radial rings
  const softSkillCircles = document.querySelectorAll('.progress-ring-bar');
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const circle = entry.target;
        const level = parseFloat(circle.closest('.circular-progress').getAttribute('data-level'));
        const radius = parseFloat(circle.getAttribute('r'));
        const circumference = 2 * Math.PI * radius;
        
        // Calculate offset (circumference - (level / 100) * circumference)
        const offset = circumference - (level / 100) * circumference;
        
        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = offset;
      }
    });
  }, { threshold: 0.1 });

  softSkillCircles.forEach(circle => {
    circleObserver.observe(circle);
  });

  // 5. Languages bars
  const langBars = document.querySelectorAll('.lang-bar-fill');
  langBars.forEach(bar => {
    skillObserver.observe(bar);
  });
}

/* --- 8. AJAX/Fetch Contact Form Handler --- */
function initContactForm() {
  const contactForm = document.getElementById('portfolio-contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
  const btnLoader = submitBtn ? submitBtn.querySelector('.btn-loader-text') : null;
  const alertBox = document.getElementById('contact-alert');
  const alertMsg = alertBox ? alertBox.querySelector('.alert-msg') : null;
  const alertIcon = alertBox ? alertBox.querySelector('.alert-icon') : null;

  if (!contactForm || !submitBtn) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Reset status box
    alertBox.className = 'alert-box hide';
    
    // Enable Loader state
    submitBtn.disabled = true;
    btnText.classList.add('hide');
    btnLoader.classList.remove('hide');

    // Collect variables
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    try {
      const response = await fetch('/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Show Success Alert
        alertBox.className = 'alert-box success';
        alertMsg.textContent = result.message;
        if (alertIcon) alertIcon.innerHTML = '<i data-lucide="check-circle"></i>';
        
        // Reset the form
        contactForm.reset();
      } else {
        // Validation/SMTP error
        alertBox.className = 'alert-box error';
        alertMsg.textContent = result.message || (result.errors ? result.errors.join(', ') : 'Transmission Failure.');
        if (alertIcon) alertIcon.innerHTML = '<i data-lucide="alert-circle"></i>';
      }
    } catch (err) {
      console.error('Contact Form Error:', err);
      alertBox.className = 'alert-box error';
      alertMsg.textContent = 'Network communication failure. Please verify connection and try again.';
      if (alertIcon) alertIcon.innerHTML = '<i data-lucide="wifi-off"></i>';
    } finally {
      // Re-trigger icon creation for alert icons
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
      }
      // Re-enable form button
      submitBtn.disabled = false;
      btnText.classList.remove('hide');
      btnLoader.classList.add('hide');
    }
  });
}

/* --- 9. Back to Top Button --- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --- 10. Wise Interactive Currency Converter --- */
function initCurrencyConverter() {
  const sendInput = document.getElementById('send-amount');
  const receiveInput = document.getElementById('receive-amount');
  const sendSelect = document.getElementById('send-currency');
  const receiveSelect = document.getElementById('receive-currency');
  const exchangeRateVal = document.getElementById('exchange-rate-val');
  const exchangeRateDisplay = document.getElementById('exchange-rate-display');
  const feeAmount = document.getElementById('fee-amount');
  const convertAmount = document.getElementById('convert-amount');
  const feeCurrency = document.querySelector('.fee-currency');
  const convertCurrency = document.querySelector('.convert-currency');

  if (!sendInput || !receiveInput || !sendSelect || !receiveSelect) return;

  const rates = {
    USD: { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.45, AED: 3.67 },
    EUR: { USD: 1.09, EUR: 1, GBP: 0.86, INR: 90.71, AED: 3.99 },
    GBP: { USD: 1.27, EUR: 1.16, GBP: 1, INR: 105.63, AED: 4.65 },
    INR: { USD: 0.012, EUR: 0.011, GBP: 0.0095, INR: 1, AED: 0.044 },
    AED: { USD: 0.27, EUR: 0.25, GBP: 0.21, INR: 22.74, AED: 1 }
  };

  const feeRates = {
    USD: 4.55,
    EUR: 3.80,
    GBP: 3.20,
    INR: 250.0,
    AED: 15.0
  };

  function updateConversion() {
    const from = sendSelect.value;
    const to = receiveSelect.value;
    const amount = parseFloat(sendInput.value) || 0;

    // Get fee for source currency
    const fee = feeRates[from] || (amount * 0.005);
    if (feeAmount) feeAmount.textContent = fee.toFixed(2);
    if (feeCurrency) feeCurrency.textContent = from;

    // Amount to convert
    const convertedSource = Math.max(0, amount - fee);
    if (convertAmount) convertAmount.textContent = convertedSource.toFixed(2);
    if (convertCurrency) convertCurrency.textContent = from;

    // Get exchange rate
    const rate = rates[from][to] || 1;
    if (exchangeRateVal) exchangeRateVal.textContent = rate.toFixed(2);
    if (exchangeRateDisplay) exchangeRateDisplay.textContent = rate.toFixed(4);

    // Calculate target amount
    const targetAmount = convertedSource * rate;
    receiveInput.value = targetAmount.toFixed(2);
  }

  // Bind event listeners
  sendInput.addEventListener('input', updateConversion);
  sendSelect.addEventListener('change', updateConversion);
  receiveSelect.addEventListener('change', updateConversion);

  // Initial calculation
  updateConversion();
}
