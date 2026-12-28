// Add media paths only when the official files are ready.
const concertMedia = {
  highlights: { video: '', captions: '' },
  creator: { video: './assets/kol-recommendation-2.mp4', captions: '', poster: '' },
  stage: { image: '', alt: '' },
  audience: { image: '', alt: '' },
  sponsorship: { image: '', alt: '' },
};

document.querySelectorAll('[data-media]').forEach((panel) => {
  const media = concertMedia[panel.dataset.media];
  const optionalGroup = panel.closest('[data-optional-media]');
  if (optionalGroup) {
    const hasMedia = Boolean(media.video || media.image);
    panel.closest('.media-card').hidden = !hasMedia;
    if (hasMedia) optionalGroup.hidden = false;
  }
  if (media.video) {
    const video = document.createElement('video');
    video.className = 'media-asset';
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    if (panel.hasAttribute('data-autoplay')) {
      video.defaultMuted = true;
      video.muted = true;
      video.dataset.viewportVideo = '';
    }
    const videoLabel = panel.dataset.autoplay || panel.dataset.videoLabel;
    if (videoLabel) video.setAttribute('aria-label', videoLabel);
    if (media.poster) video.poster = media.poster;
    video.src = media.video;
    if (media.captions) {
      const captions = document.createElement('track');
      captions.kind = 'captions';
      captions.srclang = 'en';
      captions.label = 'English';
      captions.src = media.captions;
      video.append(captions);
    }
    panel.replaceChildren(video);
  }
  if (media.image) {
    const image = document.createElement('img');
    image.className = 'media-asset';
    image.loading = 'lazy';
    image.alt = media.alt;
    image.src = media.image;
    panel.replaceChildren(image);
  }
});

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const hero = document.querySelector('.hero');
if (hero) {
const heroTrack = hero.querySelector('.slides');
const slides = [...heroTrack.querySelectorAll('.slide')];
let heroIndex = 0;
let heroDrag = null;
let ignoreHeroClick = false;
let heroResumeAfter = 0;

function advanceHero(direction) {
  slides[heroIndex].hidden = true;
  slides[heroIndex].classList.remove('enter');
  heroIndex = (heroIndex + direction + slides.length) % slides.length;
  slides[heroIndex].hidden = false;
  slides[heroIndex].classList.add('enter');
}

heroTrack.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) return;
  ignoreHeroClick = false;
  heroDrag = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false };
});
heroTrack.addEventListener('pointermove', (event) => {
  if (heroDrag?.id !== event.pointerId) return;
  const dx = event.clientX - heroDrag.x;
  const dy = event.clientY - heroDrag.y;
  if (!heroDrag.active) {
    if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
      heroDrag = null;
      return;
    }
    if (Math.abs(dx) < 8) return;
    heroDrag.active = true;
    ignoreHeroClick = true;
    heroTrack.setPointerCapture(event.pointerId);
    heroTrack.classList.add('is-dragging');
  }
  const offset = Math.max(-64, Math.min(64, dx * .3));
  if (!reduceMotion.matches) slides[heroIndex].style.transform = 'translateX(' + offset + 'px)';
});
function finishHeroDrag(event) {
  if (heroDrag?.id !== event.pointerId) return;
  const distance = event.clientX - heroDrag.x;
  const changeSlide = heroDrag.active && event.type === 'pointerup' && Math.abs(distance) >= 34;
  if (heroDrag.active) heroResumeAfter = Date.now() + 8000;
  heroDrag = null;
  heroTrack.classList.remove('is-dragging');
  slides[heroIndex].style.removeProperty('transform');
  if (changeSlide) advanceHero(distance < 0 ? 1 : -1);
}
document.addEventListener('pointerup', finishHeroDrag);
document.addEventListener('pointercancel', finishHeroDrag);
heroTrack.addEventListener('lostpointercapture', finishHeroDrag);
heroTrack.addEventListener('dragstart', (event) => event.preventDefault());
heroTrack.addEventListener('click', (event) => {
  if (!ignoreHeroClick || event.detail === 0) return;
  ignoreHeroClick = false;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

setInterval(() => {
  if (heroDrag || Date.now() < heroResumeAfter || reduceMotion.matches || document.hidden || hero.matches(':hover, :focus-within')) return;
  advanceHero(1);
}, 5500);

}
const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');

const header = menu.closest('.header');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  navigation.hidden = !open;
}

