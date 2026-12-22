import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, pages, CONTACT } from '../src/data.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
fs.rmSync(dist, {recursive:true, force:true});
fs.mkdirSync(dist, {recursive:true});
fs.cpSync(path.join(root,'public'), path.join(dist), {recursive:true});
const allAssets=[];
function scan(dir, base='') {
  for (const ent of fs.readdirSync(dir,{withFileTypes:true})) {
    const abs=path.join(dir,ent.name), rel=path.posix.join(base,ent.name);
    if(ent.isDirectory()) scan(abs,rel);
    else if(/\.(jpg|jpeg|png|webp|svg)$/i.test(ent.name)) allAssets.push('/'+rel.replaceAll('\\','/'));
  }
}
scan(path.join(dist,'assets'),'assets');
fs.writeFileSync(path.join(dist,'assets-manifest.json'),JSON.stringify(allAssets));
const c=(s='')=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const org = {
  '@context':'https://schema.org', '@type':'Organization', name:'Bumpadeals Nigeria Limited',
  email:CONTACT.email, telephone:CONTACT.phoneHref, sameAs:[CONTACT.facebook],
  openingHoursSpecification:[{ '@type':'OpeningHoursSpecification', dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens:'08:30', closes:'18:00' }],
  address:{'@type':'PostalAddress',streetAddress:'No 3, Alhaja Owoniran Street, Coker, Coker bus-stop',addressLocality:'Lagos',addressCountry:'NG'}
};
function shell({file,page,category='',title,description}) {
  const canonicalTitle = `${title} | Bumpadeals Nigeria Limited`;
  const hiddenForms = ({
    quote: `<form name='bumpadeals-quote' method='POST' data-netlify='true' netlify-honeypot='bot-field' hidden><input type='hidden' name='form-name' value='bumpadeals-quote'><input name='bot-field'><input name='enquiry_type'><input name='name'><input name='company'><input name='phone'><input name='email'><input name='product_category'><input name='quantity'><input name='site_address'><input name='location'><input name='state'><input name='preferred_date'><input name='preferred_time'><input name='contact_preference'><textarea name='details'></textarea><textarea name='message'></textarea><input name='consent'></form>`,
    booking: `<form name='bumpadeals-booking' method='POST' data-netlify='true' netlify-honeypot='bot-field' hidden><input type='hidden' name='form-name' value='bumpadeals-booking'><input name='bot-field'><input name='booking_type'><input name='project_type'><input name='customer_name'><input name='company'><input name='phone'><input name='email'><input name='category_interest'><input name='quantity_capacity'><input name='water_source'><input name='equipment_specs'><input name='supplies_needed'><input name='other_supplies'><input name='site_address'><input name='location'><input name='state'><input name='onsite_contact'><input name='onsite_phone'><input name='site_access_notes'><input name='preferred_date'><input name='preferred_time'><input name='alternative_date'><input name='alternative_time'><input name='contact_preference'><input name='preparation_notes'><textarea name='project_details'></textarea><input name='consent'></form>`,
    contact: `<form name='bumpadeals-contact' method='POST' data-netlify='true' netlify-honeypot='bot-field' hidden><input type='hidden' name='form-name' value='bumpadeals-contact'><input name='bot-field'><input name='contact_name'><input name='contact_company'><input name='contact_phone'><input name='contact_email'><input name='contact_subject'><textarea name='contact_message'></textarea><input name='contact_preference'><input name='contact_consent'></form>`
  })[page] || ''
  return `<!doctype html>
<html lang="en-NG">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#850D14">
  <title>${c(canonicalTitle)}</title>
  <meta name="description" content="${c(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${c(canonicalTitle)}">
  <meta property="og:description" content="${c(description)}">
  <meta property="og:image" content="/assets/brand/bumpadeals-logo.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" type="image/svg+xml" href="/assets/brand/bumpadeals-logo-transparent.svg">
  ${page==='home'?`<link rel="preload" as="image" fetchpriority="high" href="/.netlify/images?url=%2Fassets%2Fwater-treatment-plant-installations%2FIMG-20261117-WA0053.jpg&w=1200&q=76&fm=webp">`:``}
  <link rel="stylesheet" href="/styles.css?v=bumpa-complete-product-photo-refresh-20261222">
  <script type="application/ld+json">${JSON.stringify(org)}</script>
</head>
<body data-page="${page}" ${category?`data-category="${category}"`:''}>
  <div id="app"><div class="boot-screen"><img src="/assets/brand/bumpadeals-logo.jpg" alt="Bumpadeals"><span>Preparing your experience…</span></div></div>
  ${hiddenForms}
  <link rel="modulepreload" href="/main.js?v=bumpa-complete-product-photo-refresh-20261222">
  <script type="module" src="/main.js?v=bumpa-complete-product-photo-refresh-20261222"></script>
</body>
</html>`;
}
const routes = [
  {file:'index.html',page:'home',title:pages.home.title,description:pages.home.description},
  {file:'about.html',page:'about',title:pages.about.title,description:pages.about.description},
  {file:'services.html',page:'services',title:pages.services.title,description:pages.services.description},
  {file:'faqs.html',page:'faqs',title:pages.faqs.title,description:pages.faqs.description},
  {file:'products.html',page:'products',title:pages.products.title,description:pages.products.description},
  {file:'installations.html',page:'installations',title:pages.installations.title,description:pages.installations.description},
  {file:'quote.html',page:'quote',title:pages.quote.title,description:pages.quote.description},
  {file:'booking.html',page:'booking',title:pages.booking.title,description:pages.booking.description},
  {file:'contact.html',page:'contact',title:pages.contact.title,description:pages.contact.description},
  {file:'thank-you.html',page:'thankyou',title:'Thank You',description:'Your enquiry has been submitted to Bumpadeals Nigeria Limited.'},
  ...categories.map(cat=>({file:`${cat.slug}.html`,page:'product',category:cat.id,title:cat.title,description:cat.meta}))
];
for(const route of routes) fs.writeFileSync(path.join(dist,route.file),shell(route));
fs.copyFileSync(path.join(root,'src','main.js'),path.join(dist,'main.js'));
fs.copyFileSync(path.join(root,'src','data.js'),path.join(dist,'data.js'));
fs.copyFileSync(path.join(root,'src','styles.css'),path.join(dist,'styles.css'));
fs.writeFileSync(path.join(dist,'robots.txt'),'User-agent: *\nAllow: /\n');
console.log(`Built ${routes.length} HTML pages and ${allAssets.length} original image assets.`);
console.log(`Output: ${dist}`);
