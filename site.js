{
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const onClaude = !!self.claude || /claude/.test(location.hostname);

/* Banner, and room for the fixed top bar when jumping to a section */
if (SITE.banner) $('banner').textContent = SITE.banner; else $('banner').remove();
const top_ = document.querySelector('header');
const room = () => { document.documentElement.style.scrollPaddingTop = (getComputedStyle(top_).position === 'sticky' ? top_.offsetHeight : 16) + 'px'; };
room(); addEventListener('resize', room); document.fonts?.ready.then(room);

/* Pages: #about shows a page; #friend shows the page that contains that section */
const views = [...document.querySelectorAll('[data-view]')];
const names = { home: 'Home', about: 'About us', program: 'Program', education: 'Educational resources', 'find-care': 'Get support', donate: 'Donate' };
let shown = false;
function route(first) {
  const id = location.hash.slice(1) || 'home', spot = $(id);
  if (id === 'main') return;
  const view = views.find(v => v.dataset.view === id) || spot?.closest('[data-view]') || (spot && views.find(v => !v.hidden && shown)) || views[0];
  shown = true;
  views.forEach(v => v.hidden = v !== view);
  document.querySelectorAll('nav a').forEach(a => a.hash === '#' + view.dataset.view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = view.dataset.view === 'home' ? 'Restore | Eating Disorder Support at Rice University' : names[view.dataset.view] + ' | Restore at Rice';
  const group = spot?.closest('details'); if (group) group.open = true;
  if (spot && spot !== view) spot.scrollIntoView(); else if (first !== true) { scrollTo(0, 0); view.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
/* Close a dropdown after choosing from it, or with Escape */
$('nav').addEventListener('click', e => { if (e.target.closest('.drop')) { document.activeElement.blur(); const d = e.target.closest('.drop'); d.style.display = 'none'; setTimeout(() => d.style.display = '', 350); } });
$('nav').addEventListener('keydown', e => { if (e.key === 'Escape') document.activeElement.blur(); });

/* "What brings you here?" */
const intro = $('answer').innerHTML;
const box = $('path'), menu = $('pathlist');
let atOpt = 0;
menu.innerHTML = SITE.paths.map((p, i) => `<li role="option" id="opt${i}" aria-selected="false">${esc(p.label)}</li>`).join('');
const opts = [...menu.children];
const mark = i => { atOpt = (i + opts.length) % opts.length; opts.forEach((o, n) => o.classList.toggle('at', n === atOpt)); box.setAttribute('aria-activedescendant', opts[atOpt].id); opts[atOpt].scrollIntoView({ block: 'nearest' }); };
const openMenu = on => { menu.hidden = !on; box.setAttribute('aria-expanded', on); if (on) { mark(Math.max(0, opts.findIndex(o => o.getAttribute('aria-selected') === 'true'))); menu.scrollIntoView({ block: 'nearest' }); } else box.removeAttribute('aria-activedescendant'); };
const choose = i => {
  const p = SITE.paths[i];
  opts.forEach((o, n) => o.setAttribute('aria-selected', n === i));
  $('pathval').textContent = p ? p.label : 'Choose what fits best';
  $('answer').innerHTML = p ? `<p>${esc(p.text)}</p><div class="l">${p.links.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div>` : intro;
  openMenu(false);
};
box.onclick = () => openMenu(menu.hidden);
menu.onclick = e => { const i = opts.indexOf(e.target.closest('li')); if (i >= 0) { choose(i); box.focus(); } };
menu.onmousemove = e => { const i = opts.indexOf(e.target.closest('li')); if (i >= 0 && i !== atOpt) mark(i); };
box.onkeydown = e => {
  const open = !menu.hidden, k = e.key;
  if (k === 'Escape' || k === 'Tab') { openMenu(false); return; }
  if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(k)) { e.preventDefault(); openMenu(true); return; }
  if (!open) return;
  const go = { ArrowDown: atOpt + 1, ArrowUp: atOpt - 1, Home: 0, End: opts.length - 1 }[k];
  if (go !== undefined) { e.preventDefault(); mark(go); }
  if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(atOpt); }
};
document.addEventListener('click', e => { if (!e.target.closest('.pick')) openMenu(false); });

/* Back to "Choose what fits best" whenever someone leaves or returns to the landing page */
const resetPath = () => choose(-1);
addEventListener('hashchange', () => { if (views[0].hidden) resetPath(); });
addEventListener('pageshow', resetPath);
document.querySelector('.logo').addEventListener('click', resetPath);

/* Update, then a tile for each stat that has a number */
$('update').textContent = SITE.update;
$('core').innerHTML = [['Students', SITE.founders, '#team', 'Meet the team'], ['Clinicians and professionals', SITE.partners, '#our-partners', 'Meet our clinicians'], ['Helpful organizations', SITE.organizations, '#organizations', 'See these organizations']]
  .map(([t, list, to, go]) => `<div><h3>${t}</h3><ul>${list.filter(x => !x.open).map(x => `<li>${esc(x.name)}</li>`).join('')}</ul><a href="${to}">${go}</a></div>`).join('');
const counted = SITE.stats.filter(s => s.value != null);
$('stats').innerHTML = counted.map(s => `<div class="tile"><b>${esc(s.value)}</b><strong>${esc(s.label)}</strong><span>${esc(s.note)}</span></div>`).join('');
$('stats').hidden = !counted.length;

/* Calendar */
const pad = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = key(new Date()), upcoming = list => list.filter(e => (e.endDate || e.date) >= today).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
const live = !!(SITE.googleCalendarId && SITE.googleApiKey);
let allEvents = live ? [] : SITE.events, coming = upcoming(allEvents);
const clock = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + pad(m) : ''} ${h < 12 ? 'am' : 'pm'}`; };
const eventRow = (e, i) => {
  const d = day(e.date), f = o => d.toLocaleDateString('en-US', o);
  return `<div class="ev"><div class="day">${f({ month: 'short' })}<b>${d.getDate()}</b>${f({ weekday: 'short' })}</div><div><h3>${esc(e.title)}</h3><p>${[e.start ? clock(e.start) + (e.end ? ' to ' + clock(e.end) : '') : 'All day', e.place].filter(Boolean).map(esc).join(', ')}</p></div></div>`;
};
const none = '<h3>New dates are on the way</h3><p>Join the newsletter to hear when the next event is set.</p>';
const showEvents = () => {
  $('events').innerHTML = coming.slice(0, 8).map(eventRow).join('') || none;
  $('nextup').innerHTML = coming.length ? eventRow(coming[0], 0) : none;
};
showEvents();
if (live) $('events').innerHTML = $('nextup').innerHTML = '<p>Loading events…</p>';
let at = day(coming[0]?.date || today); at.setDate(1);
function month() {
  $('month').textContent = at.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const n = new Date(at.getFullYear(), at.getMonth() + 1, 0).getDate();
  $('days').innerHTML = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<small>${d}</small>`).join('') + '<i></i>'.repeat(at.getDay()) +
    Array.from({ length: n }, (_, i) => { const k = key(new Date(at.getFullYear(), at.getMonth(), i + 1)), e = allEvents.filter(x => x.date <= k && (x.endDate || x.date) >= k).map(x => x.title).join(', '); return `<span class="${e ? 'on' : ''} ${k === today ? 'today' : ''}"${e ? ` title="${esc(e)}"` : ''}>${i + 1}</span>`; }).join('');
}
$('prev').onclick = () => { at.setMonth(at.getMonth() - 1); month(); };
$('next').onclick = () => { at.setMonth(at.getMonth() + 1); month(); };
month();
if (SITE.googleCalendarId) {
  const id = encodeURIComponent(SITE.googleCalendarId);
  $('subscribe').innerHTML = `<a class="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?cid=${id}">Follow our Google Calendar</a>`;
  /* On the live site, the Google calendar shows below, where people can open an event to read its description */
  if (!onClaude) {
    const view = innerWidth < 700 ? 'AGENDA' : 'MONTH';
    $('gcal').innerHTML = `<h3>Full calendar</h3><iframe title="Restore Google Calendar" loading="lazy" src="https://calendar.google.com/calendar/embed?src=${id}&ctz=America%2FChicago&mode=${view}&showTitle=0&showPrint=0&showCalendars=0&showTz=0&color=%23487bde"></iframe>`;
  }
}

