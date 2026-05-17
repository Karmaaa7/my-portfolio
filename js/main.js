/* ============================================
   SMOOTH SCROLL
   Used by nav links and hero buttons
   ============================================ */

function smoothScroll(sectionId) {
  const target = document.getElementById(sectionId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}


/* ============================================
   TOAST NOTIFICATION
   Shows a temporary message at the bottom
   ============================================ */

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}


/* ============================================
   HIGHLIGHT ACTIVE NAV LINK ON SCROLL
   Watches which section is visible and
   bolds the matching nav link automatically
   ============================================ */

const sections = document.querySelectorAll('section, .skills-section');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove('active'));
        const activeLink = document.querySelector(
          `.nav-links a[onclick="smoothScroll('${entry.target.id}')"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => observer.observe(section));


/* ============================================
   PROJECT CARD CLICK
   In a real site, replace showToast() with:
     window.location.href = 'projects/noma.html'
   or open a modal with project details
   ============================================ */


/* ============================================
   CONTACT FORM (if you add one later)
   Uncomment and fill in your Formspree URL
   ============================================

const form = document.getElementById('contact-form');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = new FormData(form);

  const response = await fetch('https://formspree.io/f/YOUR_CODE_HERE', {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
  });

  if (response.ok) {
    showToast('Message sent! I\'ll be in touch soon.');
    form.reset();
  } else {
    showToast('Something went wrong. Please try again.');
  }
});

============================================ */
