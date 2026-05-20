/* ============================
   SHUTTLE — JavaScript
   ============================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobLinks = document.querySelectorAll('.mob-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===== REVEAL ON SCROLL =====
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // ===== SET MIN DATE FOR BOOKING =====
  const tanggalInput = document.getElementById('tanggal');
  if (tanggalInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    tanggalInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // ===== JADWAL SLOT DATA =====
  const slotData = {
    sen: ['available','available','booked','booked','peak','peak','peak','peak','booked','available','available','available'],
    sel: ['available','booked','available','booked','peak','peak','available','peak','booked','booked','available','available'],
    rab: ['available','available','available','available','peak','peak','peak','booked','available','available','booked','available'],
    kam: ['booked','booked','available','available','peak','available','peak','peak','booked','available','available','available'],
    jum: ['available','available','available','booked','booked','peak','peak','peak','booked','booked','available','available'],
    sab: ['peak','peak','booked','booked','booked','peak','peak','peak','booked','booked','booked','available'],
    min: ['peak','peak','booked','booked','peak','peak','booked','peak','booked','booked','available','available'],
  };

  const slotLabels = [
    '07:00','08:00','09:00','10:00','11:00','12:00',
    '13:00','14:00','15:00','16:00','17:00','18:00'
  ];

  const slotStatus = {
    available: { cls: 'slot-available', txt: 'Tersedia' },
    booked: { cls: 'slot-booked', txt: 'Terisi' },
    peak: { cls: 'slot-peak', txt: 'Peak' },
  };

  let activeDay = 'sen';

  function renderSlots(day) {
    const container = document.getElementById('jadwalSlots');
    if (!container) return;
    const data = slotData[day] || slotData.sen;
    container.innerHTML = '';
    data.forEach((status, i) => {
      const s = slotStatus[status];
      const slot = document.createElement('div');
      slot.className = `slot ${s.cls}`;
      slot.innerHTML = `<span class="slot-label">${slotLabels[i]}</span>${s.txt}`;
      if (status !== 'booked') {
        slot.addEventListener('click', () => handleSlotClick(slotLabels[i]));
      }
      container.appendChild(slot);
    });
  }

  function handleSlotClick(jam) {
    const jamSelect = document.getElementById('jam');
    if (jamSelect) {
      for (let i = 0; i < jamSelect.options.length; i++) {
        if (jamSelect.options[i].value === jam) {
          jamSelect.selectedIndex = i;
          break;
        }
      }
    }
    const pesanSection = document.getElementById('pesan');
    if (pesanSection) {
      pesanSection.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Slot ${jam} dipilih. Lengkapi form reservasi.`);
  }

  const jadwalDays = document.querySelectorAll('.jadwal-day');
  jadwalDays.forEach(dayEl => {
    dayEl.addEventListener('click', () => {
      jadwalDays.forEach(d => d.classList.remove('active-day'));
      dayEl.classList.add('active-day');
      activeDay = dayEl.dataset.day;
      renderSlots(activeDay);
    });
  });

  renderSlots(activeDay);

  // ===== FORM SUBMIT =====
  const btnSubmit = document.getElementById('btnSubmit');
  const formWrap = document.getElementById('formWrap');
  const formSuccess = document.getElementById('formSuccess');
  const btnReset = document.getElementById('btnReset');

  if (btnSubmit) {
    btnSubmit.addEventListener('click', () => {
      const nama = document.getElementById('nama')?.value.trim();
      const wa = document.getElementById('wa')?.value.trim();
      const lapangan = document.getElementById('lapangan-select')?.value;
      const durasi = document.getElementById('durasi')?.value;
      const tanggal = document.getElementById('tanggal')?.value;
      const jam = document.getElementById('jam')?.value;

      if (!nama || !wa || !lapangan || !durasi || !tanggal || !jam) {
        shakeForm();
        showToast('Mohon lengkapi semua field.', 'error');
        return;
      }

      // Simulate loading
      btnSubmit.style.opacity = '0.7';
      btnSubmit.querySelector('span').textContent = 'Memproses...';
      btnSubmit.disabled = true;

      setTimeout(() => {
        formWrap.classList.add('hide');
        formSuccess.classList.add('show');
      }, 1200);
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      formSuccess.classList.remove('show');
      formWrap.classList.remove('hide');
      btnSubmit.style.opacity = '1';
      btnSubmit.querySelector('span').textContent = 'Konfirmasi Reservasi';
      btnSubmit.disabled = false;
      // Clear inputs
      ['nama','wa','lapangan-select','durasi','tanggal','jam'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    });
  }

  function shakeForm() {
    const wrap = document.querySelector('.form-wrap');
    if (!wrap) return;
    wrap.style.animation = 'none';
    wrap.offsetHeight; // reflow
    wrap.style.animation = 'shake 0.4s ease';
    setTimeout(() => { wrap.style.animation = ''; }, 400);
  }

  // Add shake keyframe dynamically
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-6px); }
      40% { transform: translateX(6px); }
      60% { transform: translateX(-4px); }
      80% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  // ===== TOAST NOTIFICATION =====
  function showToast(msg, type = 'info') {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: ${type === 'error' ? 'rgba(239,68,68,0.12)' : 'rgba(201,169,110,0.12)'};
      border: 1px solid ${type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(201,169,110,0.4)'};
      color: ${type === 'error' ? '#ef4444' : '#c9a96e'};
      padding: 0.85rem 1.4rem;
      border-radius: 10px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.82rem;
      backdrop-filter: blur(20px);
      z-index: 10000;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.3s, transform 0.3s;
      max-width: 320px;
    `;
    document.body.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 10);

    // Animate out
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ===== SMOOTH ACTIVE NAV HIGHLIGHT =====
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach(sec => {
      const top = sec.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.5) {
        currentSection = sec.getAttribute('id');
      }
    });
    navAnchors.forEach(a => {
      a.style.color = a.getAttribute('href') === `#${currentSection}`
        ? 'var(--gold)'
        : '';
    });
  });

  // ===== HERO PARALLAX (subtle) =====
  const heroGlow1 = document.querySelector('.glow-1');
  window.addEventListener('mousemove', (e) => {
    if (!heroGlow1) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 15;
    heroGlow1.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y}px)`;
  });

  // ===== CARD HOVER GLOW EFFECT =====
  const cards = document.querySelectorAll('.card, .testi-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
      const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(201,169,110,0.06) 0%, var(--bg-card) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

});
