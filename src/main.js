import { CONTACT, categories, pages } from './data.js';

const CATALOGUE_ASSET_VERSION = '20261222';
const asset = (path) => {
  const src = path || '/assets/water-treatment-plant-installations/IMG-20261117-WA0026.jpg';
  return `${src}${src.includes('?') ? '&' : '?'}v=${CATALOGUE_ASSET_VERSION}`;
};
const optimized = (src, width=1200, quality=80) => `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&q=${quality}&fm=webp`;
const waLink = (text='Hello Bumpadeals, I would like to make an enquiry.') => `https://wa.me/${CONTACT.whatsappHref}?text=${encodeURIComponent(text)}`;
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = '<svg class="arrow-icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 16 16 4M6 4h10v10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const productUrl = c => `${c.slug}.html`;

const customerReviews = [
  {name:'Chinedu Okafor',rating:5,role:'',text:'Fast delivery and the filtration media was exactly what we ordered. The team even helped us with installation.'},
  {name:'Amina Bello',rating:5,role:'',text:'Our water quality improved right after the new treatment setup. Very professional from quote to commissioning.'},
  {name:'Tunde Adeyemi',rating:5,role:'',text:'They sourced the pumps we needed when others couldn\'t. Responsive on WhatsApp and honest on pricing.'},
  {name:'Ngozi Eze',rating:5,role:'',text:'Genuine parts, fair prices, and quick answers to technical questions. I now buy all my fittings here.'},
  {name:'Ibrahim Musa',rating:4,role:'',text:'Good quality equipment and a clear quote. Delivery took a day longer than expected, but they kept us updated.'},
  {name:'Segun Balogun',rating:4,role:'',text:'Solid range of pumps and valves. I\'d love to see more sizes in stock, but the service is great.'},
  {name:'Funke Adebayo',rating:4,role:'School Administrator',text:'They designed a water treatment setup for our school within our budget. Installation was neat and well explained.'},
  {name:'Emeka Nwosu',rating:4,role:'',text:'The filter works well and the water tastes better. A bit more after-sales follow-up would make it perfect.'},
  {name:'Halima Yusuf',rating:4,role:'Procurement Officer',text:'Professional team and proper documentation. Price was competitive, and the datasheets helped our approval process.'},
  {name:'Oluwaseun Ajayi',rating:4,role:'',text:'Good advice on picking the right system for our farm. The product arrived well packed, and setup was smooth.'},
  {name:'Peter Danjuma',rating:4,role:'Facility Engineer',text:'Reliable supplier for industrial components. Would like an online catalogue with stock status, but otherwise very satisfied.'}
];
const reviewAverage = (customerReviews.reduce((sum,r)=>sum+r.rating,0)/customerReviews.length).toFixed(1);
const reviewStars = rating => '★'.repeat(rating)+'☆'.repeat(5-rating);
const reviewCard = (r,i) => `<article class="customer-review-card" data-reveal data-reveal-delay="${(i%3)*60}"><div class="customer-review-stars" aria-label="${r.rating} out of 5 stars">${reviewStars(r.rating)}</div><p class="customer-review-text">“${esc(r.text)}”</p><div class="customer-review-person"><strong>${esc(r.name)}</strong>${r.role?`<span>${esc(r.role)}</span>`:''}</div></article>`;
function homeReviewSection(){
  return `<section class="section home-testimonials" id="customer-testimonials"><div class="container">
    <div class="section-heading" data-reveal><div><span class="eyebrow">CUSTOMER REVIEWS</span><h2>What customers<br><em>say about us.</em></h2></div><p>Feedback shared by customers about their experience with Bumpadeals Nigeria Limited.</p></div>
    <div class="reviews-overview" data-reveal><div class="reviews-score"><strong>${reviewAverage}</strong><span class="customer-review-stars">${reviewStars(5)}</span><small>Average rating from ${customerReviews.length} supplied reviews</small></div><div class="reviews-source"><b>${customerReviews.length} customer reviews</b><span>Review text and ratings supplied by the business from its Google review page.</span></div></div>
    <div class="customer-review-grid home-review-grid">${customerReviews.slice(0,3).map(reviewCard).join('')}</div>
    <div class="section-foot"><a class="button button-outline-dark" href="about.html#customer-reviews">Read all ${customerReviews.length} reviews ${arrow}</a></div>
  </div></section>`;
}
function fullReviewsSection(){
  return `<section class="section about-customer-reviews" id="customer-reviews"><div class="container">
    <div class="section-heading"><div><span class="eyebrow">CUSTOMER TESTIMONIALS</span><h2>Experiences from<br><em>our customers.</em></h2></div><p>These reviews and star ratings were supplied by Bumpadeals from its Google review page.</p></div>
    <div class="reviews-overview"><div class="reviews-score"><strong>${reviewAverage}</strong><span class="customer-review-stars">${reviewStars(5)}</span><small>Average rating · ${customerReviews.length} reviews</small></div><div class="reviews-source"><b>All customer feedback</b><span>Individual reviews are shown below in full, including their original star ratings.</span></div></div>
    <div class="customer-review-grid full-review-grid">${customerReviews.map(reviewCard).join('')}</div>
  </div></section>`;
}

function header(active='') {
  const productLinks = categories.map(c => `<a href="${productUrl(c)}"><span>${esc(c.short)}</span><small>${esc(c.eyebrow)}</small></a>`).join('');
  return `
  <div class="topbar"><div class="container topbar-inner"><span class="topbar-note"><i class="status-dot"></i> Water treatment · Filtration · Industrial supply</span><div class="topbar-contacts"><a class="topbar-call" href="tel:${CONTACT.phoneHref}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a15 15 0 0 0 5.7 5.7L16 13l5 2v4c0 1.1-.9 2-2 2C10 21 3 14 3 5c0-1.1.9-2 2-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Call <b>${CONTACT.phone}</b></a><span class="topbar-divider"></span><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></div></div></div>
  <header class="site-header" id="top"><div class="container header-inner">
    <a class="brand" href="index.html" aria-label="Bumpadeals Nigeria Limited home"><img src="/assets/brand/bumpadeals-logo-transparent.svg" alt="Bumpadeals Nigeria Limited"><span class="brand-subline">WATER · PUMPING · INDUSTRIAL</span></a>
    <nav class="main-nav" aria-label="Main navigation">
      <a class="nav-link ${active==='home'?'active':''}" href="index.html">Home</a>
      <a class="nav-link ${active==='about'?'active':''}" href="about.html">About Us</a>
      <a class="nav-link ${active==='services'?'active':''}" href="services.html">Services</a>
      <div class="nav-dropdown ${active==='products'?'active':''}"><a class="nav-link" href="products.html" aria-haspopup="true">Products <span class="chevron">⌄</span></a><div class="dropdown-panel"><div class="dropdown-heading"><span>OUR RANGE</span><a href="products.html">Explore all products ${arrow}</a></div><div class="dropdown-grid">${productLinks}</div></div></div>
      <a class="nav-link ${active==='faqs'?'active':''}" href="faqs.html">FAQs</a>
      <a class="nav-link ${active==='installations'?'active':''}" href="installations.html">Gallery</a>
      <a class="nav-link" href="contact.html">Contact</a>
      <a class="nav-link" href="booking.html">Book a Visit</a>
      <a class="nav-quote" href="quote.html">Request a quote ${arrow}</a>
    </nav>
    <div class="header-tools"><a class="header-call" href="tel:${CONTACT.phoneHref}" aria-label="Call Bumpadeals on ${CONTACT.phone}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a15 15 0 0 0 5.7 5.7L16 13l5 2v4c0 1.1-.9 2-2 2C10 21 3 14 3 5c0-1.1.9-2 2-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Call</span></a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button></div>
  </div></header>`;
}
function footer() {
  return `<footer class="site-footer"><div class="container footer-main">
    <div class="footer-brand"><a class="footer-logo" href="index.html"><img src="/assets/brand/bumpadeals-logo-transparent.svg" alt="Bumpadeals Nigeria Limited logo"></a><p>Reliable solutions for the supply, installation and maintenance of water treatment systems, pumping technologies and industrial equipment around Nigeria.</p><a class="footer-whatsapp" href="${waLink()}" target="_blank" rel="noopener">Talk to our team ${arrow}</a></div>
    <div class="footer-col"><span class="footer-label">EXPLORE</span><a href="about.html">About us</a><a href="services.html">Services</a><a href="faqs.html">FAQs</a><a href="products.html">Products & solutions</a><a href="installations.html">Image gallery</a><a href="index.html#booking-request">Book a site visit</a><a href="index.html#contact-request">Contact form</a><a href="quote.html">Request a quote</a></div>
    <div class="footer-col"><span class="footer-label">PRODUCTS</span><a href="water-treatment-equipment.html">Treatment equipment</a><a href="water-treatment-chemicals.html">Chemicals & media</a><a href="water-pumps.html">Pumps & controls</a><a href="fob-filter-cartridges.html">F.O.B Filters</a></div>
    <div class="footer-col footer-contact"><span class="footer-label">GET IN TOUCH</span><a href="tel:${CONTACT.phoneHref}">Call: ${CONTACT.phone}</a><a href="https://wa.me/${CONTACT.whatsappHref}" target="_blank" rel="noopener">WhatsApp: ${CONTACT.whatsapp}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><a href="${CONTACT.facebook}" target="_blank" rel="noopener">Facebook: Bumpadeals Nig</a><p><a href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">${CONTACT.address} · Get directions ↗</a></p><p class="footer-hours">${CONTACT.hours}</p></div>
  </div><div class="footer-cac-registration" aria-label="Company CAC registration"><div class="container footer-cac-registration-inner"><span class="footer-cac-seal" aria-hidden="true">✓</span><div><strong>CAC REGISTERED COMPANY</strong><span>BUMPADEALS NIGERIA LIMITED</span><b>RC ${esc(CONTACT.cacNumber)}</b></div></div></div><div class="container footer-bottom"><span class="footer-cac">© <span data-year></span> Bumpadeals Nigeria Limited</span><span>Water treatment · Pumping · Industrial supply</span><a href="#top">Back to top ↑</a></div></footer>
  <a class="floating-wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat with Bumpadeals on WhatsApp"><svg class="wa-icon" viewBox="0 0 48 48" aria-hidden="true"><path fill="#fff" d="M24 3.5C12.7 3.5 3.5 12.4 3.5 23.4c0 3.8 1.1 7.4 3.2 10.5L4.5 44l10.4-2.7c2.8 1.5 5.9 2.2 9.1 2.2 11.3 0 20.5-8.9 20.5-19.9S35.3 3.5 24 3.5Z"/><path fill="#167A55" d="M18.2 14.1c-.5-1.1-1.1-1.1-1.6-1.1h-1.3c-.5 0-1.2.2-1.8.8-.6.7-2.3 2.2-2.3 5.3s2.4 6.1 2.7 6.5c.3.4 4.5 7.1 11 9.7 5.4 2.1 6.5 1.7 7.7 1.6 1.2-.1 3.8-1.5 4.4-2.9.5-1.4.5-2.6.4-2.9-.2-.3-.6-.5-1.3-.8l-4.3-2.1c-.6-.3-1.1-.4-1.6.4-.5.7-1.8 2.1-2.2 2.6-.4.5-.8.6-1.5.2-.7-.3-2.9-1-5.5-3.2-2-1.7-3.3-3.8-3.7-4.5-.4-.7 0-1 .3-1.4.3-.3.7-.8 1-1.2.3-.4.4-.7.6-1.2.2-.5.1-.9 0-1.2l-1.9-4.6Z"/></svg><span>WhatsApp</span></a>`;
}

function ctaBand(title='Have a project or product requirement?', body='Tell us what you need and our team will help you identify the next step.', primary='Request a quote') {
  return `<section class="cta-band"><div class="container cta-inner"><div><span class="eyebrow light-eyebrow">LET’S TALK ABOUT YOUR REQUIREMENTS</span><h2>${title}</h2><p>${body}</p></div><div class="cta-actions"><a class="button button-lime" href="quote.html">${primary} ${arrow}</a><a class="text-link text-link-light" href="${waLink()}" target="_blank" rel="noopener">Chat on WhatsApp ${arrow}</a></div></div><div class="cta-watermark">B.</div></section>`;
}

function breadcrumbs(items) { return `<div class="breadcrumbs"><a href="index.html">Home</a>${items.map(x=>`<span> / </span>${x.href?`<a href="${x.href}">${esc(x.label)}</a>`:`<span>${esc(x.label)}</span>`}`).join('')}</div>`; }

