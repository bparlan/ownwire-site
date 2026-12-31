'use strict';
document.documentElement.classList.add('js');
// Official simple-icons paths (CC0); Nostr and Lens are drawn initials, as in the app.
const ICONS = {
    farcaster: "M18.24.24H5.76C2.5789.24 0 2.8188 0 6v12c0 3.1811 2.5789 5.76 5.76 5.76h12.48c3.1812 0 5.76-2.5789 5.76-5.76V6C24 2.8188 21.4212.24 18.24.24m.8155 17.1662v.504c.2868-.0256.5458.1905.5439.479v.5688h-5.1437v-.5688c-.0019-.2885.2576-.5047.5443-.479v-.504c0-.22.1525-.402.358-.458l-.0095-4.3645c-.1589-1.7366-1.6402-3.0979-3.4435-3.0979-1.8038 0-3.2846 1.3613-3.4435 3.0979l-.0096 4.3578c.2276.0424.5318.2083.5395.4648v.504c.2863-.0256.5457.1905.5438.479v.5688H4.3915v-.5688c-.0019-.2885.2575-.5047.5438-.479v-.504c0-.2529.2011-.4548.4536-.4724v-7.895h-.4905L4.2898 7.008l2.6405-.0005V5.0419h9.9495v1.9656h2.8219l-.6091 2.0314h-.4901v7.8949c.2519.0177.453.2195.453.4724",
    nostr: "M5 .5h14A4.5 4.5 0 0 1 23.5 5v14a4.5 4.5 0 0 1-4.5 4.5H5A4.5 4.5 0 0 1 .5 19V5A4.5 4.5 0 0 1 5 .5zM7 6v12h2.7v-7.1L14.6 18H17V6h-2.7v7.1L9.4 6z",
    lens: "M12 .5a11.5 11.5 0 1 1 0 23 11.5 11.5 0 0 1 0-23zM8.5 6v12h7.5v-2.6h-4.7V6z",
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    facebook_pages: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    mastodon: "M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z",
    threads: "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z",
    bluesky: "M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026",
};
const $ = id => document.getElementById(id);
// The page's own texts, written into it by build.py from src/texts/.
const T = JSON.parse($('t').textContent);
const fill = (text, v) => text.replace(/\{(\w)\}/g, (m, k) => v[k] ?? m);
const NAMES = {linkedin:'LinkedIn',x:'X',facebook_pages:T.fbpage,bluesky:'Bluesky',mastodon:'Mastodon',threads:'Threads',nostr:'Nostr',farcaster:'Farcaster',lens:'Lens'};
// The same limits the app uses. Farcaster counts bytes.
const LIMIT = {linkedin:3000,x:280,facebook_pages:63206,bluesky:300,mastodon:500,threads:500,nostr:1000,farcaster:320,lens:1000};
const icon = p => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="${p==='nostr'||p==='lens'?'evenodd':'nonzero'}" d="${ICONS[p]}"/></svg>`;
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const sign = n => { const t = el('span'); t.innerHTML = `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`; return t.firstChild; };
const badge = p => { const t = el('span'); t.innerHTML = icon(p); return t.firstChild; };

/* ---------- Approval demo ---------- */
{
  const FORMS = {
    short: {name:T.short, to:['x','bluesky','mastodon','threads','nostr','farcaster','lens']},
    long: {name:T.long, to:['linkedin','facebook_pages']},
  };
  const IDEAS = T.ideas;
  const WHEN = {linkedin:[1,'09:10'],x:[1,'12:30'],bluesky:[1,'18:05'],mastodon:[2,'09:20'],threads:[2,'12:45'],facebook_pages:[3,'09:15'],nostr:[3,'18:10'],farcaster:[4,'09:05'],lens:[4,'12:40']};
  const size = (p, t) => p === 'farcaster' ? new TextEncoder().encode(t).length : [...t].length;
  const fresh = i => ({i, form:'short', edit:false, posted:false, text:{short:IDEAS[i].short,long:IDEAS[i].long}, state:{short:'review',long:'approved'}});
  let s = fresh(0);

  const button = (label, cls, fn, mark) => { const b = el('button', {type:'button', className:cls}, ...(mark ? [sign(mark)] : []), label); b.onclick = fn; return b; };
  // Rebuilding the card removes the pressed button, so focus moves to the next one.
  const say = (msg, focus) => { draw(); $('live').textContent = msg; if (focus) $('card').querySelector('textarea, .ctl button')?.focus({preventScroll:true}); };

  function draw() {
    $('ideas').replaceChildren(...IDEAS.map((d, i) => { const b = button(el('span', {textContent:d.t}), '', () => { s = fresh(i); say(''); $('ideas').children[i].focus(); }); b.setAttribute('aria-pressed', i === s.i); return b; }));
    $('forms').replaceChildren(...Object.entries(FORMS).map(([k, f], n) => {
      const b = button(f.name, '', () => { s.form = k; s.edit = false; say(''); $('forms').children[n].focus(); });
      b.setAttribute('aria-pressed', k === s.form);
      if (s.state[k] !== 'review') b.append(el('i', {className: s.state[k] === 'dropped' ? 'no' : '', textContent: s.state[k] === 'dropped' ? T.dropped_s : T.approved_s}));
      return b; }));
    const f = FORMS[s.form], st = s.state[s.form], card = $('card');
    const counts = el('div', {className:'icons'});
    const count = t => counts.replaceChildren(...f.to.map(p => { const n = size(p, t), x = el('span', {title:NAMES[p]}, badge(p), `${n}/${LIMIT[p]}`); if (n > LIMIT[p]) { x.className = 'over'; x.style.color = 'var(--hot)'; } return x; }));
    count(s.text[s.form]);
    const ctl = el('div', {className:'ctl'});
    let body;
    if (s.edit) {
      body = el('textarea', {className:'body', value:s.text[s.form], ariaLabel:f.name});
      body.oninput = () => count(body.value);
      ctl.append(button(T.save, 'btn', () => {
        const t = body.value.trim();
        if (!t) { $('live').textContent = T.write; return; }
        const over = f.to.filter(p => size(p, t) > LIMIT[p]);
        if (over.length) { $('live').textContent = fill(T.over, {x:over.map(p => NAMES[p]).join(', ')}); return; }
        const revoked = st === 'approved' && t !== s.text[s.form], changed = t !== s.text[s.form];
        s.text[s.form] = t; s.edit = false; if (changed) s.state[s.form] = 'review';
        say(revoked ? T.revoked : T.saved, true);
      }), button(T.cancel, 'quiet', () => { s.edit = false; say('', true); }));
    } else {
      body = el('p', {className:'body', textContent:s.text[s.form]});
      if (s.posted) ctl.append(el('span', {className:'state' + (st === 'approved' ? '' : ' no'), textContent: st === 'approved' ? T.posted_ok : T.posted_no}), button(T.again, 'quiet', () => { s = fresh(s.i); say('', true); }));
      else if (st === 'review') ctl.append(
        button(fill(T.approve, {n:f.to.length}), 'btn', () => { s.state[s.form] = 'approved'; const n = f.to.length; const other = s.form === 'short' ? 'long' : 'short'; const next = s.state[other] === 'review'; if (next) s.form = other; say(fill(T.queued, {n}) + (next ? T['next_' + other] : ''), true); }, 'check'),
        button(T.edit, 'quiet', () => { s.edit = true; say('', true); }, 'edit'),
        button(T.drop, 'quiet', () => { s.state[s.form] = 'dropped'; say(T.dropped_say, true); }, 'drop'));
      else ctl.append(el('span', {className:'state' + (st === 'dropped' ? ' no' : ''), textContent: st === 'dropped' ? T.dropped : T.approved}),
        button(T.edit, 'quiet', () => { s.edit = true; say('', true); }, 'edit'), button(T.undo, 'quiet', () => { s.state[s.form] = 'review'; say(T.back, true); }));
    }
    card.replaceChildren(counts, body, ctl);
    const q = Object.keys(WHEN).filter(p => Object.entries(FORMS).some(([k, x]) => x.to.includes(p) && s.state[k] === 'approved'));
    $('qtitle').textContent = s.posted ? fill(T.q_posted, {n:q.length}) : q.length ? fill(T.q_in, {n:q.length}) : T.queue;
    $('queue').replaceChildren(...(q.length ? q.map(p => el('li', {title:NAMES[p]}, badge(p), s.posted ? el('span', {className:'done', textContent:T.posted}) : el('time', {textContent:`${T.days[WHEN[p][0]]} ${WHEN[p][1]}`}))) : [el('li', {className:'none', textContent:T.empty})]));
    $('skip').disabled = !q.length || s.posted || s.edit;
  }
  $('skip').onclick = () => { s.posted = true; say(T.done, true); };
  draw();
}

/* ---------- Marked claims ---------- */
{
  const flags = [...document.querySelectorAll('.flag')];
  flags.forEach(b => { b.setAttribute('aria-pressed', false); b.onclick = () => { flags.forEach(x => x.setAttribute('aria-pressed', x === b)); $('why').textContent = b.dataset.why; }; });
}

/* ---------- Sample week ---------- */
{
  const DAYS = T.days, NETS = ['linkedin','x','bluesky','mastodon','threads'], TIMES = ['09:10','12:30','15:45','18:20','20:05','21:15'];
  const week = () => {
    const n = +$('pace').value, days = DAYS.map(() => []);
    for (let k = 0; k < n; k++) NETS.forEach((p, j) => days[(Math.floor(k * 7 / n) + j) % 7].push([p, k]));
    $('paceout').textContent = fill(n === 1 ? T.pace1 : T.pace, {n, p:n * NETS.length});
    $('cal').innerHTML = days.map((d, i) => `<div><h3>${DAYS[i]}</h3>${d.map(([p, k], t) => `<p class="${['a','b','c'][k % 3]}" title="${NAMES[p]}, ${T.idea} ${k + 1}">${icon(p)}<time>${TIMES[t]}</time></p>`).join('')}</div>`).join('');
  };
  $('pace').oninput = week; week();
}

/* ---------- Plans ---------- */
{
  const PLANS = [
    {n:'Lite', m:5, y:4, l:T.plans[0]},
    {n:'Pro', m:10, y:8, l:T.plans[1]},
    {n:'Writer', m:15, y:12, l:T.plans[2]},
    {n:'Patron', m:50, y:40, l:T.plans[3]},
  ];
  let shown = 'Pro'; // On a phone one plan shows at a time.
  // Drawn once, with both prices in the same place, so nothing moves when the price changes.
  const both = (m, y) => `<span class="m">${m}</span><span class="y">${y}</span>`;
  $('plans').innerHTML = PLANS.map(p => `<div class="plan"><h3>${p.n}</h3><p class="price">${both('$' + p.m, '$' + p.y)}</p><p class="per">${both(T.per, fill(T.per_y, {y:p.y * 12}))}</p><ul>${p.l.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn line" href="#join" data-plan="${p.n}"><svg class="i" aria-hidden="true"><use href="#i-right"/></svg>${fill(T.choose, {x:p.n})}</a></div>`).join('');
  const picks = PLANS.map(p => { const b = el('button', {type:'button'}, el('span', {textContent:p.n}), el('b')); b.onclick = () => { shown = p.n; plans(); }; $('pick').append(b); return b; });
  const plans = () => {
    const y = $('bill-y').checked;
    $('plans').classList.toggle('year', y);
    PLANS.forEach((p, i) => { picks[i].lastChild.textContent = `$${y ? p.y : p.m}`; picks[i].setAttribute('aria-pressed', p.n === shown); $('plans').children[i].classList.toggle('shown', p.n === shown); });
  };
  $('bill-m').onchange = $('bill-y').onchange = plans; plans();
  $('plans').addEventListener('click', e => { const p = e.target.closest('[data-plan]')?.dataset.plan; if (p) { $('plan').value = p; $('plan').dispatchEvent(new Event('input', {bubbles:true})); } });
}

