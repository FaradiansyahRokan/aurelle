const topics = {
  jerawat: [
    'Jerawat',
    'Bahas kapan jerawat muncul, produk yang sedang digunakan, dan apakah ada bekas jerawat yang ingin kamu tangani. Informasi ini membantu dokter memahami kondisi kulit sebelum menyusun rencana perawatan.'
  ],
  pigmentasi: [
    'Pigmentasi',
    'Ceritakan kapan flek mulai terlihat dan apakah warnanya berubah. Dokter dapat membantu menilai pola pigmentasi dan menjelaskan pilihan treatment yang aman sesuai kondisi kulitmu.'
  ],
  rejuvenasi: [
    'Skin rejuvenation',
    'Mulai dari perubahan yang paling ingin kamu rawat, seperti tekstur kulit, garis halus, atau tampilan kusam. Gunakan sesi konsultasi untuk menyusun perawatan peremajaan kulit yang terarah.'
  ],
  sensitif: [
    'Kulit sensitif',
    'Ceritakan pemicu kemerahan, rasa perih, atau kering pada kulitmu beserta skincare harian. Dokter akan menganalisis skin barrier sebelum merekomendasikan perawatan yang lembut dan tepat.'
  ],
  facial: [
    'Facial & skin care',
    'Perawatan wajah klinis yang disesuaikan dengan hidrasi, pori, dan sensitivitas kulitmu. Dokter membantu menyelaraskan prosedur facial dengan rutinitas perawatan harian di rumah.'
  ],
  laser: [
    'Laser & light therapy',
    'Terapi berbasis cahaya dan laser medis dengan evaluasi dokter secara menyeluruh untuk membantu menangani pigmentasi, kemerahan, bekas jerawat, maupun peremajaan kulit.'
  ],
  estetika: [
    'Aesthetic treatment',
    'Prosedur estetika medis yang dirancang personal berdasarkan anatomi wajah, kondisi kulit, serta hasil natural yang ingin dicapai bersama dokter berpengalaman.'
  ],
};

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
const details = document.querySelector('#details');
const booking = document.querySelector('#booking');
const form = document.querySelector('#booking-form');
const success = document.querySelector('#booking-success');
const summary = document.querySelector('#booking-summary');
let detailTrigger;

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});

menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

// Fallback for browsers without native <dialog closedby="any"> support (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  [details, booking].forEach(dialog => {
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  });
}

document.querySelectorAll('[data-detail]').forEach(button => {
  button.addEventListener('click', () => {
    const [title, copy] = topics[button.dataset.detail];
    const category = button.closest('#perawatan') ? 'KEBUTUHAN KULIT' : 'PILIHAN TREATMENT';
    details.querySelector('#detail-category').textContent = category;
    details.querySelector('#detail-title').textContent = title;
    details.querySelector('#detail-copy').textContent = copy;
    detailTrigger = button;
    details.showModal();
  });
});

const jakartaDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' });
const readableDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'UTC' });
const dateInput = form.elements.namedItem('tanggal');
const timeInput = form.elements.namedItem('jam');
const nameInput = form.elements.namedItem('nama');
const quickForm = document.querySelector('#quick-booking');
const quickDate = quickForm.elements.namedItem('tanggal');
const quickTime = quickForm.elements.namedItem('jam');
let bookingTrigger;

function setMinimumDate() {
  const today = jakartaDate.format(new Date());
  dateInput.min = today;
  quickDate.min = today;
}

function openBooking(trigger, { topic = '', date = '', time = '' } = {}) {
  bookingTrigger = trigger;
  form.reset();
  nameInput.setCustomValidity('');
  form.hidden = false;
  success.hidden = true;
  booking.querySelector('h2').textContent = 'Buat janji konsultasi';
  setMinimumDate();
  form.elements.namedItem('topik').value = topic;
  dateInput.value = date;
  timeInput.value = time;
  booking.showModal();
}

