'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe = u => /^\s*(javascript|data|vbscript):/i.test(u) ? '#' : esc(u);
const has = v => Array.isArray(v) ? v.length > 0 : Boolean(v);
const list = (a, cls = 'chips') => has(a) ? `<ul class="${cls}">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
const field = (label, v) => has(v) ? `<h3>${label}</h3>${Array.isArray(v) ? list(v) : `<p>${esc(v)}</p>`}` : '';
const link = (url, text, cls = 'btn') => url ? `<a class="${cls}" href="${safe(url)}" target="_blank" rel="noopener">${text}</a>` : '';
const section = (id, title, body) => body ? `<section id="${id}" class="wrap reveal"><h2>${title}</h2>${body}</section>` : '';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get() { try { return localStorage.getItem('theme'); } catch { return null; } },
  set(v) { try { localStorage.setItem('theme', v); } catch { /* storage blocked */ } }
};
document.documentElement.dataset.theme = store.get() || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

const socials = c => [
  c.github && `<a class="icon" href="${safe(c.github)}" target="_blank" rel="noopener" aria-label="GitHub">GH</a>`,
  c.linkedin && `<a class="icon" href="${safe(c.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">in</a>`,
  c.email && `<a class="icon" href="mailto:${esc(c.email)}" aria-label="Email">@</a>`,
  ...(c.other || []).map(o => link(o.url, esc(o.label), 'btn soft'))
].filter(Boolean).join('');
const resumeBtn = (c, cls = 'btn') => c.resume ? `<a class="${cls}" href="${safe(c.resume)}" download>Download Résumé</a>` : '';

function render(d) {
  const me = d.identity, c = d.contact, a = d.about || {}, cap = d.capstone || {};
  const projects = d.projects || [];
  if (d.accent) document.documentElement.style.setProperty('--accent', d.accent);
  document.title = `${me.name} | ${me.role}`;

  const hero = `<div id="home" class="wrap hero">
    ${me.photo ? `<img class="photo" src="${safe(me.photo)}" alt="Portrait of ${esc(me.name)}">` : `<div class="photo avatar" aria-hidden="true">${esc(me.initials)}</div>`}
    <div>
      ${me.openToOpportunities ? `<span class="badge">Open to opportunities${me.location ? ' · ' + esc(me.location) : ''}</span>` : ''}
      <h1>${esc(me.name)}</h1>
      <p class="role"><span class="sr" aria-label="${esc(me.role)}" role="img" id="typed">${esc(me.role)}</span></p>
      <p>${esc(me.valueProposition)}</p>
      <div class="row">${projects.length ? '<a class="btn" href="#projects">View Projects</a>' : ''}${resumeBtn(c, 'btn ghost')}${socials(c)}</div>
    </div></div>
    ${has(d.highlights) ? `<div class="wrap">${list(d.highlights, 'highlights')}</div>` : ''}`;

  const domains = [...new Set(projects.map(p => p.domain).filter(Boolean))];
  const work = !projects.length ? '' : `
    <div class="tools">
      ${['All', ...domains].map((x, i) => `<button type="button" class="btn" data-filter="${esc(x)}" aria-pressed="${!i}">${esc(x)}</button>`).join('')}
      <input id="search" type="search" placeholder="Search title, stack or keyword" aria-label="Search projects">
    </div>
    <div class="grid">${projects.map((p, i) => `<article class="card" data-i="${i}">
      ${p.screenshot ? `<img src="${safe(p.screenshot)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : ''}
      <h3>${esc(p.title)}</h3>${p.domain ? `<span class="tag">${esc(p.domain)}</span>` : ''}
      ${p.problem ? `<p><strong>Problem:</strong> ${esc(p.problem)}</p>` : ''}
      ${p.solution ? `<p><strong>Solution:</strong> ${esc(p.solution)}</p>` : ''}
      ${list(p.stack)}
      <div class="row">${link(p.liveDemo, 'Live Demo')}${link(p.github, 'GitHub', 'btn dark')}<button type="button" class="btn soft" data-case="${i}">View Case Study</button></div>
    </article>`).join('')}</div><p id="none" role="status" hidden>No projects match your search.</p>`;

  const about = (a.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('') +
    field('Problem-solving approach', a.problemSolving) + field('Technical interests', a.interests) + field('Career aspiration', a.aspiration);

  const skills = has(d.skills) ? `<div class="grid">${d.skills.filter(s => has(s.items)).map(s => `<div class="card"><h3>${esc(s.category)}</h3>${list(s.items)}</div>`).join('')}</div>` : '';

  const capstone = !cap.name ? '' : `<div class="card"><h3>${esc(cap.name)}</h3>${field('Target users', cap.targetUsers)}${field('Business problem', cap.problem)}
    ${has(cap.architecture) ? `<h3>Architecture</h3>${list(cap.architecture, 'flow')}` : ''}
    ${field('Deployment', cap.deployment)}${field('Evaluation', cap.evaluation)}${field('My contribution', cap.contribution)}${field('Limitations', cap.limitations)}
    <div class="row">${link(cap.liveUrl, 'Live Demo')}${link(cap.github, 'GitHub', 'btn dark')}${link(cap.video, 'Demo Video', 'btn soft')}</div></div>`;

  const training = has(d.training) ? `<div class="timeline">${d.training.map(t => `<div><h3>${esc(t.title)}</h3><p class="muted">${[t.date, t.description].filter(Boolean).map(esc).join(' · ')}</p></div>`).join('')}</div>` : '';

  const education = has(d.education) ? `<div class="grid">${d.education.map(e => `<div class="card"><h3>${esc(e.degree)}</h3><p>${esc(e.institution)}</p><p class="muted">${[e.year, e.score].filter(Boolean).map(esc).join(' · ')}</p></div>`).join('')}</div>` : '';

  const certCards = (d.certifications || []).map(x => `<div class="card"><h3>${esc(x.name)}</h3><p class="muted">${[x.issuer, x.year].filter(Boolean).map(esc).join(' · ')}</p>${link(x.link, 'View credential', 'btn soft')}</div>`).join('');
  const certs = (certCards ? `<div class="grid">${certCards}</div>` : '') + list(d.achievements);

  const blog = has(d.blog) ? `<div class="grid">${d.blog.map(b => `<div class="card"><h3>${link(b.url, esc(b.title), '')}</h3></div>`).join('')}</div>` : '';

  const contact = !c.email ? '' : `<p>Email me at <a href="mailto:${esc(c.email)}">${esc(c.email)}</a> or use this form.</p>
    <form id="form" novalidate>
      <label>Name<input name="name" autocomplete="name" required></label>
      <label>Your email<input name="email" type="email" autocomplete="email" required></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <button class="btn">Send message</button><p id="form-msg" role="status"></p>
    </form>`;

  $('#main').innerHTML = hero + section('projects', 'Featured Projects', work) + section('about', 'About Me', about) +
    section('skills', 'Technical Skills', skills) + section('capstone', 'Flagship Capstone', capstone) +
    section('training', 'Training Journey', training) + section('education', 'Education', education) +
    section('certifications', 'Certifications', certs) + section('blog', 'Blog', blog) +
    '<section id="github" class="wrap" hidden><h2>Latest on GitHub</h2><div class="grid"></div></section>' +
    section('contact', 'Contact', contact);

  const nav = [['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['capstone', 'Capstone'], ['contact', 'Contact']]
    .filter(([id]) => document.getElementById(id));
  $('#nav').innerHTML = `<nav class="wrap bar" aria-label="Main">
    <a class="logo" href="#home" aria-label="Home">${esc(me.initials)}</a>
    <div class="links" id="links">${nav.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div>
    ${resumeBtn(c)}
    <button type="button" class="icon" id="theme" aria-label="Toggle dark or light theme">◐</button>
    <button type="button" class="icon burger" aria-label="Menu" aria-expanded="false" aria-controls="links">☰</button></nav>`;

  $('#footer').innerHTML = `<div class="wrap"><div class="row">${socials(c)}</div>
    <p>© ${new Date().getFullYear()} ${esc(me.name)}${d.lastUpdated ? ' · Last updated ' + esc(d.lastUpdated) : ''}</p></div>`;

  wire(d);
  typeRole(me.role);
  repos(c.github);
}

function wire(d) {
  const burger = $('.burger'), links = $('#links');
  const menu = open => { links.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.onclick = () => menu(!links.classList.contains('open'));
  links.onclick = e => { if (e.target.closest('a')) menu(false); };

  $('#theme').onclick = () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set(next);
  };

  let domain = 'All';
  const filter = () => {
    const q = ($('#search')?.value || '').trim().toLowerCase();
    let shown = 0;
    $$('[data-i]').forEach(card => {
      const p = d.projects[card.dataset.i];
      const ok = (domain === 'All' || p.domain === domain) &&
        [p.title, p.domain, p.problem, p.solution, ...(p.stack || []), ...(p.features || [])].join(' ').toLowerCase().includes(q);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if ($('#none')) $('#none').hidden = shown > 0;
  };
  $('#search')?.addEventListener('input', filter);
  $$('[data-filter]').forEach(b => b.onclick = () => {
    domain = b.dataset.filter;
    $$('[data-filter]').forEach(x => x.setAttribute('aria-pressed', x === b));
    filter();
  });

  const modal = $('#modal');
  let opener;
  $$('[data-case]').forEach(b => b.onclick = () => {
    const p = d.projects[b.dataset.case];
    opener = b;
    modal.innerHTML = `<h2 id="modal-title">${esc(p.title)}</h2>${field('Problem', p.problem)}${field('Solution', p.solution)}
      ${field('Key features', p.features)}${field('Tech stack', p.stack)}${field('Evaluation', p.evaluation)}
      ${field('My contribution', p.contribution)}${field('Limitations', p.limitations)}
      <div class="row">${link(p.caseStudy, 'Full write-up', 'btn soft')}<button type="button" class="btn" id="close">Close</button></div>`;
    modal.showModal();
    $('#close').onclick = () => modal.close();
  });
  modal.addEventListener('close', () => opener?.focus());
  modal.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const f = $$('a[href],button', modal), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  $('#form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target, out = $('#form-msg'), data = new FormData(form);
    const [name, email, message] = ['name', 'email', 'message'].map(k => data.get(k).trim());
    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) { out.textContent = 'Please enter your name, a valid email and a message.'; return; }
    if (d.contact.formspreeEndpoint) {
      try {
        const r = await fetch(d.contact.formspreeEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error();
        form.reset();
        out.textContent = 'Thank you. Your message was sent.';
      } catch { out.textContent = 'Sending failed. Please email me directly.'; }
    } else {
      location.href = `mailto:${d.contact.email}?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message + '\n\n' + name + ' (' + email + ')')}`;
      out.textContent = 'Your email app should open with the message ready. Press Send there.';
    }
  });

  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('#links a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('#main [id]').filter(el => $(`#links a[href="#${el.id}"]`)).forEach(el => spy.observe(el));
  const reveal = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
  }));
  $$('.reveal').forEach(el => reveal.observe(el));

  const top = $('#top');
  addEventListener('scroll', () => { top.hidden = scrollY < 500; }, { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}

function typeRole(role) {
  if (reduced) return;
  const el = $('#typed');
  let i = 0;
  el.textContent = '';
  const step = () => { el.textContent = role.slice(0, ++i); if (i < role.length) setTimeout(step, 60); };
  step();
}

async function repos(url) {
  const user = (url || '').match(/github\.com\/([\w-]+)/)?.[1];
  if (!user) return;
  try {
    const r = await fetch(`https://api.github.com/users/${user}/repos?sort=updated&per_page=6`);
    if (!r.ok) return;
    const data = (await r.json()).filter(x => !x.fork);
    if (!data.length) return;
    $('#github .grid').innerHTML = data.map(x => `<div class="card"><h3>${link(x.html_url, esc(x.name), '')}</h3>
      <p>${esc(x.description || '')}</p><p class="muted">${x.language ? esc(x.language) + ' · ' : ''}★ ${Number(x.stargazers_count)}</p></div>`).join('');
    $('#github').hidden = false;
  } catch { /* keep hidden */ }
}

fetch('data/portfolio.json')
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(d => { render(d); if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); })
  .catch(err => {
    console.error(err);
    $('#main').innerHTML = '<p class="wrap" role="alert">Sorry, the portfolio content could not be loaded. If you opened this file directly, run it through a local server. Otherwise check data/portfolio.json for errors.</p>';
  });
