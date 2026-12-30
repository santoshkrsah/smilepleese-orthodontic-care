// Page templates. `npm run build` writes these to site/*.html
// data-t keys are translated by src/hi.js
const WA = 'https://wa.me/916205025187', TEL = 'tel:+916205025187', IG = 'https://www.instagram.com/smilepleese_orthodontic_care';
// Address of the live site, needed for the picture in shared links. Change it when the domain changes.
const SITE = 'https://smilepleese-orthodontic-care.netlify.app/';
// Fill these in when the clinic sends them, then run `npm run build`. Empty ones are not shown on the site.
const CLINIC = { street: '', timings: '', registration: '' };
const wa = (text) => WA + (text ? '?text=' + encodeURIComponent(text) : '');
const ICON = {
  chat: '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  cap: '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
  layers: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  smile: '<path d="M15 10V9"/><path d="M16.472 15a6 6 0 0 1-8.943 0"/><path d="M9 10V9"/><circle cx="12" cy="12" r="10"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  cal: '<path d="M8 2v3"/><path d="M16 2v3"/><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="m9 15 2 2 4-4"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
};
const ic = (n) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const t = (k, s, tag = 'span', attr = '') => `<${tag} data-t="${k}"${attr}>${s}</${tag}>`;
// logo: a tooth with a bracket on it. The ring takes the colour the visitor picks
const logo = `<svg class="logo" viewBox="0 0 32 32" aria-hidden="true"><path fill="#6d2145" d="M16 5.6C13.6 5.6 12.6 3 9.2 3 5.2 3 3 6.2 3 10.2c0 4.4 2.2 6.6 3 10.2C6.8 24 7 29.5 9.9 29.5c3 0 2.3-8.3 6.1-8.3s3.1 8.3 6.1 8.3c2.9 0 3.1-5.5 3.9-9.1.8-3.6 3-5.8 3-10.2C29 6.2 26.8 3 22.8 3c-3.4 0-4.4 2.6-6.8 2.6Z"/><path stroke="#fff" stroke-width="2" d="M2.5 12.5h27"/><rect x="9.5" y="6" width="13" height="13" rx="4.6" fill="#fff"/><rect class="band" x="12.5" y="9" width="7" height="7" rx="2.2" fill="#fff" stroke-width="2.6"/></svg>`;
const brand = (href) => `<a class="brand" href="${href}" aria-label="Smile Pleese Orthodontic Care">${logo}<span>Smile Pleese<small>Orthodontic Care</small></span></a>`;
const ring = '<i class="ring" aria-hidden="true"></i>';
// main button: label plus an icon on its own tile
const go = (href, k, s, icon = 'chat', cls = '', attr = '') => `<a class="btn ${cls}" href="${href}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}${attr}>${t(k, s)}<i class="tile">${ic(icon)}</i></a>`;
const plain = (href, k, s, cls = 'ghost') => `<a class="btn ${cls}" href="${href}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t(k, s)}</a>`;

const LD = '{"@context":"https://schema.org","@type":"Dentist","name":"Smile Pleese Orthodontic Care","telephone":"+91 62050 25187","address":{"@type":"PostalAddress","addressLocality":"Godda","addressRegion":"Jharkhand","addressCountry":"IN"},"founder":{"@type":"Person","name":"Dr. Smriti K","jobTitle":"Orthodontist"},"medicalSpecialty":"Orthodontics","areaServed":{"@type":"City","name":"Godda"},"sameAs":["' + IG + '"]}';

