// ============================================================
// CampusIQ — Main Portal Script
// ============================================================

(() => {

  // ── Navbar scroll effect ──────────────────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ── Mobile hamburger ──────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }

  // ── Close mobile menu on link click ───────────────────────
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // ── Active nav link on scroll ─────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  });

  // ── Populate live stats from database ─────────────────────
  if (typeof UniversityDB !== 'undefined') {
    const feeStatus = UniversityDB.getFeeStatusBreakdown();
    const scholarStats = UniversityDB.getScholarshipStats();
    const avgAttendance = UniversityDB.getAverageAttendance();

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setEl('statStudents', UniversityDB.students.length);
    setEl('statPaid', feeStatus.paid);
    setEl('statUnpaid', feeStatus.partial + feeStatus.unpaid);
    setEl('statScholar', scholarStats.count);
    setEl('statAttendance', avgAttendance + '%');
    setEl('heroStudents', UniversityDB.students.length + '+');
  }

  // ── Complaint form submission ─────────────────────────────
  const form = document.getElementById('complaintForm');
  const toast = document.getElementById('toast');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('studentName').value;
      const issue = document.getElementById('issueType').value;
      const desc = document.getElementById('description').value;

      console.log('Complaint submitted:', { name, issue, desc });

      // Show toast
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
      }

      form.reset();
    });
  }

  // ── Animate elements on scroll ────────────────────────────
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

  // Apply to feature cards and stat cards
  document.querySelectorAll('.feature-card, .stat-card, .info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
  });

})();