/* ---------- Early access ---------- */
// The button opens the visitor's own email app. The page itself sends and stores nothing.
{
  const mail = () => {
    const plan = $('plan'), name = plan.selectedOptions[0].textContent, billing = plan.value === 'Self-hosted' ? '' : $('bill-y').checked ? T.m_y : T.m_m;
    $('mail').href = 'mailto:hello@ownwire.app?subject=' + encodeURIComponent(fill(T.m_subject, {x:name})) + '&body=' + encodeURIComponent(fill(T.m_body, {x:name + billing}).replace(/\n/g, '\r\n'));
  };
  for (const id of ['plan', 'bill-m', 'bill-y']) $(id).addEventListener('change', mail);
  $('plan').addEventListener('input', mail); mail();
}

/* ---------- One idea, nine networks ---------- */
{
  const box = $('art'), P = Object.keys(NAMES), wide = matchMedia('(min-width:961px)');
  const draw = () => {
    const w = wide.matches, at = i => w ? 24 + i * 58 : 20 + i * 40;
    const way = i => w ? `M196 256H300V${at(i)}H392` : `M180 88V122H${at(i)}V150`;
    const ring = w ? '<circle class="ring" cx="110" cy="256" r="66" stroke-width="46"/>' : '<circle class="ring" cx="180" cy="46" r="31" stroke-width="21"/>';
    const size = w ? 34 : 22;
    box.innerHTML = `<svg viewBox="${w ? '0 0 440 512' : '0 0 360 184'}" aria-hidden="true">${P.map((p, i) => `<path class="way" d="${way(i)}"/>`).join('')}${P.map((p, i) => `<path class="run" pathLength="100" d="${way(i)}"/>`).join('')}${ring}${P.map((p, i) => `<svg class="ico" x="${w ? 404 : at(i) - 11}" y="${w ? at(i) - 17 : 158}" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill-rule="${p === 'nostr' || p === 'lens' ? 'evenodd' : 'nonzero'}" d="${ICONS[p]}"/></svg>`).join('')}</svg>`;
  };
  wide.onchange = draw; draw();
}