/* Pull upcoming events from Google Calendar. If that fails, point people to the calendar itself. */
async function syncGoogle() {
  const from = new Date(); from.setMonth(from.getMonth() - 3);
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE.googleCalendarId)}/events?` +
    new URLSearchParams({ key: SITE.googleApiKey, timeMin: from.toISOString(), singleEvents: true, orderBy: 'startTime', maxResults: 250, timeZone: 'America/Chicago' });
  const res = await fetch(url); if (!res.ok) throw new Error('Google Calendar answered ' + res.status);
  const houston = iso => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).map(x => [x.type, x.value])); return [`${p.year}-${p.month}-${p.day}`, `${p.hour}:${p.minute}`]; };
  allEvents = (await res.json()).items.filter(e => e.summary && e.status !== 'cancelled').map(e => {
    const base = { title: e.summary, place: e.location || '' };
    if (e.start.date) { const last = day(e.end.date); last.setDate(last.getDate() - 1); return { ...base, date: e.start.date, endDate: key(last), start: '', end: '' }; }
    const [date, start] = houston(e.start.dateTime), [endDate, end] = houston(e.end.dateTime);
    return { ...base, date, start, endDate, end };
  });
  coming = upcoming(allEvents); showEvents();
  at = day(coming[0]?.date || today); at.setDate(1); month();
}
if (live) syncGoogle().catch(e => {
  console.warn(e.message);
  $('events').innerHTML = $('nextup').innerHTML = '<p>We couldn’t load the event list. <a href="#schedule">See the full calendar</a> for dates and times.</p>';
});

/* Newsletter */
const form = $('newsform');
if (SITE.newsletterAction) { form.action = SITE.newsletterAction; form.method = 'post'; form.target = '_blank'; $('email').name = SITE.newsletterField; }
/* Everyone sees the notice first. Nothing is sent until they agree. */
let agreed = false;
const notice = on => { $('notice').hidden = !on; if (on) $('notice').focus(); };
form.onsubmit = e => {
  if (!agreed) { e.preventDefault(); $('newsmsg').textContent = ''; notice(true); return; }
  agreed = false; notice(false);
  if (onClaude) { e.preventDefault(); $('newsmsg').textContent = 'This is a preview, so your email was not sent. Sign-up works on ricerestore.org.'; return; }
  if (SITE.newsletterAction) { $('newsmsg').textContent = 'Almost done. Check the tab that just opened, then look for an email asking you to confirm.'; return; }
  e.preventDefault(); $('newsmsg').textContent = 'Sign-up isn’t open yet, so your email was not saved. Please check back soon.';
};
$('agree').onclick = () => { agreed = true; form.requestSubmit(); agreed = false; };
$('cancel').onclick = () => { notice(false); $('email').focus(); };

/* Logo */
if (SITE.logo) $('logo').innerHTML = `<img src="${esc(SITE.logo)}" alt="">`;

/* People and organizations: select a card to flip it */
const art = '<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M16 180c2-52 36-72 84-72s82 20 84 72z" fill="#487bde"/><circle cx="100" cy="66" r="42" fill="#fff"/></svg>';
const spot = '<span class="logospot">Logo</span>';
const card = (p, org) => `<button class="flip" aria-pressed="false"><span class="turn"><span class="side"><span class="face ${org ? 'org' : ''}">${p.photo || p.logo ? `<img src="${esc(p.photo || p.logo)}" alt="${org ? esc(p.name) + ' logo' : ''}">` : org ? spot : art}</span><span class="who"><b>${esc(p.name)}</b>${esc(p.role)}</span></span><span class="side back" aria-hidden="true"><b>${esc(p.name)}</b>${p.bio.map(t => `<span>${esc(t)}</span>`).join('')}</span></span></button>`;
/* A missing photo falls back to the placeholder */
addEventListener('error', e => { const f = e.target.closest?.('.face'); if (f) f.innerHTML = f.matches('.org') ? spot : art; }, true);
for (const k of ['founders', 'partners', 'organizations']) {
  const org = k === 'organizations';
  $(k).innerHTML = SITE[k].map(p => `<div>${card(p, org)}${p.url ? `<a href="${esc(p.url)}">${esc(p.linkText || 'Visit website')}</a>` : ''}</div>`).join('');
  $(k).onclick = e => {
    const b = e.target.closest('.flip'); if (!b) return;
    const on = b.getAttribute('aria-pressed') !== 'true', [front, back] = b.querySelectorAll('.side');
    b.setAttribute('aria-pressed', on); front.setAttribute('aria-hidden', on); back.setAttribute('aria-hidden', !on);
  };
}

/* Guest speakers sort themselves into upcoming and past by date */
const talk = s => `<div><b>${esc(s.name)}</b><span>${esc(s.title)}</span><span>${esc(s.topic)}</span><span style="color:var(--soft)">${s.date ? day(s.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Date to be announced'}</span></div>`;
const isPast = s => s.date && s.date < today, order = (a, b) => (a.date || '9').localeCompare(b.date || '9');
$('future').outerHTML = SITE.speakers.filter(s => !isPast(s)).sort(order).map(talk).join('') || '<div>Our first speakers will be announced soon.</div>';
$('past').outerHTML = SITE.speakers.filter(isPast).sort(order).reverse().map(talk).join('') || '<div>Speakers will be listed here after our first talks.</div>';

/* What do I say? */
const reply = i => {
  const t = SITE.friendTalk[i];
  [...$('moments').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('reply').innerHTML = `<h4>You could say</h4><p class="q">“${esc(t.say)}”</p><h4>Try to avoid</h4><p>${esc(t.avoid)}</p><h4>Why it helps</h4><p>${esc(t.why)}</p>`;
};
$('moments').innerHTML = SITE.friendTalk.map(t => `<button type="button">${esc(t.moment)}</button>`).join('');
$('moments').onclick = e => { const i = [...$('moments').children].indexOf(e.target.closest('button')); if (i >= 0) reply(i); };
reply(0);

/* Media picks, partner resources, books */
$('picks').innerHTML = SITE.media.map(m => `<a href="${esc(m.url)}"><span class="pic${m.logo ? ' mark' : ''}"${m.logo ? ` style="background:${esc(m.logo)}"` : ''}>${m.photo ? `<img src="${esc(m.photo)}" alt="" onerror="this.remove()"${m.focus ? ` style="object-position:${esc(m.focus)}"` : ''}>` : ''}</span><b>${esc(m.title)}</b><span>${esc(m.why)}</span><small>${esc(m.kind)} from ${esc(m.from)}</small></a>`).join('');
const resource = p => `<div class="res"><div><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></div><div class="links">${p.links.map(([t, u], i) => `<a${i ? '' : ' class="btn"'} href="${esc(u)}">${esc(t)}</a>`).join('')}</div></div>`;
$('presources').innerHTML = SITE.partnerResources.map(resource).join('');
$('vgroups').innerHTML = SITE.virtualGroups.map(g => resource({ ...g, text: `${g.from}. ${g.text}` })).join('');
$('shelf').innerHTML = SITE.books.map(b => `<li><b>${b.url ? `<a href="${esc(b.url)}">${esc(b.title)}</a>` : esc(b.title)}</b><span>${esc(b.author)}</span>${b.why ? `<p>${esc(b.why)}</p>` : ''}</li>`).join('');

/* Turn every card back to its front when someone leaves the page or comes back to the site */
const resetCards = () => document.querySelectorAll('.flip[aria-pressed=true]').forEach(b => {
  const [front, back] = b.querySelectorAll('.side');
  b.setAttribute('aria-pressed', false); front.setAttribute('aria-hidden', false); back.setAttribute('aria-hidden', true);
});
addEventListener('hashchange', () => { if (views.find(v => v.dataset.view === 'about').hidden) resetCards(); });
addEventListener('pageshow', resetCards);

/* Connect with us, and donate */
const ig = SITE.instagram;
$('ways').innerHTML = SITE.contacts.map(c => `<li><span>${esc(c.name)}</span><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>`).join('') +
  `<li><span>Instagram</span>${ig.url ? `<a href="${esc(ig.url)}">${esc(ig.handle || 'Follow us')}</a>` : '<span>Handle coming soon</span>'}</li>`;
$('give').href = SITE.donateUrl;
$('giveours').href = SITE.fundraiserUrl;
if (SITE.referralCode) { $('ref').hidden = false; $('ref').textContent = 'Referral code: ' + SITE.referralCode; }

route(true);
}