navigation.setAttribute('data-menu-panel', '');
setMenu(false);
menu.hidden = false;
menu.addEventListener('click', () => setMenu(navigation.hidden));
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link) return;
  const destination = link.pathname === location.pathname && link.hash ? document.getElementById(link.hash.slice(1)) : null;
  if (destination) {
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
  }
  setMenu(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !navigation.hidden) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target) && !navigation.hidden) setMenu(false);
});

const updatesTrack = document.querySelector('.updates-track');
if (updatesTrack) {
const updates = updatesTrack.closest('.updates');
let manuallyScrolled = false;
let drag = null;
let ignoreClick = false;

updatesTrack.addEventListener('pointerdown', (event) => {
  ignoreClick = false;
  if (event.pointerType !== 'mouse') {
    manuallyScrolled = true;
    return;
  }
  if (event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, left: updatesTrack.scrollLeft, active: false };
});
updatesTrack.addEventListener('pointermove', (event) => {
  if (drag?.id !== event.pointerId) return;
  const distance = event.clientX - drag.x;
  if (!drag.active && Math.abs(distance) < 6) return;
  if (!drag.active) {
    drag.active = true;
    manuallyScrolled = true;
    ignoreClick = true;
    updatesTrack.setPointerCapture(event.pointerId);
    updatesTrack.classList.add('is-dragging');
  }
  updatesTrack.scrollLeft = drag.left - distance;
});
function endUpdatesDrag(event) {
  if (drag?.id !== event.pointerId) return;
  drag = null;
  updatesTrack.classList.remove('is-dragging');
}
document.addEventListener('pointerup', endUpdatesDrag);
document.addEventListener('pointercancel', endUpdatesDrag);
updatesTrack.addEventListener('lostpointercapture', endUpdatesDrag);
updatesTrack.addEventListener('dragstart', (event) => event.preventDefault());
updatesTrack.addEventListener('wheel', (event) => {
  if (event.deltaX || event.shiftKey) manuallyScrolled = true;
}, { passive: true });
updatesTrack.addEventListener('click', (event) => {
  if (ignoreClick && event.detail !== 0) {
    ignoreClick = false;
    event.preventDefault();
    event.stopPropagation();
  }
}, true);

setInterval(() => {
  if (manuallyScrolled || reduceMotion.matches || document.hidden || updates.matches(':hover, :focus-within')) return;
  const first = updatesTrack.firstElementChild;
  const second = first?.nextElementSibling;
  const end = updatesTrack.scrollWidth - updatesTrack.clientWidth;
  if (!second || end <= 1) return;
  if (updatesTrack.scrollLeft >= end - 2) {
    updatesTrack.scrollTo({ left: 0, behavior: 'smooth' });
  } else {
    updatesTrack.scrollBy({ left: second.offsetLeft - first.offsetLeft, behavior: 'smooth' });
  }
}, 4500);

}
const contactArrow = document.querySelector('.contact-arrow');
if (contactArrow && 'IntersectionObserver' in window && !reduceMotion.matches) {
  const contactObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    contactArrow.classList.add('is-cueing');
    contactObserver.disconnect();
  }, { threshold: 0.5 });
  contactObserver.observe(contactArrow.parentElement);
}

