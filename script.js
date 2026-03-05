/* ===============================
   SECTION SHOW / HIDE NAVIGATION
================================= */

const sections = document.querySelectorAll('#home, #projects, #about, #contacts');
const navLinks = document.querySelectorAll('nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);

        sections.forEach(section => section.style.display = 'none');

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

/* ===============================
   NAVBAR SHADOW ON SCROLL
================================= */
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.style.boxShadow = window.scrollY > 50 
        ? '0 8px 20px rgba(0,0,0,0.2)' 
        : '0 4px 12px rgba(0,0,0,0.1)';
});

/* ===============================
   PROJECT IMAGE MODAL
================================= */
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('mediaModal');
const modalContent = document.getElementById('modalContent');
const closeBtn = modal.querySelector('.close');
const nextBtn = modal.querySelector('.next');
const prevBtn = modal.querySelector('.prev');

let currentMedia = [];
let currentIndex = 0;

// Open modal when clicking a card
cards.forEach(card => {
    card.addEventListener('click', () => {
        let media = card.getAttribute('data-media') || card.getAttribute('data-images') || card.getAttribute('data-image');
        if (!media) return;

        currentMedia = media.split(',').map(m => m.trim());
        currentIndex = 0;
        showMedia(currentIndex);
        modal.style.display = 'flex';
    });
});

// Display media at index
function showMedia(index) {
    // Pause any video currently playing
    const existingVideo = modalContent.querySelector('video');
    if (existingVideo) existingVideo.pause();

    modalContent.innerHTML = '';
    const src = currentMedia[index];

    if (src.match(/\.(mp4|webm|ogg)$/i)) {
        const video = document.createElement('video');
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.style.maxWidth = '100%';
        video.style.maxHeight = '80vh';
        modalContent.appendChild(video);
    } else {
        const img = document.createElement('img');
        img.src = src;
        img.style.maxWidth = '100%';
        img.style.maxHeight = '80vh';
        modalContent.appendChild(img);
    }
}

// Navigation buttons
nextBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentMedia.length;
    showMedia(currentIndex);
});

prevBtn?.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentMedia.length) % currentMedia.length;
    showMedia(currentIndex);
});

// Close modal function
function closeModal() {
    const video = modalContent.querySelector('video');
    if (video) video.pause();
    modal.style.display = 'none';
    modalContent.innerHTML = '';
}

closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
