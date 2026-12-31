{
const $ = i => document.getElementById(i);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const onClaude = !!self.claude || /claude/.test(location.hostname);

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
  document.title = view.dataset.view === 'home' ? 'Restore at Rice' : names[view.dataset.view] + ' | Restore at Rice';
  const group = spot?.closest('details'); if (group) group.open = true;
  if (spot && spot !== view) spot.scrollIntoView(); else if (first !== true) { scrollTo(0, 0); view.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
/* Close a dropdown after choosing from it, or with Escape */
$('nav').addEventListener('click', e => { if (e.target.closest('.drop')) { document.activeElement.blur(); const d = e.target.closest('.drop'); d.style.display = 'none'; setTimeout(() => d.style.display = '', 350); } });
$('nav').addEventListener('keydown', e => { if (e.key === 'Escape') document.activeElement.blur(); });

/* "What brings you here?" */
const intro = $('answer').innerHTML;
$('path').insertAdjacentHTML('beforeend', SITE.paths.map(p => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join(''));
$('path').onchange = () => {
  const p = SITE.paths.find(x => x.id === $('path').value);
  $('answer').innerHTML = p ? `<p>${esc(p.text)}</p><div class="l">${p.links.map(([t, u]) => `<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div>` : intro;
};

/* Back to "Choose what fits best" whenever someone leaves or returns to the landing page */
const resetPath = () => { $('path').value = ''; $('answer').innerHTML = intro; };
addEventListener('hashchange', () => { if (views[0].hidden) resetPath(); });
addEventListener('pageshow', resetPath);
document.querySelector('.logo').addEventListener('click', resetPath);

/* Update, then a tile for each stat that has a number */
$('update').textContent = SITE.update;
$('core').innerHTML = [['Students', SITE.founders, '#team', 'Meet the team'], ['Clinicians and professionals', SITE.partners, '#our-partners', 'Meet our partners'], ['Partner organizations', SITE.organizations, '#organizations', 'See our partner organizations']]
  .map(([t, list, to, go]) => `<div><h3>${t}</h3><ul>${list.map(x => `<li>${esc(x.name)}</li>`).join('')}</ul><a href="${to}">${go}</a></div>`).join('');
const counted = SITE.stats.filter(s => s.value != null);
$('stats').innerHTML = counted.map(s => `<div class="tile"><b>${esc(s.value)}</b><strong>${esc(s.label)}</strong><span>${esc(s.note)}</span></div>`).join('');
$('stats').hidden = !counted.length;

/* Calendar */
const pad = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const day = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = key(new Date()), upcoming = list => list.filter(e => (e.endDate || e.date) >= today).sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
let allEvents = SITE.events, coming = upcoming(allEvents);
const clock = t => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}${m ? ':' + pad(m) : ''} ${h < 12 ? 'am' : 'pm'}`; };
const endOf = e => { if (e.end) return e.end; const [h, m] = e.start.split(':').map(Number); return h > 22 ? '23:59' : `${pad(h + 1)}:${pad(m)}`; };
const span = e => {
  const flat = d => d.replace(/-/g, ''), last = e.endDate || e.date;
  if (!e.start) { const n = day(last); n.setDate(n.getDate() + 1); return [flat(e.date), flat(key(n))]; }
  return [[e.date, e.start], [last, endOf(e)]].map(([d, t]) => `${flat(d)}T${t.replace(':', '')}00`);
};
const google = e => 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: e.title, dates: span(e).join('/'), ctz: 'America/Chicago', details: e.note, location: e.place });
const ics = e => {
  const [a, b] = span(e), k = e.start ? ';TZID=America/Chicago' : ';VALUE=DATE', t = s => String(s || '').replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
  const tz = ['BEGIN:VTIMEZONE', 'TZID:America/Chicago', 'BEGIN:DAYLIGHT', 'DTSTART:20070311T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU', 'TZOFFSETFROM:-0600', 'TZOFFSETTO:-0500', 'END:DAYLIGHT', 'BEGIN:STANDARD', 'DTSTART:20071104T020000', 'RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU', 'TZOFFSETFROM:-0500', 'TZOFFSETTO:-0600', 'END:STANDARD', 'END:VTIMEZONE'];
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Restore//Events//EN', ...tz, 'BEGIN:VEVENT', `UID:${a}-${e.title.replace(/\W+/g, '')}@restore`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART${k}:${a}`, `DTEND${k}:${b}`, `SUMMARY:${t(e.title)}`, `LOCATION:${t(e.place)}`, `DESCRIPTION:${t(e.note)}`, 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
};
const eventRow = (e, i) => {
  const d = day(e.date), f = o => d.toLocaleDateString('en-US', o);
  return `<div class="ev"><div class="day">${f({ month: 'short' })}<b>${d.getDate()}</b>${f({ weekday: 'short' })}</div><div><h3>${esc(e.title)}</h3><p>${[e.start && clock(e.start) + (e.end ? ' to ' + clock(e.end) : ''), e.place].filter(Boolean).map(esc).join(', ')}</p><p>${esc(e.note)}</p><div class="add"><a href="${esc(google(e))}" target="_blank" rel="noopener">Add to Google Calendar</a><button data-i="${i}">Add to Apple or Outlook</button></div></div></div>`;
};
const none = '<h3>New dates are on the way</h3><p>Join the newsletter to hear when the next event is set.</p>';
const showEvents = () => {
  $('events').innerHTML = coming.slice(0, 8).map(eventRow).join('') || none;
  $('nextup').innerHTML = coming.length ? eventRow(coming[0], 0) : none;
};
showEvents();
$('events').onclick = $('nextup').onclick = async ev => {
  const b = ev.target.closest('[data-i]'); if (!b) return;
  const blob = new Blob([ics(coming[b.dataset.i])], { type: 'text/calendar' });
  try {
    const dl = self.claude && await claude.use('downloads');
    if (dl) { await dl.save({ filename: 'restore-event.ics', data: blob }); return; }
    if (onClaude) throw 0;
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'restore-event.ics'; a.click();
  } catch { b.textContent = 'Download unavailable here'; }
};
let at = day(coming[0]?.date || today); at.setDate(1);
function month() {
  $('month').textContent = at.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const n = new Date(at.getFullYear(), at.getMonth() + 1, 0).getDate();
  $('days').innerHTML = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => `<small>${d}</small>`).join('') + '<i></i>'.repeat(at.getDay()) +
    Array.from({ length: n }, (_, i) => { const k = key(new Date(at.getFullYear(), at.getMonth(), i + 1)), e = allEvents.find(x => x.date === k); return `<span class="${e ? 'on' : ''} ${k === today ? 'today' : ''}"${e ? ` title="${esc(e.title)}"` : ''}>${i + 1}</span>`; }).join('');
}
$('prev').onclick = () => { at.setMonth(at.getMonth() - 1); month(); };
$('next').onclick = () => { at.setMonth(at.getMonth() + 1); month(); };
month();
if (SITE.googleCalendarId) {
  const id = encodeURIComponent(SITE.googleCalendarId);
  $('subscribe').innerHTML = `<a class="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?cid=${id}">Follow our Google Calendar</a>`;
  /* On the live site, Google's calendar takes the place of the built-in month view */
  if (!onClaude) {
    const view = innerWidth < 700 ? 'AGENDA' : 'MONTH';
    $('gcal').innerHTML = `<h3>Full calendar</h3><iframe title="Restore Google Calendar" loading="lazy" src="https://calendar.google.com/calendar/embed?src=${id}&ctz=America%2FChicago&mode=${view}&showTitle=0&showPrint=0&showCalendars=0&showTz=0&color=%23487bde"></iframe>`;
    document.querySelector('.cal').parentElement.classList.add('hasg');
  }
}

