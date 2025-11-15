// Basic interactive bits: year, gallery, mobile menu, simple form feedback

// footer year
document.getElementById('footer-year').textContent = new Date().getFullYear();

// mobile menu toggle
const mobileBtn = document.getElementById('mobile-open');
mobileBtn && mobileBtn.addEventListener('click', () => {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// gallery images - simple placeholders from Unsplash
const galleryImages = [
  'https://images.unsplash.com/photo-1544060742-1b5f62e9f6b1?w=800',
  'https://images.unsplash.com/photo-1498804103079-a6351b050096?w=800',
  'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=800',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
  'https://images.unsplash.com/photo-1526318472351-c75fcf070f85?w=800'
];

const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) {
  galleryImages.forEach(src => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Sunroof Cafe photo';
    galleryGrid.appendChild(img);
  });
}

// form submit friendly UX
const orderForm = document.getElementById('order-form');
if (orderForm) {
  orderForm.addEventListener('submit', (e) => {
    // Let the browser handle the post, but show a quick confirm
    setTimeout(() => alert('Thanks — your request has been sent! We will reply to your email.'), 400);
  });
}