quickTime.replaceChildren(...Array.from(timeInput.options, option => option.cloneNode(true)));
setMinimumDate();
quickDate.addEventListener('focus', setMinimumDate);
quickForm.addEventListener('submit', event => {
  event.preventDefault();
  setMinimumDate();
  if (!quickForm.reportValidity()) return;
  openBooking(event.submitter, { date: quickDate.value, time: quickTime.value });
});

document.querySelectorAll('[data-book]').forEach(button => {
  button.addEventListener('click', () => {
    if (details.open) {
      const topic = details.querySelector('#detail-title').textContent;
      details.close();
      openBooking(detailTrigger, { topic });
    } else {
      openBooking(button);
    }
  });
});

booking.addEventListener('close', () => bookingTrigger?.focus());

document.querySelectorAll('[data-close]').forEach(button => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

nameInput.addEventListener('input', () => nameInput.setCustomValidity(''));

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('nama').trim();
  if (!name) {
    nameInput.setCustomValidity('Masukkan nama untuk mencoba simulasi.');
    nameInput.reportValidity();
    return;
  }
  const date = readableDate.format(new Date(data.get('tanggal') + 'T00:00:00Z'));
  summary.textContent = `${name}, kamu memilih ${data.get('topik')} pada ${date}, pukul ${data.get('jam')} WIB.`;
  booking.querySelector('h2').textContent = 'Jadwal simulasi';
  form.hidden = true;
  success.hidden = false;
  summary.focus();
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
const heroPortrait = document.querySelector('.hero-visual');

if (!reduceMotion.matches && !location.hash && window.scrollY < 40) {
  heroPortrait.dataset.aperture = 'waiting';
  heroPortrait.querySelector('img').decode().then(() => {
    if (reduceMotion.matches || window.scrollY >= 40 || location.hash) {
      delete heroPortrait.dataset.aperture;
      return;
    }
    heroPortrait.dataset.aperture = 'opening';
  }).catch(() => delete heroPortrait.dataset.aperture);

  heroPortrait.addEventListener('animationend', () => {
    delete heroPortrait.dataset.aperture;
  }, { once: true });
}

document.querySelectorAll('.concern-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (reduceMotion.matches || !finePointer.matches || event.pointerType === 'touch') return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--lens-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--lens-y', `${event.clientY - rect.top}px`);
    card.dataset.lens = '';
  });

  card.addEventListener('pointerleave', () => delete card.dataset.lens);
});

const journeySection = document.querySelector('.journey');
const journeyTrack = journeySection.querySelector('.step-list');
const journeySteps = [...journeyTrack.children];
let journeyFrame;

function drawJourney() {
  journeyFrame = undefined;
  if (reduceMotion.matches) {
    journeyTrack.style.removeProperty('--journey-progress');
    journeySteps.forEach(step => delete step.dataset.reached);
    return;
  }

  const rect = journeyTrack.getBoundingClientRect();
  const start = window.innerHeight * 0.84;
  const length = Math.min(window.innerHeight * 0.51, journeySection.offsetHeight);
  const progress = Math.max(0, Math.min(1, (start - rect.top) / length));
  journeyTrack.style.setProperty('--journey-progress', progress.toFixed(3));
  journeySteps.forEach((step, index) => {
    const threshold = index === 0 ? 0.035 : index / (journeySteps.length - 1);
    step.toggleAttribute('data-reached', progress >= threshold);
  });
}

function queueJourneyDraw() {
  if (journeyFrame === undefined) journeyFrame = window.requestAnimationFrame(drawJourney);
}

window.addEventListener('scroll', queueJourneyDraw, { passive: true });
window.addEventListener('resize', queueJourneyDraw);
reduceMotion.addEventListener('change', () => {
  if (reduceMotion.matches) delete heroPortrait.dataset.aperture;
  queueJourneyDraw();
});
queueJourneyDraw();
