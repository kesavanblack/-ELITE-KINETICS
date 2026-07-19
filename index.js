// ═══════════════════════════════════════
// ELITE KINETICS — CUSTOM GLOBAL SCRIPTS
// ═══════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Set Copyright Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ── 1. SCROLL PROGRESS BAR ──
  const scrollProgress = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const percentage = window.scrollY / totalHeight;
      scrollProgress.style.transform = `scaleX(${percentage})`;
    }
  });

  // ── 2. NAVBAR SCROLL STYLING ──
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  const handleNavbarScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.remove('bg-transparent');
      navbar.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-b', 'border-gray-100');
      
      // Update link styles
      navLinks.forEach(link => {
        link.classList.remove('text-white/90');
        link.classList.add('text-gray-700');
      });
      
      // Update mobile menu button icon color
      if (mobileMenuBtn) {
        mobileMenuBtn.classList.remove('text-white');
        mobileMenuBtn.classList.add('text-black');
      }
    } else {
      navbar.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-md', 'border-b', 'border-gray-100');
      navbar.classList.add('bg-transparent');
      
      navLinks.forEach(link => {
        link.classList.remove('text-gray-700');
        link.classList.add('text-white/90');
      });
      
      if (mobileMenuBtn) {
        mobileMenuBtn.classList.remove('text-black');
        mobileMenuBtn.classList.add('text-white');
      }
    }
  };

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Run initially

  // ── 3. MOBILE MENU TOGGLE ──
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isClosed = mobileMenu.classList.contains('hidden');
      if (isClosed) {
        mobileMenu.classList.remove('hidden');
        setTimeout(() => {
          mobileMenu.style.maxHeight = '500px';
        }, 10);
      } else {
        mobileMenu.style.maxHeight = '0px';
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
      }
    });

    // Close menu when links are clicked
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.style.maxHeight = '0px';
        setTimeout(() => {
          mobileMenu.classList.add('hidden');
        }, 300);
      });
    });
  }

  // ── 4. SCROLL REVEAL (IntersectionObserver) ──
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ── 5. 3D MOUSE CARD TILT ──
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    const intensity = parseFloat(card.getAttribute('data-tilt-intensity')) || 10;
    const cardInner = card.firstElementChild;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      const nx = (x - cx) / cx;
      const ny = (y - cy) / cy;

      const rotateX = -ny * intensity;
      const rotateY = nx * intensity;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

  // ── 6. CLIENT FEEDBACK LIGHTBOX MODAL ──
  const reviewImages = [
    'review/img1.jpeg',
    'review/img2.jpeg',
    'review/img3.jpeg'
  ];
  let currentReviewIndex = 0;

  const lightbox = document.getElementById('feedback-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const closeLightboxBtn = document.getElementById('close-lightbox');
  const openFeedbacksBtn = document.getElementById('open-feedbacks-btn');
  const feedbackTriggers = document.querySelectorAll('.feedback-trigger');

  const updateLightbox = (index) => {
    currentReviewIndex = index;
    lightboxImg.src = reviewImages[currentReviewIndex];
    lightboxCounter.textContent = `${currentReviewIndex + 1} / ${reviewImages.length}`;
    
    // Update Dot Indicators
    const dots = document.querySelectorAll('#lightbox-dots button');
    dots.forEach((dot, i) => {
      if (i === currentReviewIndex) {
        dot.className = 'rounded-full transition-all duration-300 bg-gold w-6 h-2';
      } else {
        dot.className = 'rounded-full transition-all duration-300 bg-white/30 w-2 h-2 hover:bg-white/60';
      }
    });
  };

  const openLightbox = (index) => {
    updateLightbox(index);
    lightbox.classList.remove('hidden');
    lightbox.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.add('hidden');
  };

  if (lightbox) {
    // Open on big button click
    if (openFeedbacksBtn) {
      openFeedbacksBtn.addEventListener('click', () => openLightbox(0));
    }

    // Open on thumbnail preview click
    feedbackTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(trigger.getAttribute('data-index')) || 0;
        openLightbox(index);
      });
    });

    // Close buttons/clicks
    if (closeLightboxBtn) {
      closeLightboxBtn.addEventListener('click', closeLightbox);
    }
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    // Prev/Next handlers
    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = (currentReviewIndex - 1 + reviewImages.length) % reviewImages.length;
        updateLightbox(index);
      });
    }
    if (lightboxNext) {
      lightboxNext.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = (currentReviewIndex + 1) % reviewImages.length;
        updateLightbox(index);
      });
    }

    // Keyboard navigation
    lightbox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        const index = (currentReviewIndex - 1 + reviewImages.length) % reviewImages.length;
        updateLightbox(index);
      } else if (e.key === 'ArrowRight') {
        const index = (currentReviewIndex + 1) % reviewImages.length;
        updateLightbox(index);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    });

    // Dot indicators clicks
    const dots = document.querySelectorAll('#lightbox-dots button');
    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(dot.getAttribute('data-dot')) || 0;
        updateLightbox(index);
      });
    });
  }

  // ── 7. AI VIDEO SHOWCASE MODAL ──
  const videoCards = document.querySelectorAll('.video-card');
  const videoModal = document.getElementById('video-modal');
  const modalHeader = document.getElementById('modal-video-header');
  const modalEmoji = document.getElementById('modal-emoji');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const closeVideoModalBtn = document.getElementById('close-video-modal');

  const openVideoModal = (card) => {
    const title = card.getAttribute('data-title');
    const desc = card.getAttribute('data-desc');
    const emoji = card.getAttribute('data-emoji');
    const color = card.getAttribute('data-color');

    // Update Modal Data
    modalEmoji.textContent = emoji;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    // Reset backdrop colors
    modalHeader.className = `h-72 flex items-center justify-center relative bg-gradient-to-br ${color} text-9xl`;

    videoModal.classList.remove('hidden');
  };

  const closeVideoModal = () => {
    videoModal.classList.add('hidden');
  };

  videoCards.forEach(card => {
    card.addEventListener('click', () => openVideoModal(card));
  });

  if (videoModal) {
    if (closeVideoModalBtn) {
      closeVideoModalBtn.addEventListener('click', closeVideoModal);
    }
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  // ── 8. PRICING CARDS GLOW LIFT HOVER EFFECTS ──
  const pricingCards = document.querySelectorAll('.pricing-card');
  pricingCards.forEach(card => {
    const color = card.getAttribute('data-color');
    const isFeatured = card.getAttribute('data-featured') === 'true';

    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-10px)';
      if (isFeatured) {
        card.style.boxShadow = `0 32px 64px ${color}55, 0 8px 24px ${color}30`;
      } else {
        card.style.boxShadow = `0 28px 56px ${color}40, 0 6px 18px ${color}22`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0px)';
      if (isFeatured) {
        card.style.boxShadow = '0 25px 50px -12px rgba(245, 197, 66, 0.25)';
      } else {
        card.style.boxShadow = '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)';
      }
    });
  });

  // ── 9. LAZY LOAD HERO BACKGROUND VIDEO ──
  const heroVideo = document.querySelector('#hero video');
  if (heroVideo) {
    const startVideoLoad = () => {
      const src = heroVideo.getAttribute('data-src');
      if (src) {
        heroVideo.src = src;
        heroVideo.load();
        // Play the video and catch autoplay blocks
        heroVideo.play().catch(err => {
          console.warn('Autoplay prevented. Retrying on user interaction:', err);
          // Fallback trigger on first touch/click if browser blocks autoplay
          const forcePlay = () => {
            heroVideo.play();
            document.removeEventListener('click', forcePlay);
            document.removeEventListener('touchstart', forcePlay);
          };
          document.addEventListener('click', forcePlay);
          document.addEventListener('touchstart', forcePlay);
        });
      }
    };

    // Load video after page is fully loaded to prevent network competition
    if (document.readyState === 'complete') {
      startVideoLoad();
    } else {
      window.addEventListener('load', startVideoLoad);
    }
  }

  // ── 10. FLOATING WHATSAPP BUTTON SCROLL REVEAL ──
  const whatsappFloat = document.querySelector('.whatsapp-float');
  if (whatsappFloat) {
    const handleWhatsappScroll = () => {
      if (window.scrollY > 300) {
        whatsappFloat.classList.add('show');
      } else {
        whatsappFloat.classList.remove('show');
      }
    };
    window.addEventListener('scroll', handleWhatsappScroll);
    handleWhatsappScroll(); // Initial check
  }
});