function home() {
  const slides = [
    {eyebrow:'ENGINEERED FOR WATER SYSTEMS', title:'Engineering better<br><em>water systems.</em>', copy:'Water treatment equipment, filtration products and industrial components for the systems people rely on.', image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg', alt:'Bumpadeals water treatment equipment and installation', tag:'TREATMENT SYSTEMS'},
    {eyebrow:'PUMPING & PROCESS CONTROL', title:'Control flow.<br><em>Keep systems moving.</em>', copy:'Pumps, pressure controls and motor-control equipment for dependable water movement and process operation.', image:categoryMainImage(categories.find(c=>c.id==='pumps')), alt:'Bumpadeals water pump for pressure-control systems', tag:'PUMPING SOLUTIONS'},
    {eyebrow:'ELECTRICAL CONTROL & PROTECTION', title:'Built for dependable<br><em>system control.</em>', copy:'Electrical panels and industrial control components for pumping, water treatment and automation systems.', image:categoryMainImage(categories.find(c=>c.id==='electrical')), alt:'Assembled electrical control panel supplied by Bumpadeals', tag:'ELECTRICAL CONTROL PANELS'},
    {eyebrow:'FILTRATION MEDIA & COMPONENTS', title:'The right components<br><em>make the difference.</em>', copy:'Explore filtration media, filter cartridges and replacement components for water treatment applications.', image:'/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0110.jpg', alt:'F.O.B string wound sediment filter cartridges', tag:'FILTRATION PRODUCTS'},
    {eyebrow:'PROJECTS & INSTALLATIONS', title:'Explore our<br><em>image gallery.</em>', copy:'Browse photographs of water treatment systems, filtration equipment and installation work supplied by Bumpadeals.', image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg', alt:'Water treatment plant and filtration equipment shown in the Bumpadeals image gallery', tag:'PROJECT IMAGE GALLERY', primaryLabel:'View image gallery', primaryHref:'installations.html'},
    {eyebrow:'CORPORATE AFFAIRS COMMISSION', title:'A CAC registered<br><em>Nigerian company.</em>', copy:'Bumpadeals Nigeria Limited is registered with the Corporate Affairs Commission. Registration number: RC 1174405.', image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg', alt:'Bumpadeals water treatment equipment representing its registered Nigerian business', tag:'CAC REGISTERED · RC 1174405', primaryLabel:'About Bumpadeals', primaryHref:'about.html'}
  ];
  return `${header('home')}
  <main>
    <section class="hero-home"><div class="hero-grid-lines"></div><div class="container hero-home-inner">
      <div class="hero-copy" data-reveal><div class="hero-overline"><span class="eyebrow" data-hero-eyebrow>${slides[0].eyebrow}</span><span class="overline-rule"></span><span class="overline-index">01 / 05</span></div>
        <h1 data-hero-title>${slides[0].title}</h1><p class="hero-lede" data-hero-copy>${slides[0].copy}</p>
        <div class="hero-actions"><a class="button button-primary" data-hero-primary href="products.html">Explore products ${arrow}</a><a class="button button-orange" href="quote.html">Request a quote ${arrow}</a></div>
        <div class="hero-proof"><div><b>01</b><span>Equipment<br>& components</span></div><div><b>02</b><span>Filtration<br>& treatment</span></div><div><b>03</b><span>Supply &<br>installation</span></div></div>
      </div>
      <div class="hero-visual" data-reveal data-reveal-delay="120"><div class="hero-photo-frame"><img data-hero-image src="${slides[0].image}" alt="${slides[0].alt}" loading="eager" fetchpriority="high" decoding="async"><div class="hero-photo-shade"></div><div class="hero-photo-caption"><span class="caption-dot"></span><span data-hero-tag>${slides[0].tag}</span></div><div class="hero-photo-coordinates">BUMPADEALS / NG</div></div><div class="hero-side-note"><span>WATER. PROCESS. PERFORMANCE.</span><span class="vertical-line"></span><span>01—05</span></div><div class="hero-controls"><div class="hero-control-label">FEATURED SOLUTIONS</div><div class="hero-control-buttons">${slides.map((s,i)=>`<button class="hero-tab ${i===0?'selected':''}" data-slide="${i}" aria-label="Show ${s.tag.toLowerCase()} image"><span>0${i+1}</span><i></i></button>`).join('')}</div></div></div>
    </div><div class="hero-bottom-border"></div></section>

    <section class="intro-strip"><div class="container intro-strip-inner"><p><span class="strip-mark">B.</span><span>One partner for water treatment, pumping, filtration and industrial control requirements.</span></p><a href="about.html" class="text-link">Get to know us ${arrow}</a></div></section>

    <section class="feature-section home-range-intro"><div class="feature-image" data-reveal><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg" alt="Water treatment plant installation with filtration vessels" loading="lazy"><div class="feature-image-label"><span>PRODUCTS & PROJECT SUPPORT</span><b>From selection to site</b></div></div><div class="feature-copy" data-reveal><span class="eyebrow">EXPLORE THE CATALOGUE</span><h2>Find the right<br><em>product for your system.</em></h2><p>Browse the product categories, then open a category to see the individual products, their names, descriptions and photographs. Each listing helps you identify what you need before making an enquiry.</p><div class="feature-points"><div><span>01</span><div><b>Browse product categories</b><p>Choose water treatment chemicals, equipment, pumps, filtration or industrial components.</p></div></div><div><span>02</span><div><b>See the actual products</b><p>Review product names, packaging and photographs on each category page.</p></div></div><div><span>03</span><div><b>Enquire with confidence</b><p>Ask about the exact product you have selected or request a project quotation.</p></div></div></div><a class="button button-primary" href="products.html">Browse all products ${arrow}</a></div></section>

    <section class="section section-installations home-installation-gallery"><div class="container">
      <div class="section-heading" data-reveal><div><span class="eyebrow">OUR WORK IN PICTURES</span><h2>See our work<br><em>in the field.</em></h2></div><p>Take a closer look at water-treatment installations, equipment and components through photographs supplied by Bumpadeals.</p></div>
      <div class="installation-preview">
        <a class="install-main" href="installations.html" aria-label="View the full installation gallery"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0023.jpg" alt="Water treatment plant installation" loading="lazy"><span class="install-label">WATER TREATMENT SYSTEMS</span></a>
        <a href="installations.html" aria-label="View equipment and component photographs"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0025.jpg" alt="Water treatment equipment and components" loading="lazy"><span class="install-label">EQUIPMENT & COMPONENTS</span></a>
        <a href="installations.html" aria-label="View more project photographs"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0026.jpg" alt="Water treatment system equipment" loading="lazy"><span class="install-label">PROJECT PHOTOGRAPHY</span></a>
      </div>
      <div class="section-foot"><a class="button button-outline-dark" href="installations.html">Explore the full gallery →</a></div>
    </div></section>

    ${ctaBand('Need a product or project quotation?','Tell us what you are looking for and share any quantity or application details you have.','Request a quotation')}
  </main>${footer()}`;
}
function categoryMainImage(c) {
  const docs = window.BUMPADEALS_DOCX_PHOTOS || {};
  if (c.id === 'pumps') {
    return docs.pumps?.find(photo => photo.name === 'image1.png')?.src
      || '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0013.jpg';
  }
  if (c.id === 'electrical') {
    return docs.electrical?.find(photo => photo.name === 'image12.jpeg')?.src
      || '/assets/electrical-components-for-control-system/IMG-20261117-WA0127.jpg';
  }
  return c.image;
}

function productCard(c,i) {
  return `<a class="product-tile" href="${productUrl(c)}" data-reveal data-reveal-delay="${(i%3)*70}"><div class="product-tile-image"><img src="${optimized(asset(categoryMainImage(c)),640,74)}" alt="${esc(c.title)}" loading="lazy"><span class="tile-index">0${i+1}</span><span class="tile-arrow">↗</span></div><div class="product-tile-content"><span class="eyebrow">${esc(c.eyebrow)}</span><h3>${esc(c.title)}</h3><p>${esc(c.description)}</p><span class="card-link">View details <b>→</b></span></div></a>`;
}

const productImageMap = {
  chemicals: [
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0081.jpg',
    '/assets/product-images/aluminium-sulphate.webp',
    '/assets/product-images/hydrated-lime.webp',
    '/assets/product-images/soda-ash.webp',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0084.jpg',
    '/assets/product-images/calcite.webp',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0082.jpg',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0159.jpg',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0100.jpg',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0079.jpg',
    '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0113.jpg'
  ],
  equipment: [
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0138.jpg',
    null,
    null,
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0133.jpg',
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0146.jpg',
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0140.jpg',
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0135.jpg',
    null,
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0148.jpg',
    null,
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0149.jpg',
    '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0151.jpg'
  ],
  pumps: [
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0013.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0004.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0016.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0018.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0015.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0020.jpg',
    '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0003.jpg'
  ],
  dosing: [
    '/assets/dosing-pump/IMG-20261117-WA0095.jpg',
    '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0087.jpg'
  ],
  electrical: [
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0132.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0125.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0122.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0131.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0128.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0130.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0124.jpg',
    null,
    null,
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0126.jpg',
    '/assets/electrical-components-for-control-system/IMG-20261117-WA0127.jpg'
  ],
  vfds: [
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0074.jpg',
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0072.jpg',
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0075.jpg',
    null,
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0076.jpg'
  ],
  soft: [
    '/assets/soft-starters/IMG-20261117-WA0006.jpg',
    '/assets/soft-starters/IMG-20261117-WA0008.jpg',
    '/assets/soft-starters/IMG-20261117-WA0005.jpg',
    '/assets/soft-starters/IMG-20261117-WA0012.jpg',
    '/assets/soft-starters/IMG-20261117-WA0007.jpg'
  ],
  frp: [
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0107.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0109.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0106.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0103.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0105.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0114.jpg'
  ],
  compressors: ['/assets/industrial-air-compressor/IMG-20261117-WA0136.jpg'],
  fob: [
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0110.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0096.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0155.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0153.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0112.jpg'
  ]
};
const singleProductPhotoMap = {
  vfds: [
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0072.jpg','/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0073.jpg',
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0074.jpg','/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0075.jpg',
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0076.jpg','/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0077.jpg',
    '/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0078.jpg'
  ],
  soft: [
    '/assets/soft-starters/IMG-20261117-WA0005.jpg','/assets/soft-starters/IMG-20261117-WA0006.jpg',
    '/assets/soft-starters/IMG-20261117-WA0007.jpg','/assets/soft-starters/IMG-20261117-WA0008.jpg',
    '/assets/soft-starters/IMG-20261117-WA0009.jpg','/assets/soft-starters/IMG-20261117-WA0010.jpg',
    '/assets/soft-starters/IMG-20261117-WA0011.jpg','/assets/soft-starters/IMG-20261117-WA0012.jpg'
  ],
  frp: [
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0098.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0099.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0101.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0103.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0105.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0106.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0107.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0109.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0111.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0114.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0115.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0116.jpg',
    '/assets/frp-sectional-panel-tank/IMG-20261117-WA0120.jpg','/assets/frp-sectional-panel-tank/IMG-20261117-WA0121.jpg'
  ],
  compressors: [
    '/assets/industrial-air-compressor/IMG-20261117-WA0134.jpg','/assets/industrial-air-compressor/IMG-20261117-WA0136.jpg',
    '/assets/industrial-air-compressor/IMG-20261117-WA0147.jpg','/assets/industrial-air-compressor/IMG-20261117-WA0152.jpg'
  ],
  fob: [
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0091.jpg','/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0094.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0096.jpg','/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0110.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0112.jpg','/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0153.jpg',
    '/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0154.jpg','/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0155.jpg'
  ]
};

const productCategoryExtraImageMap = {
  "chemicals": [
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0080.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0083.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0085.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0102.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0104.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0117.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0118.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0119.jpg",
    "/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0160.jpg"
  ],
  "equipment": [
    "/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0137.jpg",
    "/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0141.jpg",
    "/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0139.jpg",
    "/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0144.jpg",
    "/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0150.jpg"
  ],
  "pumps": [
    "/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0013.jpg",
    "/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0014.jpg",
    "/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0017.jpg",
    "/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0019.jpg",
    "/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0021.jpg"
  ],
  "dosing": [
    "/assets/dosing-pump/IMG-20261117-WA0086.jpg",
    "/assets/dosing-pump/IMG-20261117-WA0088.jpg",
    "/assets/dosing-pump/IMG-20261117-WA0090.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0089.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0092.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0093.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0097.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0108.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0156.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0157.jpg",
    "/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0158.jpg"
  ],
  "electrical": [
    "/assets/electrical-components-for-control-system/IMG-20261117-WA0123.jpg"
  ],
  "vfds": [
    "/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0073.jpg",
    "/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0078.jpg",
    "/assets/variable-frequency-drive-(vfd)/IMG-20261117-WA0077.jpg"
  ],
  "soft": [
    "/assets/soft-starters/IMG-20261117-WA0005.jpg",
    "/assets/soft-starters/IMG-20261117-WA0009.jpg",
    "/assets/soft-starters/IMG-20261117-WA0010.jpg"
  ],
  "frp": [
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0098.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0099.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0101.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0111.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0115.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0116.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0120.jpg",
    "/assets/frp-sectional-panel-tank/IMG-20261117-WA0121.jpg"
  ],
  "compressors": [
    "/assets/industrial-air-compressor/IMG-20261117-WA0134.jpg",
    "/assets/industrial-air-compressor/IMG-20261117-WA0147.jpg",
    "/assets/industrial-air-compressor/IMG-20261117-WA0152.jpg"
  ],
  "fob": [
    "/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0094.jpg",
    "/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0112.jpg",
    "/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0154.jpg"
  ]
};

const productItemExtraImageMap = {
  chemicals: {
    4: [
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0085.jpg',
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0102.jpg',
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0104.jpg',
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0118.jpg',
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0119.jpg',
      '/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0160.jpg'
    ],
    8: ['/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0117.jpg'],
    10: ['/assets/chemicals-and-media-for-water-treatment-plant/IMG-20261117-WA0083.jpg']
  },
  equipment: {
    4: ['/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0142.jpg'],
    5: ['/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0141.jpg'],
    7: [
      '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0143.jpg',
      '/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0145.jpg'
    ],
    11: ['/assets/water-treatment-equipment-and-parts/IMG-20261117-WA0137.jpg']
  },
  pumps: {
    0: [
      '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0014.jpg',
      '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0017.jpg'
    ],
    3: ['/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0021.jpg'],
    5: [
      '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0019.jpg',
      '/assets/water-pumps,-pressure-control-and-float-switch/IMG-20261117-WA0022.jpg'
    ]
  },
  dosing: {
    0: [
      '/assets/dosing-pump/IMG-20261117-WA0086.jpg',
      '/assets/dosing-pump/IMG-20261117-WA0088.jpg',
      '/assets/dosing-pump/IMG-20261117-WA0090.jpg'
    ],
    1: [
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0089.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0092.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0093.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0097.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0108.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0156.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0157.jpg',
      '/assets/electric-motor-stirrer-mixer/IMG-20261117-WA0158.jpg'
    ]
  },
  electrical: {
    6: ['/assets/electrical-components-for-control-system/IMG-20261117-WA0123.jpg'],
    9: ['/assets/electrical-components-for-control-system/IMG-20261117-WA0129.jpg']
  },
  soft: {
    4: ['/assets/soft-starters/IMG-20261117-WA0011.jpg']
  },
  compressors: {
    0: [
      '/assets/industrial-air-compressor/IMG-20261117-WA0134.jpg',
      '/assets/industrial-air-compressor/IMG-20261117-WA0147.jpg',
      '/assets/industrial-air-compressor/IMG-20261117-WA0152.jpg'
    ]
  },
  fob: {
    0: ['/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0094.jpg'],
    1: ['/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0154.jpg'],
    2: ['/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0091.jpg']
  }
};

const productItemDocxImageMap = {
  chemicals: {
    0: ['image1.jpeg'],
    1: ['image3.png','image2.png'],
    2: ['image4.png','image5.png'],
    3: ['image7.png','image6.png'],
    4: ['image2.jpeg','image3.jpeg','image4.jpeg','image5.jpeg','image6.jpeg','image7.jpeg'],
    5: ['image8.png','image8.jpeg'],
    6: ['image9.jpeg'],
    7: ['image9.png'],
    8: ['image10.png','image11.png'],
    9: ['image12.png','image13.png'],
    10: ['image14.png','image15.png']
  },
  equipment: {
    0: ['image1.jpeg'],
    1: ['image2.jpeg','image3.jpeg'],
    2: ['image4.jpeg'],
    3: ['image5.jpeg'],
    4: ['image2.png','image3.png'],
    5: ['image4.png','image5.png'],
    6: ['image6.png','image6.jpeg'],
    7: ['image7.png','image7.jpeg'],
    8: ['image8.jpeg','image8.png'],
    9: ['image9.png'],
    10: ['image10.png'],
    11: ['image11.png','image12.png']
  },
  pumps: {
    0: ['image1.png'],
    1: ['image2.png'],
    2: ['image3.png','image4.png','image5.png'],
    3: ['image6.png','image2.jpeg','image7.png'],
    4: ['image8.png'],
    5: ['image3.jpeg','image4.jpeg','image5.jpeg'],
    6: ['image9.png']
  },
  dosing: {
    0: ['image1.png','image2.png','image3.png','image2.jpeg'],
    1: ['image3.jpeg','image4.jpeg','image5.jpeg','image6.jpeg']
  },
  electrical: {
    0: ['image1.jpeg'],
    1: ['image2.png'],
    2: ['image2.jpeg','image3.jpeg'],
    3: ['image4.jpeg','image5.jpeg','image8.jpeg'],
    4: ['image3.png'],
    5: ['image6.jpeg'],
    6: ['image4.png','image5.png'],
    7: ['image6.png'],
    8: ['image7.jpeg','image9.jpeg'],
    9: ['image10.jpeg','image11.jpeg'],
    10: ['image12.jpeg']
  },
  compressors: {
    0: ['image1.jpeg','image2.jpeg','image3.jpeg','image4.jpeg']
  }
};

function itemPhotos(c,item,index) {
  const extras = (productItemExtraImageMap[c.id] || {})[index] || [];
  const docxImages = window.BUMPADEALS_DOCX_PHOTOS?.[c.id] || [];
  const docxNames = (productItemDocxImageMap[c.id] || {})[index] || [];
  const docxExtras = docxNames.map(name => docxImages.find(photo => photo.name === name)?.src).filter(Boolean);

  // Size / capacity variants of one product stay together in one listing.
  if (singleProductPhotoMap[c.id]) {
    const mapped = productImageMap[c.id] || [];
    const categoryExtras = productCategoryExtraImageMap[c.id] || [];
    return [...mapped, ...singleProductPhotoMap[c.id], ...docxImages.map(photo => photo.src), ...categoryExtras]
      .filter((src,i,arr)=>src && arr.indexOf(src)===i);
  }

  const mappedPrimary = (productImageMap[c.id] || [])[index];
  const primary = item[2] || mappedPrimary || (docxExtras.length ? null : c.image);
  return [...docxExtras, primary, ...extras].filter((src,i,arr)=>src && arr.indexOf(src)===i);
}

function categoryExtraPhotoGallery(c) {
  const assigned = new Set(c.items.flatMap((item,i)=>itemPhotos(c,item,i)));
  const documentPhotos = (window.BUMPADEALS_DOCX_PHOTOS?.[c.id] || []).map(photo=>photo.src);
  const allPhotos = [...(productCategoryExtraImageMap[c.id] || []), ...documentPhotos];
  const remaining = [...new Set(allPhotos.filter(src=>!assigned.has(src)))];
  if (!remaining.length) return '';
  return `<section class="section category-extra-photo-section"><div class="container">
    <div class="section-heading"><div><span class="eyebrow">ALL SUPPLIED CATEGORY PHOTOS</span><h2>More product<br><em>and stock images.</em></h2></div>
      <p>This gallery includes the remaining photographs from the supplied product folders and the original product documents. Where a document does not identify a photograph against one exact product name, the image stays in its correct product category rather than being given an unsupported label.</p></div>
    <div class="category-extra-photo-grid">${remaining.map((src,i)=>`<figure><img src="${optimized(asset(src),800,72)}" alt="${esc(c.title)} — supplied category photograph ${i+1}" loading="lazy" decoding="async"><figcaption>SUPPLIED CATEGORY PHOTO ${String(i+1).padStart(2,'0')}</figcaption></figure>`).join('')}</div>
  </div></section>`;
}
function renderFullProductCopy(copy) {
  if (!copy) return '';
  const headingLabels = new Set([
    'Key Benefits','Available Options','Available Product Range','Applications',
    'Our Services','Why Choose F.O.B Filters'
  ]);
  const lines = String(copy).split(/\r?\n/);
  const out = [];
  let list = [];
  const flushList = () => {
    if (list.length) {
      out.push(`<ul class="product-full-copy-list">${list.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`);
      list = [];
    }
  };
  lines.forEach((raw,index) => {
    const line = raw.trim();
    if (!line) { flushList(); return; }
    if (line.startsWith('- ')) { list.push(line.slice(2)); return; }
    flushList();
    if (headingLabels.has(line)) {
      out.push(`<h4>${esc(line)}</h4>`);
    } else if (/^Available from 0\.75kW - 630kW\.?$/i.test(line)) {
      out.push(`<p class='product-full-copy-capacity'>${esc(line)}</p>`);
    } else if (/^(NEED |WHOLESALE & DISTRIBUTOR OPPORTUNITIES|ORDER F\.O\.B FILTER CARTRIDGES TODAY)/.test(line)) {
      out.push(`<h4 class="product-full-copy-callout">${esc(line)}</h4>`);
    } else if (index === 0) {
      out.push(`<p class="product-full-copy-tagline">${esc(line)}</p>`);
    } else if (/^(Variable Frequency Drives \(VFD\) for Motors & Water Pumps|Variable Frequency Drives \(VFDs\) for Water Pumps & Industrial Motors|Soft Starters for Electric Motors & Water Pumps|FRP Sectional Panel Water Storage Tanks|Industrial Air Compressors for Commercial & Industrial Applications|F\.O\.B String Wound Sediment Filter Cartridges|Proudly Manufactured by Bumpadeals Nigeria Limited\.)$/.test(line)) {
      out.push(`<p class="product-full-copy-subtitle">${esc(line)}</p>`);
    } else {
      out.push(`<p>${esc(line)}</p>`);
    }
  });
  flushList();
  return `<div class="product-full-copy">${out.join('')}</div>`;
}

function catalogueItemCards(c) {
  return `<div class="product-item-list">${c.items.map((item,i)=>`<article class="product-listing-card" data-reveal data-reveal-delay="${(i%2)*55}">
    <div class="product-listing-copy">
      <h3>${esc(item[0])}</h3>
      ${c.fullCopy ? renderFullProductCopy(c.fullCopy) : `<p>${esc(item[1])}</p>`}
      <a class="product-listing-link" href="${waLink(`Hello Bumpadeals, please share availability, packaging and quotation details for: ${item[0]}.`)}" target="_blank" rel="noopener">Enquire about this product <b>↗</b></a>
    </div>
    <div class="product-listing-gallery" aria-label="Product photographs">
      ${itemPhotos(c,item,i).map((src,n)=>`<img src="${optimized(asset(src),800,72)}" alt="${esc(item[0])} — supplied product photograph ${n+1}" loading="lazy" decoding="async">`).join('')}
    </div>
  </article>`).join('')}</div>`;
}

function productsPage() {
  return `${header('products')}<main class="inner-page"><div class="inner-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'Products & Solutions'}])}<span class="eyebrow">OUR PRODUCT RANGE</span><h1>Everything your<br><em>system depends on.</em></h1><p>Explore equipment, components and treatment products for water systems, pumping applications and industrial operations.</p><div class="inner-hero-meta"><span>10 product groups</span><span>Residential · Commercial · Industrial</span></div></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0023.jpg" alt="Water treatment plant installation" loading="lazy"></div></div>
  <section class="section products-overview"><div class="container"><div class="section-heading"><div><span class="eyebrow">BROWSE BY REQUIREMENT</span><h2>Find the right<br><em>product category.</em></h2></div><p>Product specifications, model availability and technical suitability should be confirmed for each application. Send an enquiry to discuss your requirements.</p></div><div class="products-grid">${categories.map(productCard).join('')}</div></div></section>${ctaBand()}</main>${footer()}`;
}

const singleProductWriteupPageIds = new Set(['vfds','soft','frp','compressors','fob']);

const singleProductGalleryDetails = {
  "vfds": {
    "IMG-20261117-WA0073.jpg": {
      "title": "M-Driver Variable Frequency Drive — Digital Control Unit",
      "description": "A variable frequency drive with a digital display and keypad for adjusting motor speed and monitoring operating settings. The VFD changes the frequency and voltage supplied to an electric motor so the equipment can run in line with demand."
    },
    "IMG-20261117-WA0074.jpg": {
      "title": "VFD Control Panel Assembly",
      "description": "An installed control-panel arrangement showing M-Driver drives alongside switching and electrical protection components. It illustrates how a VFD can be incorporated into a motor-control installation."
    },
    "IMG-20261117-WA0075.jpg": {
      "title": "VFD-Controlled Motor Starting — Illustration",
      "description": "This illustration compares across-the-line starting with VFD-controlled starting and highlights reduced mechanical shock on the motor and connected equipment."
    },
    "IMG-20261117-WA0076.jpg": {
      "title": "M-Driver VFD — 220V Connection Diagram",
      "description": "The supplier diagram shows a single-phase 220V input connected to an M-Driver VFD and a three-phase 220V AC motor. An output reactor is also shown as an optional component."
    },
    "IMG-20261117-WA0077.jpg": {
      "title": "Motor Control Panel Enclosure",
      "description": "A control enclosure with start and stop push buttons, indicator lights and a selector control. The photograph shows the operator-facing controls used in a motor-control installation."
    },
    "IMG-20261117-WA0078.jpg": {
      "title": "M-Driver Frequency Inverter for Constant-Pressure Water Supply",
      "description": "A group of M-Driver inverter units shown in a constant-pressure water supply setting. The supplier image identifies an available range from 0.75kW to 630kW."
    }
  },
  "soft": {
    "IMG-20261117-WA0005.jpg": {
      "title": "Three-Phase Solid-State Relay Module",
      "description": "A solid-state switching module with separate input and output terminals. This is one of the electrical modules shown in the supplied soft-starter product photographs."
    },
    "IMG-20261117-WA0006.jpg": {
      "title": "SSR-20WA-R1 — 1kW Single-Phase Soft Starter",
      "description": "The supplier label identifies this module as a 1kW single-phase soft starter, with 220–380VAC input and adjustment connections for start time and starting voltage."
    },
    "IMG-20261117-WA0007.jpg": {
      "title": "Soft Starter Heat-Sink and Cooling Fan Options",
      "description": "The diagram presents S1, DS1 and S2-120 radiator-and-fan configurations, with their illustrated dimensions. Heat sink and cooling fan options are included in the supplied product range."
    },
    "IMG-20261117-WA0008.jpg": {
      "title": "SSR-20WA-R1 Soft Starter — Terminal View",
      "description": "An angled product view of the soft-starter module, showing the input and output power terminals together with its small control connectors."
    },
    "IMG-20261117-WA0009.jpg": {
      "title": "Single-Phase Soft Starter — Adjustable Start Controls",
      "description": "The labelled diagram identifies the input and output connections, soft-start/stop switch, adjustable start time from 0–30 seconds and adjustable start voltage from 0–50% Ue."
    },
    "IMG-20261117-WA0010.jpg": {
      "title": "Single-Phase Motor Soft Starter — Wiring Diagram",
      "description": "The supplier diagram shows a single-phase 220–380V AC input passing through a breaker to the motor soft starter and then to a single-phase electric motor."
    },
    "IMG-20261117-WA0011.jpg": {
      "title": "Soft Starter Cooling Assembly with Fan and Temperature Sensor",
      "description": "This diagram identifies the fan power supply and temperature-sensor connections. It notes fan supply arrangements for single-phase AC220V and three-phase AC380V soft-starter applications."
    }
  },
  "frp": {
    "IMG-20261117-WA0098.jpg": {
      "title": "Elevated FRP Sectional Tank Installation",
      "description": "A modular FRP tank positioned above an elevated steel support structure, with a platform and ladder visible around the installation."
    },
    "IMG-20261117-WA0099.jpg": {
      "title": "Rectangular FRP Sectional Panel Water Tank",
      "description": "A large rectangular storage tank assembled from bolted sectional panels and shown on a prepared ground-level base."
    },
    "IMG-20261117-WA0101.jpg": {
      "title": "FRP Tank Panel Sections",
      "description": "A close view of the modular tank panels, showing the repeated fixing points used when the sections are joined to form the storage tank."
    },
    "IMG-20261117-WA0103.jpg": {
      "title": "FRP Tank Top Panel and Access Opening",
      "description": "This photograph focuses on the upper tank panel and its raised circular opening, a visible access feature on the sectional tank."
    },
    "IMG-20261117-WA0105.jpg": {
      "title": "Elevated FRP Water Tank with Access Structure",
      "description": "A sectional water tank installed high above ground on a steel tower, with access ladders and working platforms around the tank."
    },
    "IMG-20261117-WA0106.jpg": {
      "title": "FRP Tank Panels with Pipe Connection Points",
      "description": "A side view of the sectional tank showing flanged connection points fitted through the tank panels for connection to site pipework."
    },
    "IMG-20261117-WA0109.jpg": {
      "title": "Tall Rectangular FRP Sectional Tank",
      "description": "A tall modular tank assembled from multiple bolted panels and photographed during an installation in a confined site area."
    },
    "IMG-20261117-WA0111.jpg": {
      "title": "FRP Sectional Panel Tank Assembly",
      "description": "A completed rectangular tank showing the joined panel sections and its supporting base arrangement."
    },
    "IMG-20261117-WA0114.jpg": {
      "title": "FRP Water Tank with External Access Ladder",
      "description": "A full-height view of a sectional water tank with a fixed external ladder positioned against the tank for access."
    },
    "IMG-20261117-WA0115.jpg": {
      "title": "FRP Sectional Tank Panels Ready for Assembly",
      "description": "Individual tank panels are arranged in stacks before assembly, illustrating the modular construction used for sectional water storage."
    },
    "IMG-20261117-WA0116.jpg": {
      "title": "Large Indoor FRP Sectional Water Tank",
      "description": "A large modular tank installed inside a building, with multiple panel sections joined to form one storage unit."
    },
    "IMG-20261117-WA0120.jpg": {
      "title": "Indoor FRP Water Storage Tank Installation",
      "description": "A large indoor sectional tank shown in its installation space, with site pipework and connection points visible alongside the tank."
    },
    "IMG-20261117-WA0121.jpg": {
      "title": "FRP Sectional Tank with External Pipework",
      "description": "The photograph shows a panel tank connected to visible red-painted site pipework, valves and fittings around the storage installation."
    }
  },
  "compressors": {
    "IMG-20261117-WA0134.jpg": {
      "title": "Air Compressor Pump Head Assembly",
      "description": "A close-up of the finned compression head, cylinder assembly and mounting base used in an air-compressor setup."
    },
    "IMG-20261117-WA0147.jpg": {
      "title": "ABAC Formula Enclosed Air Compressor",
      "description": "An enclosed ABAC Formula compressor unit with its front operating display, emergency stop control and ventilation openings visible."
    },
    "IMG-20261117-WA0152.jpg": {
      "title": "Air Compressor with Horizontal Receiver Tank",
      "description": "This assembly shows an air receiver tank with the compressor motor, pump head, pressure gauge and related controls mounted above it. The supplied product document lists other compressor capacities and tank options separately."
    }
  },
  "fob": {
    "IMG-20261117-WA0091.jpg": {
      "title": "F.O.B SedimentPro — 1-Micron, 20-Inch Cartridge",
      "description": "The product packaging identifies this as a 1-micron, 20-inch polypropylene string-wound sediment filter cartridge."
    },
    "IMG-20261117-WA0094.jpg": {
      "title": "Packaged Polypropylene String-Wound Filter Cartridges",
      "description": "A supply photograph showing multiple individually wrapped string-wound cartridges packed together for handling and distribution."
    },
    "IMG-20261117-WA0096.jpg": {
      "title": "Polypropylene String-Wound Cartridge Size Options",
      "description": "A side-by-side view of different cartridge lengths. The F.O.B product range includes standard 10-inch and 20-inch cartridges as well as Jumbo options."
    },
    "IMG-20261117-WA0112.jpg": {
      "title": "F.O.B Filter Cartridge Bulk Cartons",
      "description": "Stacked cartons marked F.O.B Filter Cartridge, showing the company's cartridge packaging for stockholding and bulk supply."
    },
    "IMG-20261117-WA0153.jpg": {
      "title": "F.O.B FILTERS — Standard and Jumbo Product Range",
      "description": "The product-range graphic shows standard 10-inch and 20-inch cartridges in 0.5, 1 and 5 micron ratings, alongside 10-inch Jumbo and 20-inch Jumbo cartridges."
    },
    "IMG-20261117-WA0154.jpg": {
      "title": "F.O.B Polypropylene String-Wound Cartridges — 0.5 Micron Label",
      "description": "A group of packaged polypropylene yarn cartridges. A visible label identifies a 0.5-micron rating; the cartridge length is not legible in this particular photograph."
    },
    "IMG-20261117-WA0155.jpg": {
      "title": "F.O.B SedimentPro — 0.5-Micron, 10-Inch Cartridge",
      "description": "The product packaging identifies this string-wound sediment filter cartridge as 0.5 micron and 10 inches long."
    }
  }
};


function singleProductGalleryPhotos(c) {
  const assigned = c.items.flatMap((item,i)=>itemPhotos(c,item,i));
  const documentPhotos = (window.BUMPADEALS_DOCX_PHOTOS?.[c.id] || []).map(photo=>photo.src);
  const categoryPhotos = productCategoryExtraImageMap[c.id] || [];
  return [...assigned, ...documentPhotos, ...categoryPhotos]
    .filter((src,i,all)=>src && src !== categoryMainImage(c) && all.indexOf(src)===i);
}

function singleProductWriteup(c) {
  const whatsappMessage = c.id === 'vfds'
    ? 'Hello Bumpadeals, I need a VFD for my motor or pump. Please help me select a suitable VFD for my application.'
    : `Hello Bumpadeals, I would like to enquire about ${c.title}. Please share the available options and quotation details.`;
  return `<section class='section single-product-writeup-section'><div class='container'>
    <article class='single-product-writeup'>
      ${renderFullProductCopy(c.fullCopy)}
      <div class='single-product-contact-actions'>
        <a class='button button-primary' href='quote.html?product=${encodeURIComponent(c.title)}'>REQUEST A QUOTE ${arrow}</a>
        <a class='button single-product-whatsapp-button' href='${waLink(whatsappMessage)}' target='_blank' rel='noopener'>CHAT ON WHATSAPP ${arrow}</a>
      </div>
      ${c.closingLine ? `<p class='single-product-closing-line'>${esc(c.closingLine)}</p>` : ''}
    </article>
  </div></section>`;
}

function singleProductImageGallery(c) {
  const images = singleProductGalleryPhotos(c);
  if (!images.length) return '';
  const descriptions = singleProductGalleryDetails[c.id] || {};
  const cards = images.map(src => {
    const imageName = src.split('/').pop();
    const detail = descriptions[imageName] || { title: c.title, description: c.intro };
    return `<article class='single-product-gallery-card'>
      <div class='single-product-gallery-copy'>
        <span class='eyebrow'>${esc(c.short)}</span>
        <h3>${esc(detail.title)}</h3>
        <p>${esc(detail.description)}</p>
        <a class='single-product-gallery-link' href='${waLink(`Hello Bumpadeals, please share availability and quotation details for: ${detail.title}.`)}' target='_blank' rel='noopener'>Enquire about this product <b>↗</b></a>
      </div>
      <figure class='single-product-gallery-photo'><img src='${optimized(asset(src),900,74)}' alt='${esc(detail.title)}' loading='lazy' decoding='async'></figure>
    </article>`;
  }).join('');
  return `<section class='section single-product-gallery-section' aria-label='Product details and photographs'>
    <div class='container'>
      <div class='section-heading'>
        <div><span class='eyebrow'>PRODUCT PHOTOGRAPHS</span><h2>Product image<br><em>gallery.</em></h2></div>
        <p>Each photograph below is identified with its product name and a description of the item, configuration or installation shown.</p>
      </div>
      <div class='single-product-gallery-grid'>${cards}</div>
    </div>
  </section>`;
}

function productPage(c) {
  const isSingleProductWriteupPage = singleProductWriteupPageIds.has(c.id);
  const cards = isSingleProductWriteupPage ? '' : catalogueItemCards(c);
  const chips = c.benefits.map(x=>`<li>${esc(x)}</li>`).join('');
  const heroActions = isSingleProductWriteupPage ? '' : `<div class='hero-actions'><a class='button button-primary' href='quote.html?product=${encodeURIComponent(c.title)}'>Request product quote ${arrow}</a><a class='text-link' href='${waLink(`Hello Bumpadeals, I would like to enquire about ${c.title}.`)}' target='_blank' rel='noopener'>WhatsApp enquiry ${arrow}</a></div>`;
  const pageContent = isSingleProductWriteupPage
    ? `${singleProductWriteup(c)}${singleProductImageGallery(c)}`
    : `<section class='section product-catalogue-section'><div class='container'><div class='product-item-list-wrap'>${cards}</div></div></section>
      ${categoryExtraPhotoGallery(c)}
      <section class='section product-details-section'><div class='container'><div class='detail-layout detail-layout-visual'><aside class='detail-aside'><span class='eyebrow'>APPLICATIONS & BENEFITS</span><h3>Designed around<br>the requirement.</h3><ul class='check-list'>${chips}</ul>${c.note?`<div class='technical-note'><b>Selection note</b><p>${esc(c.note)}</p></div>`:''}<a class='button button-primary button-full' href='quote.html?product=${encodeURIComponent(c.title)}'>Ask about this range ${arrow}</a><p class='aside-small'>Need a model, size or technical detail confirmed? Send the specification you have and our team can review the enquiry.</p></aside></div></div></section>
      <section class='related-section section'><div class='container'><div class='section-heading compact-heading'><div><span class='eyebrow'>KEEP EXPLORING</span><h2>Related product<br><em>categories.</em></h2></div><a href='products.html' class='text-link'>All products ${arrow}</a></div><div class='related-grid'>${categories.filter(x=>x.id!==c.id).slice(0,3).map(productCard).join('')}</div></div></section>
      ${ctaBand('Need help specifying this equipment?','Share your application, quantities and any available model information.','Request a quotation')}`;
  return `${header('products')}<main class='inner-page product-detail'><div class='product-hero'><div class='container product-hero-grid'>${breadcrumbs([{label:'Products',href:'products.html'},{label:c.short}])}<div class='product-hero-copy'><span class='eyebrow'>${esc(c.eyebrow)}</span><h1>${esc(c.title).replace(' & ', ' &<br>')}</h1><p>${esc(c.intro)}</p>${heroActions}</div><div class='product-hero-image'><img src='${optimized(asset(categoryMainImage(c)),640,74)}' alt='${esc(c.title)} — product range at Bumpadeals Nigeria Limited' fetchpriority='high'><div class='product-image-index'><span>PRODUCT CATEGORY</span><b>${String(categories.indexOf(c)+1).padStart(2,'0')} / 10</b></div></div></div></div>
  ${pageContent}</main>${footer()}`;
}
function aboutPage() {
  return `${header('about')}<main class="inner-page"><div class="inner-hero about-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'About Us'}])}<span class="eyebrow">ABOUT BUMPADEALS NIGERIA LIMITED</span><h1>Practical supply for<br><em>essential systems.</em></h1><p>Bumpadeals Nigeria Limited is a forward-thinking company dedicated to providing reliable and innovative solutions to supply, installation, and maintenance of advanced water treatment systems, pumping technologies, and industrial equipment around Nigeria.</p></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0040.jpg" alt="Water treatment plant equipment" loading="lazy"></div></div>
  <section class="section about-story"><div class="container about-story-grid"><div class="about-lead" data-reveal><span class="eyebrow">WHAT WE DO</span><h2>Connecting equipment<br>to the work it needs<br><em>to perform.</em></h2></div><div class="about-body" data-reveal><p class="large-copy">Water and industrial systems depend on the right equipment working together. Our product range brings together filtration, treatment, pumping, storage and electrical control components.</p><p><strong>Registered with the Corporate Affairs Commission (CAC), RC ${esc(CONTACT.cacNumber)}.</strong></p><p>From replacement parts and treatment media to plant equipment and FRP sectional panel tanks, Bumpadeals supports product enquiries and quotations for residential, commercial and industrial requirements.</p><p>Our supplied product information also identifies F.O.B FILTERS as a Bumpadeals-manufactured range of polypropylene string-wound sediment filter cartridges.</p><a class="text-link" href="products.html">Explore our product range ${arrow}</a></div></div></section>
  <section class="about-values"><div class="container"><div class="section-heading"><div><span class="eyebrow">HOW WE APPROACH EACH ENQUIRY</span><h2>Clear requirements.<br><em>Better decisions.</em></h2></div><p>Equipment selection depends on the application, technical conditions and available product specifications. We keep the enquiry focused on those details.</p></div><div class="values-grid"><article><span>01</span><h3>Understand the system</h3><p>We start with the application, water source, equipment duty and the reason for the enquiry.</p></article><article><span>02</span><h3>Match the product</h3><p>We discuss available product types and identify specifications that need confirmation before selection.</p></article><article><span>03</span><h3>Move the project forward</h3><p>We use the enquiry details to prepare a product or project quotation for review.</p></article></div></div></section>
  ${fullReviewsSection()}
  <section class="about-range"><div class="container about-range-inner"><div><span class="eyebrow light-eyebrow">OUR RANGE AT A GLANCE</span><h2>Water, process<br><em>and control.</em></h2></div><div class="range-pills">${['Treatment equipment','Chemicals & media','Pumps & pressure control','Dosing & mixing','Electrical components','VFDs & soft starters','FRP storage tanks','Air compressors','F.O.B Filters'].map(x=>`<span>${x}</span>`).join('')}</div></div></section>
  <section class="about-location"><div class="container about-location-grid"><div class="about-location-copy" data-reveal><span class="eyebrow light-eyebrow">BASED IN LAGOS · SERVING NIGERIA</span><h2>Find the<br><em>Bumpadeals team.</em></h2><p>Our office address is in Coker, Lagos. Use the interactive map to explore the surrounding area or open directions in Google Maps before visiting.</p><div class="about-location-address"><span>OFFICE ADDRESS</span><b>${CONTACT.address}</b></div><a class="button button-lime" href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">Get directions ${arrow}</a></div><div class="about-location-map" data-reveal data-reveal-delay="120"><iframe title="Interactive map to Bumpadeals Nigeria Limited, Coker Lagos" src="https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><span class="map-live-label"><i></i> INTERACTIVE LOCATION MAP</span><a class="map-pin-link" href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">Open exact location pin ↗</a></div></div></section>
  ${ctaBand('Let’s discuss what your system needs.','Get in touch with Bumpadeals about product supply, technical information or an installation enquiry.')}</main>${footer()}`;
}

function servicesPage() {
  const serviceCards = [
    ['01','Water treatment system supply','Product enquiries for filtration, treatment equipment and the components used in water-treatment systems.','Products commonly discussed include filtration vessels, filter housings, membranes, treatment media and disinfection equipment.'],
    ['02','Installation of water treatment systems','Enquiries for the installation of advanced water-treatment systems for residential, commercial and industrial requirements.','Share the water source, intended use, location and any available system design so the team can review the request.'],
    ['03','Maintenance and service enquiries','Maintenance requests for water-treatment systems, pumping technologies and related industrial equipment.','Describe the equipment, issue, site location and any service history that may help the team understand the request.'],
    ['04','Pumping technologies and industrial equipment','Supply and project enquiries for pumping technologies and industrial equipment.','Include the equipment type, operating requirements, quantities and any model details already available.']
  ];
  return `${header('services')}<main class="inner-page"><div class="inner-hero services-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'Services'}])}<span class="eyebrow">WHAT WE DO</span><h1>Support for the<br><em>systems you rely on.</em></h1><p>Bumpadeals Nigeria Limited provides supply, installation and maintenance solutions for water treatment systems, pumping technologies and industrial equipment around Nigeria.</p></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg" alt="Water treatment plant equipment supplied for a Bumpadeals project" loading="lazy"></div></div>
  <section class="section services-overview"><div class="container"><div class="section-heading"><div><span class="eyebrow">SERVICE AREAS</span><h2>Start with the<br><em>work you need done.</em></h2></div><p>Each request is reviewed according to the equipment, application, location and information available. Final scope and availability are confirmed directly with the Bumpadeals team.</p></div><div class="service-landing-grid">${serviceCards.map(item=>`<article class="service-landing-card" data-reveal><span class="service-landing-number">${item[0]}</span><h3>${item[1]}</h3><p>${item[2]}</p><div class="service-landing-note">${item[3]}</div><a class="text-link" href="quote.html">Discuss this service ${arrow}</a></article>`).join('')}</div></div></section>
  <section class="service-process"><div class="container service-process-inner"><div><span class="eyebrow light-eyebrow">HOW TO GET STARTED</span><h2>Tell us about<br><em>your requirement.</em></h2></div><div class="service-process-steps"><article><b>01</b><div><h3>Describe the need</h3><p>Tell us the type of equipment or service, application and project location.</p></div></article><article><b>02</b><div><h3>Share available details</h3><p>Include quantities, model information, water source or site details where relevant.</p></div></article><article><b>03</b><div><h3>Choose how we respond</h3><p>Use the enquiry form to open a prepared WhatsApp message, email draft, or both.</p></div></article></div></div></section>
  ${ctaBand('Ready to discuss a project?','Send your requirements to Bumpadeals and choose whether to continue by WhatsApp, email or both.','Request a quote')}</main>${footer()}`;
}

function faqsPage() {
  const questions = [
    ['What products does Bumpadeals supply?','The range includes water-treatment equipment and components, treatment chemicals and filtration media, pumps and pressure-control items, dosing and mixing equipment, electrical components, VFDs and soft starters, FRP sectional panel tanks, industrial air compressors and F.O.B filter cartridges. Use the Products page to explore the categories.'],
    ['Does Bumpadeals provide installation and maintenance?','The company describes its work as including the supply, installation and maintenance of advanced water-treatment systems, pumping technologies and industrial equipment. Send the project details so the team can confirm the service scope for your location.'],
    ['How do I request a quotation?','Open Request a Quote, select Product quotation, complete the contact and project fields, and choose WhatsApp, email or both. The website records the form submission and prepares the selected app with your enquiry. You must tap Send in that app to deliver the message.'],
    ['Can I request a consultation or site visit?','Yes. Use the Book a Visit page to request a consultation, site inspection, installation or maintenance visit. Add your preferred date and time, site location, equipment and supplies needed. The team will contact you to confirm availability.'],
    ['What information should I include in an enquiry?','Where possible, include the product or equipment name, application, quantity, required size or capacity, project location, water source and any model or technical information you already have.'],
    ['Are the product details on the website final technical specifications?','The product pages provide an overview of the listed range and typical uses. Exact models, technical ratings, dimensions, compatibility and current availability should be confirmed with Bumpadeals before purchase.'],
    ['Does Bumpadeals serve customers outside Lagos?','The company describes its solutions as serving customers around Nigeria. Contact the team with your project location so they can confirm availability and the service scope for that area.'],
    ['What are the business hours?','Monday to Saturday, 8:30am to 6:00pm. The business is closed on Sundays. Site visits and consultations should be requested in advance and are subject to confirmation.'],
    ['Where is Bumpadeals located?','The address provided on the company Facebook page is No. 3, Alhaja Owoniran Street, Coker, Coker Bus-Stop, Lagos, Nigeria. Use the Contact page to open directions in Google Maps.'],
    ['Can I contact Bumpadeals on WhatsApp, by phone or by email?','Yes. Call 0803 060 3986, WhatsApp 0817 132 8121, or email bumpadeals@gmail.com. The Contact page also links to the official Facebook page.']
  ];
  return `${header('faqs')}<main class="inner-page"><div class="inner-hero faq-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'FAQs'}])}<span class="eyebrow">HELP & INFORMATION</span><h1>Questions, answered<br><em>before you enquire.</em></h1><p>Useful information about product enquiries, service requests, quotations, bookings and contacting Bumpadeals Nigeria Limited.</p></div></div>
  <section class="section faq-section"><div class="container faq-layout"><div class="faq-intro"><span class="eyebrow">FREQUENTLY ASKED QUESTIONS</span><h2>Need something<br><em>more specific?</em></h2><p>Send the equipment details or project context to the team. Technical suitability, current availability and final service arrangements are confirmed directly.</p><a class="button button-orange" href="quote.html">Send an enquiry ${arrow}</a></div><div class="faq-list">${questions.map((q,i)=>`<details class="faq-item" ${i===0?'open':''}><summary><span>${String(i+1).padStart(2,'0')}</span>${q[0]}<b aria-hidden="true">+</b></summary><div class="faq-answer"><p>${q[1]}</p></div></details>`).join('')}</div></div></section>
  ${ctaBand('Still have a question?','Contact the team by phone, WhatsApp, email or the website enquiry form.','Contact Bumpadeals')}</main>${footer()}`;
}

function installationsPage() {
  return `${header('installations')}<main class="inner-page"><div class="inner-hero gallery-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'Installations'}])}<span class="eyebrow">PROJECT & EQUIPMENT PHOTOGRAPHY</span><h1>Project image<br><em>gallery.</em></h1><p>A gallery of supplied photographs showing water treatment equipment, filtration assemblies, plant components and installation scenes.</p><div class="inner-hero-meta"><span>Original supplied photographs</span><span>Equipment & system views</span></div></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg" alt="Water treatment installation" loading="lazy"></div></div><section class="section gallery-section"><div class="container"><div class="gallery-heading"><div><span class="eyebrow">INSTALLATION GALLERY</span><h2>Equipment and<br><em>site views.</em></h2></div><p>Photographs are displayed as supplied. Specific project locations, client identities and technical performance details are not stated where they were not provided.</p></div><div class="gallery-grid" id="installation-gallery"><div class="gallery-loading">Loading installation photographs…</div></div></div></section>${ctaBand('Planning a water treatment installation?','Share the project location, water source, intended capacity and any available design information.')}</main>${footer()}`;
}

function quotePage() {
  const params = new URLSearchParams(window.location.search);
  const product = params.get('product') || '';
  const categoryOptions = categories.map(c=>`<option value="${esc(c.title)}" ${product===c.title?'selected':''}>${esc(c.title)}</option>`).join('');
  return `${header('')}<main class="inner-page"><div class="inner-hero quote-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'Request a Quote'}])}<span class="eyebrow">QUOTES · BOOKINGS · PROJECT ENQUIRIES</span><h1>Tell us what<br><em>you need.</em></h1><p>Use one simple form for product quotations, consultation bookings, installations and maintenance enquiries.</p></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0038.jpg" alt="Water treatment plant control and filtration equipment" loading="lazy"></div></div>
  <section class="section quote-section"><div class="container quote-layout"><div class="quote-intro"><span class="eyebrow">SEND AN ENQUIRY</span><h2>Choose how<br><em>we respond.</em></h2><p>Tell us about the product or work you need. Choose WhatsApp, email or both. Your device will open the selected app with your enquiry already written for you; you will review it and tap Send.</p><div class="quote-contact-card"><span class="eyebrow">PREFER TO CONTACT US DIRECTLY?</span><a href="tel:${CONTACT.phoneHref}">Call ${CONTACT.phone}</a><a href="https://wa.me/${CONTACT.whatsappHref}" target="_blank" rel="noopener">WhatsApp ${CONTACT.whatsapp} ${arrow}</a><a href="mailto:${CONTACT.email}">${CONTACT.email}</a><a href="${CONTACT.facebook}" target="_blank" rel="noopener">Facebook · Bumpadeals Nig</a><span class="hours-small">${CONTACT.hours}</span></div></div>
    <form class="quote-form" name="bumpadeals-quote" method="POST" action="thank-you.html" data-netlify="true" netlify-honeypot="bot-field"><input type="hidden" name="form-name" value="bumpadeals-quote"><p class="hidden-field"><label>Do not fill this out: <input name="bot-field"></label></p><div class="form-head"><span class="eyebrow">ENQUIRY DETAILS</span><span class="form-required">* Required fields</span></div>
    <div class="form-grid">
      <label class="form-field"><span>What do you need? *</span><select name="enquiry_type" required><option value="">Choose an enquiry type</option><option>Product quotation</option><option>Consultation / site visit booking</option><option>Installation request</option><option>Maintenance / repair request</option><option>Product information</option></select></label>
      <label class="form-field"><span>Your name *</span><input name="name" type="text" autocomplete="name" required placeholder="Full name"></label>
      <label class="form-field"><span>Company / organisation</span><input name="company" type="text" autocomplete="organization" placeholder="Company name"></label>
      <label class="form-field"><span>Phone / WhatsApp number *</span><input name="phone" type="tel" autocomplete="tel" required placeholder="e.g. 080…"></label>
      <label class="form-field"><span>Email address *</span><input name="email" type="email" autocomplete="email" required placeholder="name@company.com"></label>
      <label class="form-field"><span>Product or category *</span><select name="product_category" required><option value="">Select a category</option>${categoryOptions}<option value="Other / Not sure">Other / not sure</option></select></label>
      <label class="form-field"><span>Quantity / size / capacity</span><input name="quantity" type="text" placeholder="Quantity, size or capacity"></label>
      <label class="form-field"><span>Site address / nearest landmark</span><input name="site_address" type="text" autocomplete="street-address" placeholder="Street, area or nearest landmark"></label>
      <label class="form-field"><span>City / town</span><input name="location" type="text" placeholder="City or town"></label>
      <label class="form-field"><span>State</span><select name="state"><option value="">Select a state</option><option>Abia</option><option>Adamawa</option><option>Akwa Ibom</option><option>Anambra</option><option>Bauchi</option><option>Bayelsa</option><option>Benue</option><option>Borno</option><option>Cross River</option><option>Delta</option><option>Ebonyi</option><option>Edo</option><option>Ekiti</option><option>Enugu</option><option>Federal Capital Territory</option><option>Gombe</option><option>Imo</option><option>Jigawa</option><option>Kaduna</option><option>Kano</option><option>Katsina</option><option>Kebbi</option><option>Kogi</option><option>Kwara</option><option>Lagos</option><option>Nasarawa</option><option>Niger</option><option>Ogun</option><option>Ondo</option><option>Osun</option><option>Oyo</option><option>Plateau</option><option>Rivers</option><option>Sokoto</option><option>Taraba</option><option>Yobe</option><option>Zamfara</option></select></label>
      <label class="form-field"><span>Preferred date (for booking requests)</span><input name="preferred_date" type="date"></label>
      <label class="form-field"><span>Preferred time</span><select name="preferred_time"><option value="">No preference</option><option>Morning (8:30am–12pm)</option><option>Afternoon (12pm–3pm)</option><option>Late afternoon (3pm–6pm)</option></select></label>
      <div class="booking-location-panel form-span"><div class="booking-location-copy"><span class="eyebrow">BUMPADEALS OFFICE</span><h4>Our office location</h4><p>${CONTACT.address}</p><a class="text-link" href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">Open directions in Google Maps ${arrow}</a></div><div class="booking-location-map"><iframe title="Bumpadeals office location in Coker, Lagos" src="https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div></div>
      <label class="form-field"><span>How should we contact you? *</span><select name="contact_preference" required><option value="both">WhatsApp and email</option><option value="whatsapp">WhatsApp</option><option value="email">Email</option></select></label>
      <label class="form-field form-span"><span>Tell us about your requirement *</span><textarea name="details" required rows="5" placeholder="Include the application, water source, equipment details, project scope or maintenance issue…"></textarea></label>
      <label class="form-field form-span"><span>Additional message</span><textarea name="message" rows="3" placeholder="Any other information we should know?"></textarea></label>
    </div>
    <label class="consent-check"><input type="checkbox" name="consent" value="I agree to be contacted about this enquiry" required><span>I agree that Bumpadeals Nigeria Limited may contact me about this enquiry.</span></label>
    <button class="button button-primary submit-button" type="submit">Prepare my enquiry ${arrow}</button>
    <p class="form-note">Submitting records your enquiry through the website form. WhatsApp and email drafts open separately; you must tap Send in the app you choose. A booking request is not a confirmed appointment until Bumpadeals contacts you to confirm.</p>
    <p class="form-status" data-form-status role="status" aria-live="polite"></p><div class="form-next-actions" data-form-next-actions hidden></div>
    </form>
  </div></section></main>${footer()}`;
}

function bookingPage() {
  const states = ['Abia','Adamawa','Akwa Ibom','Anambra','Bauchi','Bayelsa','Benue','Borno','Cross River','Delta','Ebonyi','Edo','Ekiti','Enugu','Federal Capital Territory','Gombe','Imo','Jigawa','Kaduna','Kano','Katsina','Kebbi','Kogi','Kwara','Lagos','Nasarawa','Niger','Ogun','Ondo','Osun','Oyo','Plateau','Rivers','Sokoto','Taraba','Yobe','Zamfara'];
  const stateOptions = states.map(state => `<option value='${esc(state)}'>${esc(state)}</option>`).join('');
  const categoryOptions = categories.map(category => `<option value='${esc(category.title)}'>${esc(category.title)}</option>`).join('');
  return `${header('booking')}<main class='inner-page booking-page'><div class='inner-hero booking-hero'><div class='container inner-hero-content'>${breadcrumbs([{label:'Book a Visit'}])}<span class='eyebrow'>SITE VISITS · INSTALLATION · MAINTENANCE</span><h1>Arrange the<br><em>right support.</em></h1><p>Request a consultation, site visit, installation or maintenance appointment. Share your preferred date, time, location and the equipment or supplies involved.</p><div class='hero-actions'><a class='button button-orange' href='#booking-form'>Start a booking request ${arrow}</a><a class='button button-outline-light' href='contact.html'>Contact the team</a></div></div><div class='inner-hero-art'><img src='/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg' alt='Water treatment installation supplied by Bumpadeals' loading='lazy'></div></div>
  <section class='section booking-section' id='booking-request'><div class='container booking-layout'><aside class='booking-intro'><span class='eyebrow'>BOOKING REQUEST</span><h2>Tell us what<br><em>needs attention.</em></h2><p>Use this form to request a suitable visit or service appointment. Include the products, equipment, materials or spare parts you may need so the team can prepare before contacting you.</p><div class='booking-steps'><article><b>01</b><div><strong>Choose the work</strong><span>Tell us whether this is a consultation, installation, maintenance or supply visit.</span></div></article><article><b>02</b><div><strong>Share site details</strong><span>Give the project location, water source, equipment details and supplies required.</span></div></article><article><b>03</b><div><strong>Request a date and time</strong><span>Choose your preferred slot. The Bumpadeals team will contact you to confirm availability.</span></div></article></div><div class='booking-help-card'><span class='eyebrow'>NEED HELP NOW?</span><a href='tel:${CONTACT.phoneHref}'>Call ${CONTACT.phone}</a><a href='https://wa.me/${CONTACT.whatsappHref}' target='_blank' rel='noopener'>WhatsApp ${CONTACT.whatsapp}</a><span>${CONTACT.hours}</span></div></aside>
  <form class='quote-form booking-form' name='bumpadeals-booking' method='POST' action='thank-you.html' data-netlify='true' netlify-honeypot='bot-field'><input type='hidden' name='form-name' value='bumpadeals-booking'><p class='hidden-field'><label>Do not fill this out: <input name='bot-field'></label></p><div class='form-head'><span class='eyebrow'>YOUR BOOKING DETAILS</span><span class='form-required'>* Required fields</span></div>
  <div class='form-section-heading'><span>01</span><div><strong>What should we arrange?</strong><small>Select the type of visit or work you need.</small></div></div><div class='form-grid'>
    <label class='form-field'><span>Booking / service type *</span><select name='booking_type' required><option value=''>Choose a booking type</option><option>Consultation / site inspection</option><option>Water treatment system installation</option><option>Maintenance / repair visit</option><option>Equipment supply / delivery coordination</option><option>Technical discussion</option><option>Other service request</option></select></label>
    <label class='form-field'><span>Project / site type *</span><select name='project_type' required><option value=''>Select site type</option><option>Residential home</option><option>Apartment / estate</option><option>Commercial building</option><option>Hotel / hospitality</option><option>Hospital / healthcare</option><option>School / institution</option><option>Factory / industrial facility</option><option>Other</option></select></label>
    <label class='form-field'><span>Your full name *</span><input name='customer_name' type='text' autocomplete='name' required placeholder='Full name'></label>
    <label class='form-field'><span>Company / organisation</span><input name='company' type='text' autocomplete='organization' placeholder='Company or organisation'></label>
    <label class='form-field'><span>Phone / WhatsApp number *</span><input name='phone' type='tel' autocomplete='tel' required placeholder='e.g. 080…'></label>
    <label class='form-field'><span>Email address *</span><input name='email' type='email' autocomplete='email' required placeholder='name@company.com'></label>
    <label class='form-field'><span>Product / equipment category</span><select name='category_interest'><option value=''>Choose a category (optional)</option>${categoryOptions}<option>Other / not sure</option></select></label>
    <label class='form-field'><span>Quantity, size or capacity</span><input name='quantity_capacity' type='text' placeholder='e.g. 2 units, 10,000 litres, 5 m³/hr'></label>
    <label class='form-field'><span>Water source (where relevant)</span><select name='water_source'><option value=''>Select water source</option><option>Borehole</option><option>Well</option><option>Public / municipal supply</option><option>Surface water</option><option>Tanker supply</option><option>Not applicable</option><option>Not sure</option></select></label>
    <label class='form-field'><span>Equipment brand / model / specifications</span><input name='equipment_specs' type='text' placeholder='Brand, model, capacity or any known details'></label>
  </div>
  <div class='form-section-heading'><span>02</span><div><strong>Supplies and materials required</strong><small>Select all that apply. You can describe anything else below.</small></div></div>
  <div class='checkbox-grid'><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Water treatment equipment'><span>Water treatment equipment</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Filtration vessels, filters and cartridges'><span>Filtration vessels, filters and cartridges</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Treatment chemicals and filtration media'><span>Treatment chemicals and filtration media</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Pumps, pressure controls and float switches'><span>Pumps, pressure controls and float switches</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Electrical components and control systems'><span>Electrical components and control systems</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='FRP sectional water tank'><span>FRP sectional water tank</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Industrial equipment'><span>Industrial equipment</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Installation materials and fittings'><span>Installation materials and fittings</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Maintenance parts and replacement spares'><span>Maintenance parts and replacement spares</span></label><label class='checkbox-option'><input type='checkbox' name='supplies_needed' value='Site assessment only / not sure yet'><span>Site assessment only / not sure yet</span></label></div>
  <div class='form-grid booking-followup-grid'><label class='form-field form-span'><span>Other supplies or materials needed</span><input name='other_supplies' type='text' placeholder='List any other items, chemicals, fittings or spare parts'></label></div>
  <div class='form-section-heading'><span>03</span><div><strong>Where should we come?</strong><small>Provide the complete project or service location.</small></div></div><div class='form-grid'>
    <label class='form-field form-span'><span>Full site address / nearest landmark *</span><input name='site_address' type='text' autocomplete='street-address' required placeholder='Street, building, area and nearest landmark'></label>
    <label class='form-field'><span>City / town *</span><input name='location' type='text' required placeholder='City or town'></label>
    <label class='form-field'><span>State *</span><select name='state' required><option value=''>Select a state</option>${stateOptions}</select></label>
    <label class='form-field'><span>On-site contact person</span><input name='onsite_contact' type='text' placeholder='Name of the person we should ask for'></label>
    <label class='form-field'><span>On-site contact phone</span><input name='onsite_phone' type='tel' placeholder='Optional alternative phone number'></label>
    <label class='form-field form-span'><span>Access instructions / site directions</span><textarea name='site_access_notes' rows='2' placeholder='Gate instructions, building name, directions or access restrictions'></textarea></label>
  </div>
  <div class='form-section-heading'><span>04</span><div><strong>Your preferred date and time</strong><small>Requests are checked by the team before they are confirmed.</small></div></div><div class='form-grid'>
    <label class='form-field'><span>Preferred date *</span><input name='preferred_date' type='date' required></label>
    <label class='form-field'><span>Preferred time *</span><select name='preferred_time' required><option value=''>Choose a time slot</option><option>8:30am – 10:00am</option><option>10:00am – 12:00pm</option><option>12:00pm – 2:00pm</option><option>2:00pm – 4:00pm</option><option>4:00pm – 6:00pm</option></select></label>
    <label class='form-field'><span>Alternative date</span><input name='alternative_date' type='date'></label>
    <label class='form-field'><span>Alternative time</span><select name='alternative_time'><option value=''>No alternative</option><option>8:30am – 10:00am</option><option>10:00am – 12:00pm</option><option>12:00pm – 2:00pm</option><option>2:00pm – 4:00pm</option><option>4:00pm – 6:00pm</option></select></label>
    <label class='form-field'><span>Best way for us to contact you *</span><select name='contact_preference' required><option value='whatsapp'>WhatsApp</option><option value='phone'>Phone call</option><option value='email'>Email</option></select></label>
    <label class='form-field'><span>Anything else we should prepare?</span><input name='preparation_notes' type='text' placeholder='Any extra preparation or special instructions'></label>
    <label class='form-field form-span'><span>Describe the project / work required *</span><textarea name='project_details' rows='5' required placeholder='Describe what you need done, the problem to solve, equipment involved, project size and any important details.'></textarea></label>
  </div>
  <label class='consent-check'><input type='checkbox' name='consent' value='I agree to be contacted about this booking request' required><span>I agree that Bumpadeals Nigeria Limited may contact me about this booking request.</span></label>
  <button class='button button-primary submit-button' type='submit'>Submit booking request ${arrow}</button><p class='form-note'>This form sends a booking request to Bumpadeals. Your date and time are not reserved until the team contacts you and confirms availability. Website submissions are recorded, and you can continue the conversation through WhatsApp, phone or email after submitting.</p><p class='form-status' data-form-status role='status' aria-live='polite'></p><div class='form-next-actions' data-form-next-actions hidden></div>
  </form></div></section></main>${footer()}`;
}

function bookingFormSection() {
  const page = bookingPage();
  const start = page.indexOf("<section class='section booking-section'");
  const end = page.indexOf('</section>', start) + '</section>'.length;
  return start >= 0 && end > start ? page.slice(start, end) : '';
}

function contactEnquiryForm() {
  return `<div id='contact-request' class='contact-enquiry-panel contact-enquiry-layout'><div class='contact-enquiry-copy'><span class='eyebrow'>SEND A MESSAGE</span><h2>How can we<br><em>help you?</em></h2><p>Use the form for product questions, general information, quotations or service enquiries. The team can follow up using your preferred contact method.</p><div class='contact-enquiry-note'><strong>Prefer a direct conversation?</strong><span>Call ${CONTACT.phone} or message ${CONTACT.whatsapp} on WhatsApp.</span></div></div>
  <form class='quote-form contact-form' name='bumpadeals-contact' method='POST' action='thank-you.html' data-netlify='true' netlify-honeypot='bot-field'><input type='hidden' name='form-name' value='bumpadeals-contact'><p class='hidden-field'><label>Do not fill this out: <input name='bot-field'></label></p><div class='form-head'><span class='eyebrow'>CONTACT ENQUIRY</span><span class='form-required'>* Required fields</span></div><div class='form-grid'>
    <label class='form-field'><span>Your name *</span><input name='contact_name' type='text' autocomplete='name' required placeholder='Full name'></label>
    <label class='form-field'><span>Company / organisation</span><input name='contact_company' type='text' autocomplete='organization' placeholder='Company name'></label>
    <label class='form-field'><span>Phone / WhatsApp number *</span><input name='contact_phone' type='tel' autocomplete='tel' required placeholder='e.g. 080…'></label>
    <label class='form-field'><span>Email address *</span><input name='contact_email' type='email' autocomplete='email' required placeholder='name@company.com'></label>
    <label class='form-field form-span'><span>What is your message about? *</span><select name='contact_subject' required><option value=''>Select a topic</option><option>Product information</option><option>Quotation request</option><option>Installation / project enquiry</option><option>Maintenance / repair</option><option>Booking / site visit</option><option>Other</option></select></label>
    <label class='form-field form-span'><span>Your message *</span><textarea name='contact_message' rows='5' required placeholder='Tell us what you need help with…'></textarea></label>
    <label class='form-field form-span'><span>Preferred contact method *</span><select name='contact_preference' required><option value='whatsapp'>WhatsApp</option><option value='phone'>Phone call</option><option value='email'>Email</option></select></label>
  </div><label class='consent-check'><input type='checkbox' name='contact_consent' value='I agree to be contacted about this message' required><span>I agree that Bumpadeals Nigeria Limited may contact me about this message.</span></label><button class='button button-primary submit-button' type='submit'>Send message ${arrow}</button><p class='form-note'>Your message is recorded through the website. You can also continue directly with the team using the contact option shown after submission.</p><p class='form-status' data-form-status role='status' aria-live='polite'></p><div class='form-next-actions' data-form-next-actions hidden></div></form></div>`;
}

function contactPage() {
  const mapUrl = CONTACT.mapsUrl;
  return `${header('contact')}<main class="inner-page"><div class="inner-hero contact-hero"><div class="container inner-hero-content">${breadcrumbs([{label:'Contact'}])}<span class="eyebrow">CONTACT BUMPADEALS</span><h1>Talk to the<br><em>right team.</em></h1><p>Reach Bumpadeals about water treatment equipment, pumping systems, filtration products, quotations, bookings and maintenance requests.</p></div><div class="inner-hero-art"><img src="/assets/water-treatment-plant-installations/IMG-20261117-WA0055.jpg" alt="Water treatment equipment installation" loading="lazy"></div></div>
  <section class="section contact-section"><div class="container"><div class="section-heading"><div><span class="eyebrow">REACH OUR TEAM</span><h2>Choose how to<br><em>get in touch.</em></h2></div><p>All the contact options below are clickable. Phone links open your device dialler; WhatsApp opens a chat with the business number; email opens a new message.</p></div>
  <div class="contact-cards">
    <a class="contact-card" href="tel:${CONTACT.phoneHref}"><span class="contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a15 15 0 0 0 5.7 5.7L16 13l5 2v4c0 1.1-.9 2-2 2C10 21 3 14 3 5c0-1.1.9-2 2-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="eyebrow">CALL US</span><h3>${CONTACT.phone}</h3><p>Tap to open your phone dialler with the number ready.</p><b>Call Bumpadeals ${arrow}</b></a>
    <a class="contact-card contact-card-accent" href="https://wa.me/${CONTACT.whatsappHref}?text=${encodeURIComponent('Hello Bumpadeals, I would like to make an enquiry.')}" target="_blank" rel="noopener"><span class="contact-icon">✆</span><span class="eyebrow">WHATSAPP</span><h3>${CONTACT.whatsapp}</h3><p>Open a WhatsApp chat and send your enquiry.</p><b>Message us on WhatsApp ${arrow}</b></a>
    <a class="contact-card" href="mailto:${CONTACT.email}"><span class="contact-icon">✉</span><span class="eyebrow">EMAIL</span><h3>${CONTACT.email}</h3><p>Send a product question, quotation request or booking enquiry.</p><b>Write an email ${arrow}</b></a>
    <a class="contact-card" href="${CONTACT.facebook}" target="_blank" rel="noopener"><span class="contact-icon facebook-mark">f</span><span class="eyebrow">FACEBOOK</span><h3>Bumpadeals Nig</h3><p>Visit the official Facebook page for updates and customer feedback.</p><b>Open Facebook page ${arrow}</b></a>
  </div>
  ${contactEnquiryForm()}<div class="address-card"><div class="address-copy"><span class="eyebrow">VISIT / SEND CORRESPONDENCE</span><h3>Our address</h3><p>${CONTACT.address}</p><p class="hours-card"><strong>Opening hours</strong><br>${CONTACT.hours}</p><a class="text-link" href="${mapUrl}" target="_blank" rel="noopener">Open in Google Maps ${arrow}</a></div><div class="address-map"><iframe title="Map showing Bumpadeals Nigeria Limited in Coker, Lagos" src="https://maps.google.com/maps?q=${encodeURIComponent(CONTACT.address)}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe><div class="map-caption"><span>FIND US IN LAGOS</span><b>Coker · Coker Bus-Stop</b><a href="${CONTACT.mapsUrl}" target="_blank" rel="noopener">Open exact location pin ↗</a></div></div></div>
  <div class="contact-bottom-note"><span class="eyebrow">BUSINESS HOURS</span><p>Monday to Saturday, 8:30am–6:00pm. Closed on Sundays. For a site visit or consultation, send a booking request and wait for the team to confirm the appointment.</p></div>
  <div class="review-invitation contact-review"><div><span class="eyebrow">CUSTOMER FEEDBACK</span><h2>Have you worked<br><em>with Bumpadeals?</em></h2><p>We welcome honest reviews from real customers. Reviews are not published on this website until they are verified and permission is given.</p></div><a class="button button-orange" href="${CONTACT.facebook}" target="_blank" rel="noopener">Leave feedback on Facebook ${arrow}</a></div>
  </div></section></main>${footer()}`;
}

function thankYouPage() {
  return `${header('')}<main class="thankyou-page"><div class="container thankyou-content"><div class="thankyou-mark">✓</div><span class="eyebrow">ENQUIRY RECEIVED</span><h1>Thank you for<br><em>contacting us.</em></h1><p>Your quote request has been submitted. Bumpadeals Nigeria Limited will review the information provided and follow up using your contact details.</p><div class="hero-actions"><a class="button button-primary" href="index.html">Back to homepage ${arrow}</a><a class="text-link" href="products.html">Continue exploring products</a></div></div></main>${footer()}`;
}

const page = document.body.dataset.page;
let markup = '';
if (page==='home') markup = home();
else if (page==='products') markup = productsPage();
else if (page==='about') markup = aboutPage();
else if (page==='services') markup = servicesPage();
else if (page==='faqs') markup = faqsPage();
else if (page==='installations') markup = installationsPage();
else if (page==='quote') markup = quotePage();
else if (page==='booking') markup = bookingPage();
else if (page==='contact') markup = contactPage();
else if (page==='thankyou') markup = thankYouPage();
else if (page==='product') { const c=categories.find(x=>x.id===document.body.dataset.category); markup = c ? productPage(c) : productsPage(); }
else markup = home();

markup = markup.replace(/src="(\/assets\/[^\"]+\.(?:jpe?g|png))"/gi,(_,src)=>`src="${optimized(src,1200,76)}"`);
document.getElementById('app').innerHTML = markup;
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

// Mobile navigation: keeps the menu keyboard accessible and closes after a selection.
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click',()=>{
    const opened=menuToggle.getAttribute('aria-expanded')==='true';
    menuToggle.setAttribute('aria-expanded',String(!opened));
    menuToggle.setAttribute('aria-label',opened?'Open navigation':'Close navigation');
    nav.classList.toggle('nav-open',!opened);
    document.body.classList.toggle('menu-open',!opened);
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    menuToggle.setAttribute('aria-expanded','false'); nav.classList.remove('nav-open'); document.body.classList.remove('menu-open');
  }));
}