function shell({ title, desc, home, body, script, at }) {
  const h = home ? '' : 'index.html';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Smile Pleese Orthodontic Care">
<meta property="og:image" content="${SITE}img/share.jpg">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="Your orthodontist in Godda, and your dentist too. A 3D model of teeth with red braces.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${LD}</script>
</head>
<body class="${home ? 'home' : 'inner'}">
<a class="skip" href="#${home ? 'doctor' : 'main'}" data-t="skip">Skip to content</a>
<header class="nav" id="top"><div class="bar">
  ${brand(h || '#top')}
  <nav id="menu" aria-label="Main">
    <a href="${h}#doctor" data-t="n1">Dr. Smriti</a>${[['services', 'n2', 'Services'], ['braces', 'n6', 'Braces'], ['aligners', 'n7', 'Aligners']].map(([p, k, s]) => `<a href="${p}.html"${at === p ? ' aria-current="page"' : ''} data-t="${k}">${s}</a>`).join('')}<a href="${h}#first" data-t="n3">First visit</a><a href="${h}#clinic" data-t="n4">Clinic</a>
  </nav>
  <div class="tools">
    <button class="lang" type="button" lang="hi">हिन्दी</button>
    <a class="phone" href="${TEL}" aria-label="Call 62050 25187">${ic('phone')}<span>62050 25187</span></a>
    ${go(h + '#visit', 'n8', 'Book a visit', 'arrow', 'small')}
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button>
  </div>
</div></header>

<main id="main">
${body}
</main>

<footer class="foot">
  <div class="wrap cols">
    <div>${brand(h || '#top')}<p data-t="o1">Orthodontic and dental care by Dr. Smriti K in Godda, Jharkhand</p></div>
    <div><h3 data-t="o2">Services</h3><a href="braces.html" data-t="o3">Braces</a><a href="aligners.html" data-t="o4">Clear aligners</a><a href="services.html" data-t="o5">All services</a></div>
    <div><h3 data-t="o6">Clinic</h3><a href="${h}#doctor" data-t="o7">Dr. Smriti</a><a href="${h}#first" data-t="o8">First visit</a><a href="${h}#questions" data-t="o9">Questions</a></div>
    <div><h3 data-t="o10">Contact</h3><a href="${TEL}">62050 25187</a><a href="${WA}" target="_blank" rel="noopener">WhatsApp</a><a href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
  </div>
  <div class="word" aria-hidden="true"><svg><path/></svg></div>
  <p class="legal wrap" data-t="v4">Information here is general and does not replace an examination. Teeth pictures are 3D models, not patients. Pictures of other people and treatments are stock photos, not patients or staff of this clinic, and the whitening comparison is a simulated example.</p>
</footer>
<div class="dock"><a class="btn ghost" href="${TEL}">${ic('phone')}${t('call', 'Call')}</a><a class="btn" href="${WA}" target="_blank" rel="noopener">${ic('chat')}<span>WhatsApp</span></a></div>
<script src="${script}"></script>
</body>
</html>
`;
}

const swatches = '<div class="swatches" role="radiogroup" aria-label="Ring colour"></div>';
const item = (i, k, name, text, on, more = '') => `<div class="item${on ? ' on' : ''}"><h3><button type="button" aria-expanded="${!!on}" aria-controls="tp${i}">${t(k, name)}${ring}</button></h3><div class="more" id="tp${i}">${t(k + 'b', text, 'p')}${more}</div></div>`;
const more = (href, k, s) => `<a class="text" href="${href}">${t(k, s)}${ic('arrow')}</a>`;
const qa = (n, q, a, open) => `<details${open ? ' open' : ''}><summary data-t="q${n}">${q}</summary><p data-t="a${n}">${a}</p></details>`;
const fact = (icon, k, big, small) => `<li>${ic(icon)}<div>${t(k, big, 'b')}${t(k + 'b', small)}</div></li>`;
const compare = (set, w, h, a, b, k, name, note) => `<figure class="pair rise"><div class="slider${set ? '' : ' model'}"><div class="pane was"><img src="img/${set && set + '-'}before.webp" width="${w}" height="${h}" alt="${a}" loading="lazy"><b data-t="b2">Before</b></div><div class="pane now"><img src="img/${set && set + '-'}after.webp" width="${w}" height="${h}" alt="${b}" loading="lazy"><b data-t="b3">After</b></div><i class="wire" aria-hidden="true">${ring}</i><input type="range" min="4" max="96" value="50" step="1" aria-label="Compare before and after: ${name}"></div><p>${t(k, name, 'b')}${t(k + 'b', note)}</p></figure>`;
const radio = (v, k, s, c = '') => `<label><input type="radio" name="need" value="${v}"${c}>${t(k, s)}</label>`;

export const index = shell({
  home: true, script: 'app.js',
  title: 'Dr. Smriti K, orthodontist and dentist in Godda | Smile Pleese Orthodontic Care',
  desc: 'Braces specialist and aligner expert in Godda, Jharkhand. Also cleaning, fillings, root canal, extraction and whitening. Call or WhatsApp 62050 25187.',
  body: `<section class="hero edge">
  <div class="say">
    <p class="tag">${ring}${t('h9', 'Braces, aligners and full dental care')}</p>
    <h1>${t('h0', 'Your orthodontist in Godda,')} ${t('h0b', 'and your dentist too', 'em')}</h1>
    <p class="lead" data-t="p0">Dr. Smriti K is a braces specialist and aligner expert. Cleaning, fillings, root canals and check-ups happen here as well.</p>
    <div class="actions">${go(WA, 'book', 'Book on WhatsApp')}${plain('services.html', 'cmp', 'See all services')}</div>
  </div>
  <div class="photo">
    <img src="img/treating.webp" width="1200" height="1408" alt="Dr. Smriti K in a mask and gloves, treating a patient at her clinic" fetchpriority="high">
    <p class="chip top"><b id="count">1000+</b>${t('g1', 'smiles corrected')}</p>
    <a class="chip who" href="#doctor"><img src="img/face.webp" width="112" height="112" alt=""><span><b>Dr. Smriti K</b>${t('h8', 'MDS, orthodontist')}</span></a>
  </div>
  <ul class="facts">
    ${fact('cap', 'i1', 'MDS in orthodontics', 'Three years of training after BDS')}
    ${fact('layers', 'i2', 'Full dental care', 'Cleaning, fillings, root canal')}
    ${fact('users', 'i3', 'Children and adults', 'Braces are possible at any age')}
    ${fact('chat', 'i4', 'Booking on WhatsApp', 'Send a photo of your teeth')}
  </ul>
</section>

<section class="story edge" aria-label="How orthodontic treatment works">
  <div class="stage">
    <canvas id="teeth" role="img" aria-label="3D model of crooked teeth that straighten as you scroll"></canvas>
    <article class="ch" data-ch="0">
      <h2 data-t="h5">Watch crooked teeth go straight</h2>
      <p data-t="p5">Keep scrolling and the model shows what happens during treatment.</p>
    </article>
    <article class="ch" data-ch="1">
      <h2 data-t="h1">A bracket on every tooth, one wire through them all</h2>
      <p data-t="p1">The bracket only holds on. The wire is what moves the tooth.</p>
    </article>
    <article class="ch" data-ch="2">
      <h2>${t('h2', 'Your braces could be')} <span id="ringname">red</span></h2>
      <p data-t="p2">Small elastic rings keep the wire in place. Pick a colour and see it on the model.</p>
      ${swatches}
    </article>
    <article class="ch" data-ch="3">
      <h2 data-t="h3">The wire wants to be straight, so the teeth follow</h2>
      <p data-t="p3">It bends to reach crooked teeth, then slowly springs back and takes them along. Bone has to rebuild around each root, which is why this takes months and not days.</p>
    </article>
    <article class="ch" data-ch="4">
      <h2 data-t="h4">Or do it with clear trays</h2>
      <p data-t="p4">Aligners move teeth in small steps, one tray after another. You take them out to eat and to brush.</p>
      <div class="actions">${plain('aligners.html', 'cm2', 'About clear aligners')}</div>
    </article>
    <div class="steps" role="group" aria-label="Steps"></div>
    <p class="hint">${t('scroll', 'Scroll to straighten them')}${t('drag', 'Drag the model to turn it')}</p>
  </div>
</section>

<section class="doctor wrap" id="doctor">
  <figure class="portrait rise"><img src="img/doctor.webp" width="720" height="1000" loading="lazy" alt="Dr. Smriti K in a white coat and wine coloured scrubs at the glass door of her clinic"></figure>
  <div class="bio rise">
    <h2>Dr. Smriti K</h2>
    <p class="lead" data-t="d1">Founder and chief orthodontist at Smile Pleese Orthodontic Care</p>
    <ul class="roles">${t('e1', 'Braces specialist', 'li')}${t('e2', 'Aligner expert', 'li')}</ul>
    <dl>
      <div><dt>MDS</dt><dd>${t('t2', 'Orthodontics', 'b')}${t('t2b', 'Career Post Graduate Institute of Dental Sciences and Hospitals, 2021–2024')}</dd></div>
      <div><dt>BDS</dt><dd>${t('t1', 'Dental surgery', 'b')}${t('t1b', 'Dr. Ram Manohar Lohia Awadh University, 2013–2018')}</dd></div>
      <div><dt data-t="t3a">Faculty</dt><dd>${t('t3', 'Assistant professor, from 2025', 'b')}${t('t3b', 'Geetanjali University, Udaipur')}</dd></div>
    </dl>
    <p class="links">${t('d2', 'Her published studies are on')} <a href="https://www.researchgate.net/profile/Smriti-Kumari-26" target="_blank" rel="noopener">ResearchGate</a></p>
  </div>
  <div class="first rise"><p>${t('g2', "Godda's 1st", 'strong')}${t('g3', 'clear aligner expert')}</p><img src="img/tray.webp" width="900" height="600" alt="" loading="lazy"></div>
  <div class="tint rise"><p data-t="d3">Not sure if you need braces at all? Ask first.</p>${go(wa('Hello Dr. Smriti, I am not sure if I need braces. Can I ask you something?'), 'ask', 'Ask a question')}</div>
</section>

<section class="treat wrap" id="treatment">
  <div class="list">
    <h2 class="rise" data-t="c0">What Dr. Smriti can do for your teeth</h2>
    <div class="acc rise">
      ${item(0, 's1', 'Check-up and X-rays', 'Teeth, gums and bite are checked first, with X-rays if they are needed. You hear what was found and what can wait.', true)}
      ${item(1, 's2', 'Braces', 'Small brackets and one wire that work all day without you thinking about it. Skip hard and sticky food, spend extra time brushing, and pick new ring colours at your visits.', false, more('braces.html', 'r1', 'More about braces'))}
      ${item(2, 's3', 'Clear aligners', 'A set of clear trays that are hard to notice. They come out for meals and brushing, and need 20 to 22 hours of wear a day to do their job.', false, more('aligners.html', 'r2', 'More about aligners'))}
      ${item(3, 's4', 'Gaps, forward teeth and bite', 'Spaces between teeth, teeth that stick out and jaws that do not close together well. In children, jaw growth is watched and guided while it is still going on.')}
      ${item(4, 's5', 'Cleaning and whitening', 'Cleaning takes off the hard deposits a brush cannot. Whitening lightens the shade of healthy teeth, after a check-up.')}
      ${item(5, 's6', 'Fillings, root canal and extraction', 'Decay is cleaned out and filled. A root canal can save a tooth that is infected inside. A tooth comes out only when it cannot be kept.')}
    </div>
    ${go('services.html', 'r3', 'See all services', 'arrow', 'all')}
  </div>
  <div class="view rise" data-v="0">
    <img class="on shot" src="img/checkup.webp" width="1200" height="1248" alt="A smiling patient in a dental chair talking to a dentist" loading="lazy">
    <img class="shot" id="braces" src="img/braces-0.webp" width="1000" height="1000" alt="Close view of brackets, wire and coloured rings on teeth" loading="lazy">
    <img class="shot" src="img/aligner-hand.webp" width="1100" height="1144" alt="Hands putting a clear aligner over the upper teeth" loading="lazy">
    <img src="img/plan.webp" width="1000" height="1000" alt="Crooked teeth with the planned straight position shown over them" loading="lazy">
    <img class="shot" src="img/cleaning.webp" width="1000" height="1040" alt="Teeth being cleaned with a hand scaler and a mirror" loading="lazy">
    <img class="shot" src="img/filling.webp" width="1000" height="1040" alt="Gloved hands working on a patient's tooth" loading="lazy">
    <div class="over"><b id="vname"></b>${go('#visit', 'o0', 'Book', 'arrow', 'small', ' id="vbook"')}</div>
  </div>
</section>

<section class="change edge" id="change">
  <div class="head rise"><h2 data-t="b0">See the difference treatment makes</h2><p data-t="b1">Drag the ring across. These are examples, not patients of the clinic. Results differ from person to person.</p></div>
  <div class="pairs">
    ${compare('white', 1200, 900, 'Close view of a smile with yellowed teeth', 'The same smile with white teeth', 'b4', 'Teeth whitening', 'Stock photo, simulated example')}
    ${compare('', 1400, 788, '3D model of crooked teeth', 'The same 3D model with straight teeth', 'b5', 'Braces or aligners', 'Our 3D model')}
  </div>
</section>

<section class="steps4 edge" id="first">
  <h2 class="rise" data-t="f0">Your first visit, step by step</h2>
  <div class="path"><svg aria-hidden="true"><path/></svg>
    <ol>
      <li>${ring}<h3 data-t="f1">Message or call</h3><p data-t="f1b">Say what bothers you. A photo of your teeth on WhatsApp helps.</p>
        <div class="mini talk" aria-hidden="true">${t('f1c', 'Hello Dr. Smriti, my front teeth overlap. Can I come this week?')}</div></li>
      <li>${ring}<h3 data-t="f2">Examination</h3><p data-t="f2b">Teeth, gums and bite are checked, with X-rays if they are needed.</p>
        <div class="mini ticks" aria-hidden="true"><span>${ring}${t('f2c', 'Teeth')}</span><span>${ring}${t('f2d', 'Gums')}</span><span>${ring}${t('f2e', 'Bite')}</span></div></li>
      <li>${ring}<h3 data-t="f3">Your plan</h3><p data-t="f3b">What needs doing, how long it may take and what it will cost.</p>
        <div class="mini plan" aria-hidden="true"><img src="img/plan.webp" width="1000" height="1000" alt="" loading="lazy">${t('f3c', 'Today, and where each tooth should go')}</div></li>
      <li>${ring}<h3 data-t="f4">Start</h3><p data-t="f4b">Decide in your own time. Treatment is booked when you are ready.</p>
        <div class="mini cal" aria-hidden="true">${'<i></i>'.repeat(9)}<i class="ring"></i>${'<i></i>'.repeat(4)}</div></li>
    </ol>
  </div>
</section>

<section class="clinic wrap" id="clinic">
  <div class="head rise"><h2 data-t="k0">Inside the clinic</h2><p>${t('k4', 'More from the clinic on')} <a href="${IG}" target="_blank" rel="noopener">Instagram</a></p></div>
  <div class="shots">
    <figure class="rise"><img loading="lazy" src="img/chair.webp" width="720" height="900" alt="Sage green dental chair in the treatment room"><figcaption data-t="k1">The treatment room</figcaption></figure>
    <figure class="rise"><img loading="lazy" src="img/rings.webp" width="720" height="780" alt="Gloved hand holding six colours of elastic rings for braces"><figcaption data-t="k2">Ring colours to choose from</figcaption></figure>
    <figure class="rise"><img loading="lazy" src="img/lamp.webp" width="720" height="690" alt="Dental lamp above the chair"><figcaption data-t="k5">Light over the chair</figcaption></figure>
    <figure class="rise"><img loading="lazy" src="img/ceiling.webp" width="560" height="700" alt="Clinic ceiling with a fan and nested light lines"><figcaption data-t="k3">Your view from the chair</figcaption></figure>
  </div>
</section>

<section class="faq wrap" id="questions">
  <div class="rise"><h2 data-t="q0">Questions people ask first</h2><p data-t="q9">Something else on your mind? Send it on WhatsApp.</p><img src="img/smiling.webp" width="1000" height="800" alt="Smiling young woman in a white shirt" loading="lazy"></div>
  <div class="rise">
    ${qa(1, 'Do braces hurt?', 'Expect pressure and soreness for a few days after they go on and after an adjustment. It settles. If something is sharp or keeps hurting, call the clinic.', true)}
    ${qa(2, 'How long does treatment take?', 'It depends on how far the teeth have to move. Many full treatments take one to two years. You get an estimate for your own case after the examination.')}
    ${qa(3, 'Am I too old for this?', 'Healthy teeth and gums matter more than age. Adults wear braces and aligners too.')}
    ${qa(4, 'When should a child be checked?', 'Around age seven is a good time for a first look. Many children need nothing at that point except another check later.')}
    ${qa(5, 'What happens when the braces come off?', 'You wear a retainer. Teeth tend to drift back without one, so this step matters as much as the braces.')}
    ${qa(6, 'Can I come for a cleaning, a filling or a root canal?', 'Yes. The clinic does everyday dental work too: X-rays, cleaning, fillings, root canal treatment, extraction and whitening.')}
  </div>
</section>

<section class="visit edge" id="visit">
  <div class="rise"><h2 data-t="v0">Come and show us your teeth</h2>
    <a class="tel" href="${TEL}">62050 25187</a>
    <dl>
      <div>${ic('pin')}<dt data-t="v1">Address</dt><dd>${CLINIC.street && CLINIC.street + ', '}${t('v1b', 'Godda, Jharkhand')}</dd></div>
${CLINIC.timings && `      <div>${ic('clock')}<dt data-t="v2">Timings</dt><dd>${CLINIC.timings}</dd></div>\n`}${CLINIC.registration && `      <div>${ic('cap')}<dt data-t="v3">Dental Council registration</dt><dd>${CLINIC.registration}</dd></div>\n`}    </dl></div>
  <form class="rise" id="book">
    <h3 data-t="m0">Book an appointment</h3>
    <fieldset><legend data-t="m1">What do you need?</legend>
      ${radio('braces', 'm2', 'Braces', ' checked')}${radio('aligners', 'm3', 'Clear aligners')}${radio('checkup', 'm4', 'Check-up')}${radio('cleaning', 'm9', 'Cleaning or whitening')}${radio('tooth', 'm10', 'Tooth pain or filling')}${radio('unsure', 'm5', 'Not sure yet')}
    </fieldset>
    <label class="field">${t('m6', 'Your name')}<input type="text" name="name" autocomplete="name" maxlength="60"></label>
    <p class="bubble" id="msg" aria-live="polite"></p>
    <button class="btn" type="submit">${t('m7', 'Send on WhatsApp')}<i class="tile">${ic('chat')}</i></button>
    <small data-t="m8">Opens WhatsApp with this message. Nothing is saved on this site.</small>
  </form>
</section>`,
});

// ---------- treatment pages ----------
const li = (k, arr) => `<ul class="dots">${arr.map((s, i) => `<li>${ring}${t(k + i, s)}</li>`).join('')}</ul>`;
const other = (href, img, k, name, text, cls) => `<a class="card rise" href="${href}"><div class="pic ${cls}"><img src="img/${img}.webp" width="1000" height="1000" alt="" loading="lazy"></div><h3>${t(k, name)}${ic('arrow')}</h3>${t(k + 'b', text, 'p')}</a>`;
const treatment = (p) => shell({
  script: 'page.js', at: p.need, title: p.title, desc: p.desc,
  body: `<section class="intro wrap">
  <div><p class="tag">${ring}${p.role}</p><h1 data-t="${p.k}0">${p.h1}</h1></div>
  <div><p class="lead" data-t="${p.k}1">${p.lead}</p><div class="actions">${go(wa(p.msg), 'book', 'Book on WhatsApp')}${plain(TEL, 'cl2', 'Call the clinic', 'soft')}</div></div>
</section>
<section class="duo edge">${p.hero}</section>
<section class="edge"><ul class="facts four">${p.facts}</ul></section>
<section class="read wrap">
  <div class="text">${p.text}</div>
  <aside class="side"><div>
    <h3 data-t="${p.k}s">${p.side}</h3>
    <p data-t="z1">You hear what it will cost and how long it may take before you decide.</p>
    ${go('index.html?need=' + p.need + '#visit', 'n9', 'Book a visit', 'arrow')}
    <a class="chip who" href="index.html#doctor"><img src="img/face.webp" width="112" height="112" alt=""><span><b>Dr. Smriti K</b>${t('h8', 'MDS, orthodontist')}</span></a>
  </div></aside>
</section>
<section class="others wrap"><h2 class="rise" data-t="z2">Other treatments</h2><div class="cards">${p.others}</div></section>`,
});
const block = (k, h, body) => `<div class="rise">${t(k, h, 'h2')}${body}</div>`;
const O = {
  braces: other('braces.html', 'braces-0', 'y1', 'Braces', 'Brackets and a wire that work all day', 'fill'),
  aligners: other('aligners.html', 'aligner-hand', 'y2', 'Clear aligners', 'Trays you take out to eat and to brush', 'fill'),
  exam: other('services.html#general', 'checkup', 'y3', 'Examination and plan', 'Where your teeth are and where they should go', 'fill'),
  keep: other('services.html#ortho', 'keep', 'y4', 'Retainers', 'Keeps straight teeth where they are', 'sage'),
};

export const braces = treatment({
  k: 'x', need: 'braces', role: t('e3', 'By a braces specialist'), title: 'Braces in Godda | Dr. Smriti K, Smile Pleese Orthodontic Care',
  desc: 'How braces work, what happens at each visit and how to look after them. Dr. Smriti K, MDS Orthodontics, Godda. WhatsApp 62050 25187.',
  h1: 'Braces', lead: 'Brackets, one wire and small coloured rings. They stay on and work day and night, also on teeth that have a long way to go.',
  msg: 'Hello Dr. Smriti, I would like an appointment about braces.', side: 'Thinking about braces?',
  hero: `<figure class="photo"><img src="img/treating.webp" width="1200" height="1408" alt="Dr. Smriti K in a mask and gloves, treating a patient at her clinic"><figcaption data-t="xc">Dr. Smriti at work in the clinic</figcaption></figure>
  <div class="pick"><img id="braces" src="img/braces-0.webp" width="1000" height="1000" alt="Close view of brackets, wire and coloured rings on teeth"><div class="over"><b>${t('h2', 'Your braces could be')} <span id="ringname">red</span></b>${swatches}</div></div>`,
  facts: fact('layers', 'xf1', 'Fixed', 'Nothing to take out or lose') + fact('clock', 'xf2', 'Often 1 to 2 years', 'Your own estimate comes after the examination') + fact('cal', 'xf3', 'Every 4 to 8 weeks', 'The usual gap between visits') + fact('users', 'xf4', 'Any age', 'With healthy teeth and gums'),
  text: block('xa', 'How they move teeth', t('xa1', 'A bracket is glued to each tooth and a thin wire runs through all of them. The wire is made to be straight. When it is bent to reach a crooked tooth it pulls gently, all day, until the tooth has moved.', 'p'))
    + block('xb', 'What happens at your visits', li('xb', ['Your teeth are cleaned and the brackets are glued on, one tooth at a time.', 'The wire goes in and the rings hold it. You choose the colour.', 'At later visits the wire is changed or adjusted, and you can pick new rings.', 'When the teeth are in place the brackets come off and you get a retainer.']))
    + block('xd', 'Looking after them', li('xd', ['Brush after every meal, above and below the wire.', 'Leave out hard and sticky food such as whole nuts, ice and toffee.', 'If a bracket comes loose or a wire pokes, call the clinic. Do not wait for the next visit.'])),
  others: O.aligners + O.exam + O.keep,
});

export const aligners = treatment({
  k: 'w', need: 'aligners', role: t('e4', 'By an aligner expert'), title: "Clear aligners in Godda | Dr. Smriti K, Smile Pleese Orthodontic Care",
  desc: "How clear aligners work, how long to wear them and how to look after them. Dr. Smriti K, Godda's 1st clear aligner expert. WhatsApp 62050 25187.",
  h1: 'Clear aligners', lead: "Thin clear trays, changed one after another. People have to look closely to notice them. Dr. Smriti is Godda's 1st clear aligner expert.",
  msg: 'Hello Dr. Smriti, I would like an appointment about clear aligners.', side: 'Thinking about aligners?',
  hero: `<figure class="photo"><img src="img/aligner-hand.webp" width="1100" height="1144" alt="Hands putting a clear aligner over the upper teeth"><figcaption data-t="wc">In and out by hand, no tools needed</figcaption></figure>
  <div class="pick leaf"><img class="whole" src="img/fit.webp" width="1000" height="1000" alt="Clear aligner trays going onto the upper and lower teeth"></div>`,
  facts: fact('hand', 'wf1', 'Removable', 'Out for meals and brushing') + fact('clock', 'wf2', '20 to 22 hours a day', 'Less than that and teeth stop following') + fact('layers', 'wf3', 'A new tray', 'Usually every one to two weeks') + fact('smile', 'wf4', 'Hard to notice', 'Clear, with no wire'),
  text: block('wa', 'How they move teeth', t('wa1', 'Each tray is shaped a little straighter than your teeth are now. Wearing it nudges them into that shape. Then the next tray takes over, step by step, until the last one matches the plan.', 'p'))
    + block('wb', 'What happens at your visits', li('wb', ['Your teeth are examined and recorded, and the movement is planned.', 'You get your first trays and practise putting them in and taking them out.', 'Some teeth may need small tooth coloured dots so the tray can grip.', 'Check visits make sure your teeth keep up with the trays.']))
    + block('wd', 'Looking after them', li('wd', ['Take them out for food and for every drink except water.', 'Rinse them in cool water. Hot water can bend them.', 'Keep them in their case, never in a tissue. That is how most trays get lost.', 'Keep the previous tray until the dentist tells you it can go.']))
    + block('we', 'When braces are the better choice', t('we1', 'Some movements are easier to control with brackets and a wire, and aligners only work if you wear them. The examination shows which one suits your teeth.', 'p')),
  others: O.braces + O.exam + O.keep,
});

// ---------- all services ----------
// cards without a page of their own open WhatsApp with the service already named (src/common.js fills in the text)
const service = (k, img, cls, name, text, href) => `<a class="card svc rise" ${href ? `href="${href}"` : `href="${WA}" target="_blank" rel="noopener" data-about="${k}"`}><div class="pic ${cls}"><img src="img/${img}.webp" width="900" height="675" alt="" loading="lazy"></div><h3 data-t="${k}">${name}</h3>${t(k + 'b', text, 'p')}<div class="foot2">${href ? t('j1', 'Learn more') : t('j2', 'Ask or book on WhatsApp')}<i class="tile">${ic(href ? 'arrow' : 'chat')}</i></div></a>`;
export const services = shell({
  script: 'page.js', at: 'services', title: 'Dental services in Godda | Dr. Smriti K, Smile Pleese Orthodontic Care',
  desc: 'Braces, clear aligners, bite correction, X-rays, cleaning, fillings, root canal, extraction and whitening in Godda. WhatsApp 62050 25187.',
  body: `<section class="intro wrap">
  <h1 data-t="j0">Our dental services</h1>
  <div><p class="lead" data-t="j3">Straightening teeth is Dr. Smriti's speciality. The everyday things are done here too, from a first X-ray to a root canal.</p><div class="actions">${plain('#ortho', 'j4', 'Teeth and bite', 'soft')}${plain('#general', 'j5', 'General dental care', 'soft')}</div></div>
</section>
<section class="group wrap" id="ortho"><div class="head rise"><h2 data-t="j6">Straight teeth and a good bite</h2><p data-t="j7">Braces specialist and aligner expert, with an MDS in orthodontics</p></div><div class="cards">
${service('sa', 'braces-0', 'fill', 'Braces', 'Brackets, a wire and coloured rings that work day and night.', 'braces.html')}
${service('sb', 'aligner-hand', 'fill low', 'Clear aligners', 'Clear trays you take out to eat and to brush.', 'aligners.html')}
${service('sc', 'before', 'blush', 'Gaps and forward teeth', 'Closing spaces and bringing teeth that stick out back into line.')}
${service('sd', 'plan', 'soft', 'Bite correction', 'For upper and lower teeth that do not meet the way they should.')}
${service('se', 'child', 'fill', "Children's jaw growth", 'A check while the jaws are still growing, and guidance if they need it.')}
${service('sf', 'keep', 'sage', 'Retainers', 'Keeps teeth where they are once treatment is over.')}
</div></section>
<section class="group wrap" id="general"><div class="head rise"><h2 data-t="j8">General dental care</h2><p data-t="j9">For toothache, a check-up or anything in between</p></div><div class="cards">
${service('sg', 'xray', 'fill', 'Check-up and X-rays', 'Teeth, gums and bite are looked at, with an X-ray where the eye cannot see.')}
${service('sh', 'cleaning', 'fill mid', 'Cleaning', 'Takes off hard deposits and stains that brushing leaves behind.')}
${service('si', 'filling', 'fill mid', 'Fillings', 'Decay is removed and the tooth is built up again.')}
${service('sj', 'rootcanal', 'fill', 'Root canal treatment', 'The infected inside of a tooth is cleaned and sealed, so the tooth can stay.')}
${service('sk', 'extraction', 'fill', 'Tooth extraction', 'For a tooth that cannot be saved, or one that has to make room.')}
${service('sl', 'whitening', 'fill', 'Teeth whitening', 'Lightens the shade of healthy teeth. A check-up comes first.')}
</div></section>
<section class="ask edge"><div><h2 class="rise" data-t="j10">Not sure what you need?</h2><p data-t="j11">Send a photo or describe the problem. You do not have to know the name of the treatment.</p></div><div class="actions">${go(wa('Hello Dr. Smriti, I have a question about my teeth.'), 'ask', 'Ask a question')}${plain(TEL, 'cl2', 'Call the clinic', 'line')}</div></section>`,
});