/* Pull upcoming events from Google Calendar. If that fails, the events in content.js stay in place. */
async function syncGoogle() {
  const now = new Date(), url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(SITE.googleCalendarId)}/events?` +
    new URLSearchParams({ key: SITE.googleApiKey, timeMin: now.toISOString(), singleEvents: true, orderBy: 'startTime', maxResults: 50, timeZone: 'America/Chicago' });
  const res = await fetch(url); if (!res.ok) throw new Error('Google Calendar answered ' + res.status);
  const houston = iso => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date(iso)).map(x => [x.type, x.value])); return [`${p.year}-${p.month}-${p.day}`, `${p.hour}:${p.minute}`]; };
  const plain = h => new DOMParser().parseFromString(String(h || '').replace(/<(br|\/p|\/li)[^>]*>/gi, ' '), 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
  allEvents = (await res.json()).items.filter(e => e.summary && e.status !== 'cancelled').map(e => {
    const base = { title: e.summary, place: e.location || '', note: plain(e.description) };
    if (e.start.date) { const last = day(e.end.date); last.setDate(last.getDate() - 1); return { ...base, date: e.start.date, endDate: key(last), start: '', end: '' }; }
    const [date, start] = houston(e.start.dateTime), [endDate, end] = houston(e.end.dateTime);
    return { ...base, date, start, endDate, end };
  });
  coming = upcoming(allEvents); showEvents();
  at = day(coming[0]?.date || today); at.setDate(1); month();
}
if (SITE.googleCalendarId && SITE.googleApiKey) syncGoogle().catch(e => console.warn(e.message));

/* Newsletter */
const form = $('newsform');
if (SITE.newsletterAction) { form.action = SITE.newsletterAction; form.method = 'post'; form.target = '_blank'; $('email').name = SITE.newsletterField; }
form.onsubmit = e => {
  if (SITE.newsletterAction) { $('newsmsg').textContent = 'Finish signing up in the tab that just opened.'; return; }
  e.preventDefault(); $('newsmsg').textContent = 'Sign-up isn’t open yet, so your email was not saved. Please check back soon.';
};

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

/* Media picks, partner resources, books */
$('picks').innerHTML = SITE.media.map(m => `<a href="${esc(m.url)}"><b>${esc(m.title)}</b><span>${esc(m.why)}</span><small>${esc(m.kind)} from ${esc(m.from)}</small></a>`).join('');
$('presources').innerHTML = SITE.partnerResources.map(p => `<div class="res"><div><h3>${esc(p.name)}</h3><p>${esc(p.text)}</p></div><div class="links">${p.links.map(([t, u], i) => `<a${i ? '' : ' class="btn"'} href="${esc(u)}">${esc(t)}</a>`).join('')}</div></div>`).join('');
$('shelf').innerHTML = SITE.books.map(b => `<li><b>${b.url ? `<a href="${esc(b.url)}">${esc(b.title)}</a>` : esc(b.title)}</b><span>${esc(b.author)}</span></li>`).join('');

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
if (SITE.referralCode) { $('ref').hidden = false; $('ref').textContent = 'Referral code: ' + SITE.referralCode; }

route(true);
}