// Scroll reveals use opacity and transform only. Reduced-motion users see static content.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
  }),{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));
} else document.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('is-visible'));

// Cinematic home hero: original photographs transition between authored content states.
const slideData = [
  {eyebrow:'ENGINEERED FOR WATER SYSTEMS',title:'Engineering better<br><em>water systems.</em>',copy:'Water treatment equipment, filtration products and industrial components for the systems people rely on.',image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg',alt:'Bumpadeals water treatment equipment and installation',tag:'TREATMENT SYSTEMS'},
  {eyebrow:'PUMPING & PROCESS CONTROL',title:'Control flow.<br><em>Keep systems moving.</em>',copy:'Pumps, pressure controls and motor-control equipment for dependable water movement and process operation.',image:categoryMainImage(categories.find(c=>c.id==='pumps')),alt:'Bumpadeals water pump for pressure-control systems',tag:'PUMPING SOLUTIONS'},
  {eyebrow:'ELECTRICAL CONTROL & PROTECTION',title:'Built for dependable<br><em>system control.</em>',copy:'Electrical panels and industrial control components for pumping, water treatment and automation systems.',image:categoryMainImage(categories.find(c=>c.id==='electrical')),alt:'Assembled electrical control panel supplied by Bumpadeals',tag:'ELECTRICAL CONTROL PANELS'},
  {eyebrow:'FILTRATION MEDIA & COMPONENTS',title:'The right components<br><em>make the difference.</em>',copy:'Explore filtration media, filter cartridges and replacement components for water treatment applications.',image:'/assets/f.o.b-water-filter-cartridges/IMG-20261117-WA0110.jpg',alt:'F.O.B string wound sediment filter cartridges',tag:'FILTRATION PRODUCTS'},
  {eyebrow:'PROJECTS & INSTALLATIONS',title:'Explore our<br><em>image gallery.</em>',copy:'Browse photographs of water treatment systems, filtration equipment and installation work supplied by Bumpadeals.',image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg',alt:'Water treatment plant and filtration equipment shown in the Bumpadeals image gallery',tag:'PROJECT IMAGE GALLERY',primaryLabel:'View image gallery',primaryHref:'installations.html'},
  {eyebrow:'CORPORATE AFFAIRS COMMISSION',title:'A CAC registered<br><em>Nigerian company.</em>',copy:'Bumpadeals Nigeria Limited is registered with the Corporate Affairs Commission. Registration number: RC 1174405.',image:'/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg',alt:'Bumpadeals water treatment equipment representing its registered Nigerian business',tag:'CAC REGISTERED · RC 1174405',primaryLabel:'About Bumpadeals',primaryHref:'about.html'}
];
const heroImage=document.querySelector('[data-hero-image]');
if(heroImage){
  const tabs=[...document.querySelectorAll('[data-slide]')]; let active=0;
  const setSlide=(idx)=>{
    active=idx; const s=slideData[idx];
    heroImage.classList.add('image-leaving');
    document.querySelector('[data-hero-title]').classList.add('copy-changing');
    window.setTimeout(()=>{
      heroImage.src=optimized(s.image,1400,82); heroImage.alt=s.alt;
      document.querySelector('[data-hero-title]').innerHTML=s.title;
      document.querySelector('[data-hero-copy]').textContent=s.copy;
      document.querySelector('[data-hero-eyebrow]').textContent=s.eyebrow;
      document.querySelector('[data-hero-tag]').textContent=s.tag;
      document.querySelector('.overline-index').textContent=`${String(idx+1).padStart(2,'0')} / ${String(slideData.length).padStart(2,'0')}`;
      const primaryAction=document.querySelector('[data-hero-primary]');
      if(primaryAction){
        primaryAction.href=s.primaryHref || 'products.html';
        primaryAction.innerHTML=`${s.primaryLabel || 'Explore products'} ${arrow}`;
      }
      heroImage.classList.remove('image-leaving'); document.querySelector('[data-hero-title]').classList.remove('copy-changing');
    },360);
    tabs.forEach((t,i)=>t.classList.toggle('selected',i===idx));
  };
  tabs.forEach(t=>t.addEventListener('click',()=>setSlide(Number(t.dataset.slide))));
  if(!reduced){let start=Date.now();setInterval(()=>{if(Date.now()-start>5400){setSlide((active+1)%slideData.length);start=Date.now();}},5800);tabs.forEach(t=>t.addEventListener('click',()=>{start=Date.now();}));}
}

// Populate the image gallery from the supplied photographs, with a local fallback.
const gallery=document.getElementById('installation-gallery');
if(gallery){
  const fallbackInstallationImages=[
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0023.jpg',
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0025.jpg',
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0026.jpg',
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0038.jpg',
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0042.jpg',
    '/assets/water-treatment-plant-installations/IMG-20261117-WA0053.jpg'
  ];
  const renderInstallationGallery=(files)=>{
    const manifestImages=Array.isArray(files)?files.filter(x=>typeof x==='string' && x.startsWith('/assets/water-treatment-plant-installations/')).sort():[];
    const imgs=manifestImages.length?manifestImages:fallbackInstallationImages;
    gallery.innerHTML=imgs.map((src,i)=>`<a class="gallery-item" href="${src}" target="_blank" rel="noopener" data-reveal><img src="${optimized(src,720,78)}" alt="Bumpadeals water treatment project photograph ${i+1}" loading="lazy" decoding="async"><span class="gallery-item-index">${String(i+1).padStart(2,'0')}</span><span class="gallery-item-zoom">↗</span></a>`).join('');
    if(!reduced && 'IntersectionObserver' in window){const ob=new IntersectionObserver((entries,o)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');o.unobserve(e.target);}}),{threshold:.08});gallery.querySelectorAll('[data-reveal]').forEach(el=>ob.observe(el));}
    else gallery.querySelectorAll('[data-reveal]').forEach(el=>el.classList.add('is-visible'));
  };
  fetch('/assets-manifest.json',{cache:'no-cache'})
    .then(response=>{if(!response.ok)throw new Error('Image manifest unavailable');return response.json();})
    .then(renderInstallationGallery)
    .catch(()=>renderInstallationGallery(fallbackInstallationImages));
}


// Quote / booking enquiry: capture the form, then offer prefilled WhatsApp and/or email.
function attachEnquiryForm(formSelector, formName, intro, fields) {
  const form = document.querySelector(formSelector);
  if (!form) return;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const formData = new FormData(form);
    const status = form.querySelector('[data-form-status]');
    const actions = form.querySelector('[data-form-next-actions]');
    const submit = form.querySelector('[type="submit"]');
    const preference = String(formData.get('contact_preference') || 'whatsapp');
    const lines = fields.map(([label, key]) => {
      const values = formData.getAll(key).map(value => String(value).trim()).filter(Boolean);
      return `${label}: ${values.length ? values.join(', ') : 'Not provided'}`;
    });
    const message = [`Hello Bumpadeals, ${intro}`, '', ...lines].join('\n');
    const whatsappHref = waLink(message);
    const subject = `Bumpadeals website — ${intro}`;
    const emailAddress = String(formData.get('email') || formData.get('contact_email') || '');
    const emailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    const params = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      if (key === 'bot-field' || value instanceof File) continue;
      params.append(key, String(value));
    }
    params.set('form-name', formName);
    submit.disabled = true;
    status.textContent = 'Sending your details to the website…';
    let stored = false;
    try {
      const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params.toString() });
      if (!response.ok) throw new Error('The website did not confirm receipt.');
      stored = true;
    } catch (error) { stored = false; }
    status.textContent = stored ? 'Your details have been recorded. Use one of the buttons below to contact the Bumpadeals team and continue your request.' : 'The website could not confirm that your details were stored. You can still contact the team directly using the buttons below.';
    const buttons = [];
    if (preference === 'whatsapp' || preference === 'both') buttons.push(`<a class='button button-primary' href='${whatsappHref}' target='_blank' rel='noopener'>Continue on WhatsApp ${arrow}</a>`);
    if (preference === 'email' || preference === 'both') buttons.push(`<a class='button button-orange' href='${emailHref}'>Open email draft ${arrow}</a>`);
    if (preference === 'phone' || preference === 'call') buttons.push(`<a class='button button-primary' href='tel:${CONTACT.phoneHref}'>Call Bumpadeals ${arrow}</a>`);
    if (!buttons.length) buttons.push(`<a class='button button-primary' href='${whatsappHref}' target='_blank' rel='noopener'>Continue on WhatsApp ${arrow}</a>`);
    actions.innerHTML = buttons.join('');
    actions.hidden = false;
    submit.disabled = false;
  });
}