const lineupRail = document.querySelector('#lineup-rail');
const lineupViewer = document.querySelector('.lineup-viewer');
if (lineupRail && lineupViewer) {
const lineupImage = lineupViewer.querySelector('img');
lineupRail.addEventListener('click', (event) => {
  const card = event.target.closest('.lineup-card');
  if (!card) return;
  const poster = card.querySelector('img');
  lineupImage.src = poster.currentSrc || poster.src;
  lineupImage.alt = poster.alt;
  lineupViewer.showModal();
});

let lineupDrag = null;
let ignoreLineupClick = false;
lineupRail.addEventListener('pointerdown', (event) => {
  ignoreLineupClick = false;
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  lineupDrag = { id: event.pointerId, x: event.clientX, left: lineupRail.scrollLeft, active: false };
});
lineupRail.addEventListener('pointermove', (event) => {
  if (lineupDrag?.id !== event.pointerId) return;
  const distance = event.clientX - lineupDrag.x;
  if (!lineupDrag.active && Math.abs(distance) < 6) return;
  if (!lineupDrag.active) {
    lineupDrag.active = true;
    ignoreLineupClick = true;
    lineupRail.setPointerCapture(event.pointerId);
    lineupRail.classList.add('is-dragging');
  }
  lineupRail.scrollLeft = lineupDrag.left - distance;
});
function endLineupDrag(event) {
  if (lineupDrag?.id !== event.pointerId) return;
  lineupDrag = null;
  lineupRail.classList.remove('is-dragging');
}
document.addEventListener('pointerup', endLineupDrag);
document.addEventListener('pointercancel', endLineupDrag);
lineupRail.addEventListener('lostpointercapture', endLineupDrag);
lineupRail.addEventListener('click', (event) => {
  if (!ignoreLineupClick || event.detail === 0) return;
  ignoreLineupClick = false;
  event.preventDefault();
  event.stopImmediatePropagation();
}, true);

}
const featuredVideos = [...document.querySelectorAll('video[data-viewport-video]')];
const videoSoundButtons = [...document.querySelectorAll('[data-video-sound]')];
if ('IntersectionObserver' in window && featuredVideos.length > 0) {
  const visibility = new Map();
  let selectedVideo = null;
  let soundEnabled = false;
  let playAttempt = 0;

  function playFeatured(video) {
    const attempt = ++playAttempt;
    video.muted = !soundEnabled;
    video.play().catch((error) => {
      if (attempt !== playAttempt || selectedVideo !== video || error.name !== 'NotAllowedError' || video.muted) return;
      video.muted = true;
      video.play().catch(() => {});
    });
  }

  function updateVisibleVideo() {
    const next = document.hidden || reduceMotion.matches ? null : featuredVideos.reduce((best, video) => {
      const ratio = visibility.get(video) || 0;
      return ratio >= 0.5 && (!best || ratio > visibility.get(best)) ? video : best;
    }, null);
    if (next === selectedVideo) return;
    playAttempt++;
    if (selectedVideo) selectedVideo.pause();
    selectedVideo = next;
    if (next) playFeatured(next);
  }

  const videoObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) visibility.set(entry.target, entry.intersectionRatio);
    updateVisibleVideo();
  }, { threshold: [0, 0.5, 0.75, 1] });
  featuredVideos.forEach((video) => {
    videoObserver.observe(video);
    video.addEventListener('play', () => {
      featuredVideos.forEach((other) => { if (other !== video) other.pause(); });
    });
  });
  document.addEventListener('visibilitychange', updateVisibleVideo);
  reduceMotion.addEventListener('change', updateVisibleVideo);

  for (const button of videoSoundButtons) {
    const video = button.closest('section').querySelector('video[data-viewport-video]');
    if (!video) continue;
    button.hidden = false;
    button.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      for (const control of videoSoundButtons) {
        control.textContent = soundEnabled ? 'Mute videos' : 'Enable video sound';
      }
      if (soundEnabled) {
        if (selectedVideo && selectedVideo !== video) selectedVideo.pause();
        selectedVideo = video;
        playFeatured(video);
      } else {
        featuredVideos.forEach((item) => { item.muted = true; });
      }
    });
  }
}
