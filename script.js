const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];

const slides = $$('.hero-slide');
const dots = $('#heroDots');
let slideIndex = 0;
let slideTimer;

slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', `Show slide ${i+1}`);
  b.addEventListener('click', () => showSlide(i));
  dots.appendChild(b);
});

function showSlide(i){
  slideIndex = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('active', n === slideIndex));
  $$('#heroDots button').forEach((b,n) => b.classList.toggle('active', n === slideIndex));
}
function restartSlider(){
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(slideIndex + 1), 5000);
}
$('#heroPrev').addEventListener('click', () => { showSlide(slideIndex - 1); restartSlider(); });
$('#heroNext').addEventListener('click', () => { showSlide(slideIndex + 1); restartSlider(); });
showSlide(0); restartSlider();

const nav = $('#nav');
$('#menu').addEventListener('click', () => nav.classList.toggle('open'));
$$('#nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const modal = $('#quoteModal');
const serviceSelect = $('select[name="service"]');
function openQuote(service=''){
  modal.classList.add('open');
  modal.setAttribute('aria-hidden','false');
  if(service) serviceSelect.value = service;
  document.body.style.overflow='hidden';
}
function closeQuote(){
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
$$('[data-open-quote]').forEach(b => b.addEventListener('click', () => openQuote()));
$$('[data-product]').forEach(b => b.addEventListener('click', () => openQuote(b.dataset.product)));
$$('[data-package]').forEach(b => b.addEventListener('click', () => openQuote(b.dataset.package)));
$('#closeQuote').addEventListener('click', closeQuote);
modal.addEventListener('click', e => { if(e.target === modal) closeQuote(); });

const toast = $('#toast');
function showToast(){
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 4200);
}

$('#quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  const message = [
    'Hello Createk, I would like a campaign printing quote.',
    '',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email || 'Not provided'}`,
    `Service: ${data.service}`,
    `Quantity: ${data.quantity || 'Not specified'}`,
    `Required by: ${data.date || 'Not specified'}`,
    `Details: ${data.details || 'Not provided'}`
  ].join('\n');
  const url = `https://wa.me/254792538394?text=${encodeURIComponent(message)}`;
  closeQuote();
  showToast();
  setTimeout(()=>window.open(url,'_blank','noopener'),250);
});

const gallery = [
  ['assets/campaign-01.jpg','Campaign Apparel'],
  ['assets/campaign-02.jpg','Custom Jerseys'],
  ['assets/campaign-03.jpg','Branded Aprons'],
  ['assets/campaign-04.jpg','Political Apparel'],
  ['assets/campaign-05.jpg','Fabric Merchandise'],
  ['assets/campaign-06.jpg','Campaign Jerseys'],
  ['assets/campaign-07.jpg','Posters'],
  ['assets/campaign-08.jpg','Createk Branding'],
  ['assets/campaign-09.jpg','Large Format Artwork'],
  ['assets/campaign-10.jpg','Print & Brand Showcase']
];

let galleryIndex = 0;
const lightbox = $('#lightbox');
const lightboxImage = $('#lightboxImage');
const lightboxCaption = $('#lightboxCaption');

function openGallery(i){
  galleryIndex = i;
  const [src, title] = gallery[i];
  lightboxImage.src = src;
  lightboxImage.alt = title;
  lightboxCaption.textContent = title;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeGallery(){
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
function moveGallery(dir){
  galleryIndex = (galleryIndex + dir + gallery.length) % gallery.length;
  openGallery(galleryIndex);
}
$$('[data-gallery]').forEach(b => b.addEventListener('click', () => openGallery(Number(b.dataset.gallery))));
$('#lightboxClose').addEventListener('click', closeGallery);
$('#lightboxPrev').addEventListener('click', () => moveGallery(-1));
$('#lightboxNext').addEventListener('click', () => moveGallery(1));
lightbox.addEventListener('click', e => { if(e.target === lightbox) closeGallery(); });

document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ closeQuote(); closeGallery(); }
  if(lightbox.classList.contains('open')){
    if(e.key === 'ArrowLeft') moveGallery(-1);
    if(e.key === 'ArrowRight') moveGallery(1);
  }
});


// Keep local campaign images visible even if one file is missing or temporarily fails to decode.
$$('img[src^="assets/"]').forEach(img => {
  img.addEventListener('error', () => {
    img.style.display = 'none';
    const holder = img.closest('.product-image, .gallery-item, .hero-slide, .brand');
    if (holder && !holder.querySelector('.image-fallback')) {
      const fallback = document.createElement('div');
      fallback.className = 'image-fallback';
      fallback.textContent = 'CREATEK';
      holder.appendChild(fallback);
    }
  });
});