attachEnquiryForm('.quote-form:not(.booking-form):not(.contact-form)', 'bumpadeals-quote', 'I am sending a product or project enquiry from your website.', [['Enquiry type','enquiry_type'],['Name','name'],['Company','company'],['Phone / WhatsApp','phone'],['Email','email'],['Product / category','product_category'],['Quantity / size','quantity'],['Site address','site_address'],['City / town','location'],['State','state'],['Preferred date','preferred_date'],['Preferred time','preferred_time'],['Details','details'],['Additional message','message']]);
attachEnquiryForm('.booking-form', 'bumpadeals-booking', 'I am requesting a site visit or service booking from your website.', [['Booking type','booking_type'],['Project / site type','project_type'],['Name','customer_name'],['Company','company'],['Phone / WhatsApp','phone'],['Email','email'],['Product / equipment category','category_interest'],['Quantity / size / capacity','quantity_capacity'],['Water source','water_source'],['Equipment brand / model / specifications','equipment_specs'],['Supplies and materials required','supplies_needed'],['Other supplies','other_supplies'],['Site address','site_address'],['City / town','location'],['State','state'],['On-site contact person','onsite_contact'],['On-site contact phone','onsite_phone'],['Site access instructions','site_access_notes'],['Preferred date','preferred_date'],['Preferred time','preferred_time'],['Alternative date','alternative_date'],['Alternative time','alternative_time'],['Extra preparation notes','preparation_notes'],['Project / work details','project_details']]);
attachEnquiryForm('.contact-form', 'bumpadeals-contact', 'I am sending a contact message from your website.', [['Name','contact_name'],['Company','contact_company'],['Phone / WhatsApp','contact_phone'],['Email','contact_email'],['Subject','contact_subject'],['Message','contact_message']]);

const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
document.querySelectorAll('input[type="date"]').forEach(input => { input.min = localToday; });


// Owner catalogue corrections: one listing per product; variants and supplied images stay grouped.
