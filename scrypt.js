// Toggle mobile menu
const toggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// OPTIONAL: Fade-in on scroll (only if you want to add animations)
const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.1
});

fadeElements.forEach(el => observer.observe(el));

// LIGHTBOX LOGIC
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxVideo = document.getElementById('lightbox-video');
const closeBtn = document.querySelector('.lightbox-close');

document.querySelectorAll('.media-masonry img').forEach(img => {
  img.addEventListener('click', () => {
    lightbox.classList.remove('hidden');
    lightbox.classList.add('showing-img');
    lightboxImg.src = img.src;
    lightboxVideo.src = '';
  });
});

document.querySelectorAll('.media-masonry video').forEach(video => {
  video.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); // stop default click/play
    lightbox.classList.remove('hidden');
    lightbox.classList.add('showing-video');
    lightboxVideo.src = video.src;
    lightboxImg.src = '';
    video.pause(); // just in case
  });
});


closeBtn.addEventListener('click', () => {
  lightbox.classList.add('hidden');
  lightbox.classList.remove('showing-img', 'showing-video');
  lightboxImg.src = '';
  lightboxVideo.src = '';
});

// Optional: close on ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeBtn.click();
});