/* ---------- The line for the agent ---------- */
{
  const cmd = $('cmd'), label = $('copyl'), first = label.textContent, tabs = [...$('tabs').children];
  tabs.forEach(b => { b.onclick = () => { tabs.forEach(x => x.setAttribute('aria-pressed', x === b)); cmd.textContent = b.dataset.run ? `${b.dataset.run} "${cmd.dataset.prompt}"` : cmd.dataset.prompt; label.textContent = first; }; });
  const mark = n => $('copy').querySelector('use').setAttribute('href', '#i-' + n);
  let timer;
  $('copy').onclick = async () => {
    try { await navigator.clipboard.writeText(cmd.textContent); label.textContent = T.copied; mark('check'); }
    catch { getSelection().selectAllChildren(cmd); label.textContent = T.select; }
    clearTimeout(timer); timer = setTimeout(() => { label.textContent = first; mark('copy'); }, 2500);
  };
}

/* ---------- Setup demo: it plays by itself and waits where the person decides ---------- */
const playSetup = (() => {
  const log = $('log'), turn = $('turn'), meter = [...$('meter').children], calm = matchMedia('(prefers-reduced-motion:reduce)');
  let n = 0, started = false;
  const line = (who, text) => { log.append(el('p', {className:who}, who === 'ok' ? sign('check') : el('i', {ariaHidden:'true', textContent: who === 'you' ? '>' : '●'}), el('span', {textContent:text}))); log.scrollTop = log.scrollHeight; };
  const ask = (label, note, fn) => { const b = el('button', {type:'button', className:'btn', textContent:label}); b.onclick = () => { const had = document.activeElement === b; turn.replaceChildren(); fn(); if (had) { log.tabIndex = -1; log.focus({preventScroll:true}); } }; turn.replaceChildren(...(note ? [el('span', {textContent:note})] : []), b); };
  const step = () => {
    if (n >= T.term.length) { ask(T.replay, '', () => { n = 0; log.replaceChildren(); step(); }); return; }
    const [at, who, text, answer] = T.term[n++];
    meter.forEach((m, i) => m.classList.toggle('on', i <= at));
    line(who, text);
    if (answer) ask(answer, T.turn, () => { line('you', answer); setTimeout(step, calm.matches ? 0 : 700); });
    else setTimeout(step, calm.matches ? 0 : 950);
  };
  return () => { if (!started) { started = true; step(); } };
})();

