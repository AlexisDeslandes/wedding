/**
 * Site Web de Mariage - Eva & Alexis
 * Samedi 26 Août 2028
 */

document.addEventListener('DOMContentLoaded', () => {
  initEnvelope();
  initNavigation();
  initCountdown();
  initRsvpForm();
  initQrModal();
});

/* ==========================================================================
   1. Interactive Envelope Logic
   ========================================================================== */
function initEnvelope() {
  const envelopeContainer = document.getElementById('envelopeContainer');
  const envelopeArea = document.getElementById('envelopeArea');
  const waxSeal = document.getElementById('waxSeal');
  const envelopeLetter = document.getElementById('envelopeLetter');
  const envelopeHint = document.getElementById('envelopeHint');
  const openInvitationBtn = document.getElementById('openInvitationBtn');

  if (!envelopeContainer || !waxSeal) return;

  let isOpened = false;

  function openEnvelope() {
    if (isOpened) return;
    isOpened = true;

    envelopeContainer.classList.add('opened');
    envelopeArea.classList.add('opened');

    if (envelopeHint) {
      envelopeHint.innerHTML = '✨ Votre invitation est prête ! Cliquez dessus ou faites défiler la page.';
    }

    // Accessible announcements
    waxSeal.setAttribute('aria-expanded', 'true');
  }

  // Click / Touch events on Wax Seal and Envelope
  waxSeal.addEventListener('click', (e) => {
    e.stopPropagation();
    openEnvelope();
  });

  waxSeal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  envelopeContainer.addEventListener('click', () => {
    if (!isOpened) {
      openEnvelope();
    } else {
      // If already opened, clicking the letter scrolls to the invitation card
      const invitationSection = document.getElementById('invitation');
      if (invitationSection) {
        invitationSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  if (envelopeLetter) {
    envelopeLetter.addEventListener('click', (e) => {
      if (isOpened) {
        e.stopPropagation();
        const invitationSection = document.getElementById('invitation');
        if (invitationSection) {
          invitationSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }

  if (openInvitationBtn) {
    openInvitationBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const invitationSection = document.getElementById('invitation');
      if (invitationSection) {
        invitationSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
}

/* ==========================================================================
   2. Navigation Bar & Mobile Drawer
   ========================================================================== */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   3. Countdown Timer (26 Août 2028 - 14h00)
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  // Wedding Date: August 26, 2028 at 14:00 (Paris time UTC+2)
  const weddingDate = new Date('2028-08-26T14:00:00+02:00').getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ==========================================================================
   4. RSVP Form Handler & Interactive Feedback
   ========================================================================== */
function initRsvpForm() {
  const form = document.getElementById('rsvpForm');
  const successBox = document.getElementById('rsvpSuccess');
  const successDetails = document.getElementById('successDetails');
  const resetBtn = document.getElementById('resetRsvpBtn');
  const submitBtn = document.getElementById('submitRsvpBtn');
  const brunchGroup = document.getElementById('brunchGroup');

  if (!form) return;

  // Toggle Brunch question visibility based on wedding attendance
  const attendanceRadios = form.querySelectorAll('input[name="attendingWedding"]');
  attendanceRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      if (e.target.value === 'no') {
        if (brunchGroup) brunchGroup.style.opacity = '0.5';
      } else {
        if (brunchGroup) brunchGroup.style.opacity = '1';
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('guestName');
    const contactInput = document.getElementById('guestContact');
    let isValid = true;

    // Validation
    const nameGroup = nameInput.closest('.form-group');
    if (!nameInput.value.trim()) {
      nameGroup.classList.add('has-error');
      isValid = false;
    } else {
      nameGroup.classList.remove('has-error');
    }

    const contactGroup = contactInput.closest('.form-group');
    if (!contactInput.value.trim()) {
      contactGroup.classList.add('has-error');
      isValid = false;
    } else {
      contactGroup.classList.remove('has-error');
    }

    if (!isValid) return;

    // Simulate submission
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.btn-spinner');
    submitBtn.disabled = true;
    if (btnText && btnSpinner) {
      btnText.style.display = 'none';
      btnSpinner.style.display = 'inline-block';
    }

    setTimeout(() => {
      const attending = form.querySelector('input[name="attendingWedding"]:checked').value;
      const attendingBrunch = form.querySelector('input[name="attendingBrunch"]:checked').value;
      const guestName = nameInput.value.trim();

      if (successDetails) {
        if (attending === 'yes') {
          const brunchText = attendingBrunch === 'yes' ? 'ainsi qu’au brunch du dimanche' : '';
          successDetails.innerHTML = `
            <strong>${guestName}</strong>, nous sommes ravis de célébrer ce moment avec vous ${brunchText} !<br>
            Un email de confirmation vous sera envoyé prochainement avec les indications d'accès détaillées.
          `;
        } else {
          successDetails.innerHTML = `
            <strong>${guestName}</strong>, nous regrettons sincèrement que vous ne puissiez pas être présent(e), 
            mais nous penserons fort à vous en ce jour si particulier ! 💌
          `;
        }
      }

      form.style.display = 'none';
      if (successBox) successBox.style.display = 'block';

      // Reset button state
      submitBtn.disabled = false;
      if (btnText && btnSpinner) {
        btnText.style.display = 'inline-block';
        btnSpinner.style.display = 'none';
      }
    }, 700);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (successBox) successBox.style.display = 'none';
      form.style.display = 'block';
    });
  }
}

/* ==========================================================================
   5. QR Code Modal Toggle
   ========================================================================== */
function initQrModal() {
  const qrToggle = document.getElementById('qrToggle');
  const qrModal = document.getElementById('qrModal');

  if (!qrToggle || !qrModal) return;

  qrToggle.addEventListener('click', () => {
    const isVisible = qrModal.style.display === 'flex';
    qrModal.style.display = isVisible ? 'none' : 'flex';
    qrToggle.textContent = isVisible ? '📱 Afficher le QR Code' : '✕ Masquer le QR Code';
  });
}