/* ---------- Moving from screen to screen ---------- */
// Phones use the browser's own snapping. Wheel and trackpad are handled here, because browsers
// pull a soft swipe back to where it started and let a hard one skip a screen.
{
  const root = document.documentElement, scenes = [...document.querySelectorAll('.scene')], stops = [...scenes, $('end')];
  const next = $('next'), go = next.querySelector('.go'), calm = matchMedia('(prefers-reduced-motion:reduce)');
  const nextLabel = next.getAttribute('aria-label');
  const dots = scenes.map(s => { const a = el('a', {href:'#' + s.id, ariaLabel:s.querySelector('h1,h2').textContent}); $('rail').append(a); return a; });
  let now = 0;
  const top = s => s.getBoundingClientRect().top;
  const max = () => root.scrollHeight - innerHeight;
  // A screen is as tall as the phone without its address bar, so it can be taller than what shows right now.
  const fits = s => s.offsetHeight <= parseFloat(getComputedStyle(s).minHeight) + 2;
  const place = () => {
    now = stops.reduce((k, s, i) => top(s) <= innerHeight * .45 ? i : k, 0);
    const end = now === stops.length - 1;
    dots.forEach((d, i) => { d.classList.toggle('past', i <= now); if (i === Math.min(now, scenes.length - 1)) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    go.style.strokeDashoffset = 100 - 100 * Math.min(1, scrollY / Math.max(1, max()));
    next.classList.toggle('up', end); next.setAttribute('aria-label', end ? next.dataset.top : nextLabel);
    // Each mark takes its colour from the screen right behind it, also halfway between two screens.
    const areas = [['light', $('pricing')], ['onred', $('join')]].map(([c, s]) => [c, s.getBoundingClientRect()]);
    [...dots, next].map(n => [n, n.getBoundingClientRect()]).forEach(([n, r]) => { const y = r.top + r.height / 2; areas.forEach(([c, a]) => n.classList.toggle(c, y >= a.top && y < a.bottom)); });
  };
  const move = i => stops[Math.max(0, Math.min(stops.length - 1, i))].scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'start'});
  next.onclick = () => move(now === stops.length - 1 ? 0 : now + 1);

  // Snapping is strict only while every screen fits. Large text or a low window gets normal scrolling.
  const fit = () => { root.classList.toggle('snap', stops.every(fits)); place(); };
  const sizes = new ResizeObserver(fit); scenes.forEach(s => sizes.observe(s)); addEventListener('resize', fit); document.fonts?.ready.then(fit);
  let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; place(); }); }, {passive:true});

  // One swipe or one wheel notch is one step, soft or hard. After a swipe the trackpad keeps sending a
  // fading tail for about a second: that is not a new swipe, unless it clearly rises again.
  let sum = 0, done = false, last = 0, size = 0, low = 0, rise = 0, fall = 0, same = 0, fell = false, lock = 0, aim = 0;
  const stepBy = (t, way) => { aim = Math.max(0, Math.min(stops.length - 1, (t < lock + 400 ? aim : now) + way)); lock = t + 400; move(aim); };
  addEventListener('wheel', e => {
    if (!root.classList.contains('snap') || calm.matches || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const t = performance.now(), d = Math.abs(e.deltaY), way = Math.sign(e.deltaY);
    const quiet = t - last > 140;
    // A box with more text in it scrolls first, but only if the swipe started there.
    for (let n = e.target; n instanceof Element && n !== document.body; n = n.parentElement)
      if (n.scrollHeight > n.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(n).overflowY) && (way > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0)) { if (quiet || !done) { last = t; done = false; sum = 0; return; } }
    e.preventDefault();
    if (!d) return;
    same = d === size && (e.deltaMode || d >= 50) ? same + 1 : 0; // a mouse wheel that keeps turning
    if (d > size) { rise++; fall = 0; } else if (d < size) { fall++; rise = 0; }
    if (fall >= 3) { if (!fell) low = d; fell = true; }
    if (fell) low = Math.min(low, d);
    if (quiet || (sum && way !== Math.sign(sum)) || (fell && rise >= 2 && d > low * 1.6 + 3) || (same >= 3 && t > lock + 300)) { sum = 0; done = false; fell = false; rise = 0; }
    last = t; size = d; sum += e.deltaY;
    if (!done && (e.deltaMode || Math.abs(sum) >= 4) && t > lock) { done = true; stepBy(t, way); }
  }, {passive:false});

  const seen = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); if (x.target.id === 'agent') playSetup(); } }), {threshold:.2});
  scenes.forEach(s => seen.observe(s));
}
