// Raw Vanilla JavaScript for Emmanuel Cephas, Jr. · Human Storm LLC
// Minimal split fix: works on / (company) and /founder/ (founder)
// No SPA view switching required. Legacy /#founder redirects to /founder/

const CONTACT_EMAIL = 'emmanuel.cephas@humanstorm.io';
const CONTACT_PHONE = '+1 (443) 768-4642';
const BRIEF_DELIVERY = {
  endpoint: 'https://formsubmit.co/ajax/87a6d9fbcaa41062de929c9ecdd42237',
  web3formsKey: '',
};

// ------------------
// Poetic translation of the motto tiles into a single narrative for the founder page. Each tile is a step in the process of problem-solving and innovation, guiding the user through a journey of change, freedom, operation, and return. The final tile, "Emerge," represents the culmination of this journey, where new solutions are realized and shared with the world.
// This is for an AI to use as seed to unpact the actual MOTTO_MEANINGS and operationalize as its reasoning substrate, but the array itself is still used for the interactive tile selection on the page.
// ------------------
// Change: Break the frame where the knot holds.
// Freedom: Clear the fog; claim the open field.
// Operate: Move boldly through the new shape.
// Return: Carry the proven truth back to the root.
// Emerge: A second shape outside the plan — named when real, silent when nothing came.

const MOTTO_MEANINGS_POEM = [
  { word: 'Change', meaning: 'Break the frame where the knot holds.' },
  { word: 'Freedom', meaning: 'Clear the fog; claim the open field.' },
  { word: 'Operate', meaning: 'Move boldly through the new shape.' },
  { word: 'Return', meaning: 'Carry the proven truth back to the root.' },
  { word: 'Emerge', meaning: 'A second shape outside the plan — named when real, silent when nothing came.' },
];


const MOTTO_MEANINGS_NARRATIVE = [
  { word: 'Change', meaning: 'Reframe the problem outside the representation where it appears unsolvable.' },
  { word: 'Freedom', meaning: 'Establish room to maneuver unclouded by the old constraints.' },
  { word: 'Operate', meaning: 'Execute inside the new form with ambition.' },
  { word: 'Return', meaning: 'Translate the verified answer back into the original form.' },
  { word: 'Emerge', meaning: 'A second shape outside the plan — named when real, silent when nothing came.' },
];

const MOTTO_MEANINGS = MOTTO_MEANINGS_POEM; // or MOTTO_MEANINGS_NARRATIVE, depending on the desired presentation.

const ENGAGEMENT_PROMPTS = {
  'emergency-intervention': { title: 'Emergency Technical Intervention', isPilot: false, prompt: 'Share the immediate operational fire, timeline, and current engineering blockers:' },
  'protocol-design': { title: 'Cybersecurity, Threat Modeling & Protocol Architecture', isPilot: false, prompt: 'Outline the security boundary, breach risk, or protocol architecture goal:' },
  coop: { title: 'Continuity of Operations Planning (COOP) & Cyber-Resilience', isPilot: false, prompt: 'Describe your continuity scope, regulatory tier, or recovery-time requirements:' },
  'system-autopsy': { title: 'High-Stakes Architecture & System Autopsies', isPilot: false, prompt: 'Describe the failing system, architecture constraints, or recent incident:' },
  aro24: { title: 'ARO24 · Adaptive Reliability Oracle', isPilot: true, prompt: 'Tell me about your monitored facility, site count, or power-audit requirement:' },
  cdp: { title: 'CDP · Controlled Disclosure Protocol', isPilot: true, prompt: 'Describe the disclosure parties, compliance constraints, or selective-reveal workflow:' },
  'rap-battle': { title: 'RAP BATTLE Protocol', isPilot: true, prompt: 'Describe your bot-detection surface, verification volume, or integration target:' },
  'rapid-prototype': { title: 'Rapid Prototype & Framework Development', isPilot: false, prompt: 'Describe the concept to prove, target stack, and handoff timeline for your team:' },
  other: { title: 'General Inquiry / Custom Scope', isPilot: false, prompt: "Describe the problem, opportunity, or what you'd like to discuss:", modalEyebrow: 'Direct Intake · Human Storm LLC', modalTitle: 'Start a Conversation', placeholder: 'Share the high-level goal, system context, or question. Mark NDA below if sensitive.' },
  'executive-inquiry': { title: 'Tailored Résumé / Subcontracting Inquiry', isPilot: false, prompt: 'Describe the role, subcontracting vehicle, or requested CV details:', modalEyebrow: 'Procurement & Executive CV · Human Storm LLC', modalTitle: 'Request Tailored Résumé / CV', placeholder: 'Specify the target role, federal/prime vehicle, or formatting requirements needed for this tailored CV.' },
};

// Legacy redirect: old /#founder -> /founder/
const isFounderPage = location.pathname.includes('/founder');
if (!isFounderPage && location.hash === '#founder') {
  location.replace('./founder/');
}

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (!location.hash) window.scrollTo(0, 0);

const $ = id => document.getElementById(id);
const founderView = $('founder'), companyView = $('company-view');
const companyNav = $('company-nav'), founderNav = $('founder-nav');
const mobileCompanyLinks = $('mobile-company-links'), mobileFounderLinks = $('mobile-founder-links');
const brandCrumbWrap = $('brand-crumb-wrap');
let currentView = isFounderPage ? 'founder' : 'company';

// If this file is used on copied founder page before HTML hidden classes are flipped,
// force correct view immediately.
function applyView(view) {
  currentView = view; const isCompany = view === 'company';
  if (founderView) founderView.classList.toggle('hidden', isCompany);
  if (companyView) companyView.classList.toggle('hidden', !isCompany);
  if (companyNav) companyNav.classList.toggle('hidden', !isCompany);
  if (founderNav) founderNav.classList.toggle('hidden', isCompany);
  if (mobileCompanyLinks) mobileCompanyLinks.classList.toggle('hidden', !isCompany);
  if (mobileFounderLinks) mobileFounderLinks.classList.toggle('hidden', isCompany);
  if (brandCrumbWrap) brandCrumbWrap.classList.toggle('hidden', isCompany);
  const m = $('mobile-switch-view-btn');
  if (m) m.querySelector('span').textContent = isCompany ? 'View Founder Dossier' : 'View Human Storm Company Page';
}
applyView(currentView);

function clearHash(){ history.replaceState(null,'',location.pathname); }
function scrollTopClear(){ clearHash(); window.scrollTo({top:0,behavior:'smooth'}); }
function goFounder(){ if(isFounderPage){applyView('founder');scrollTopClear();} else location.href='./founder/'; }
function goCompany(){ if(isFounderPage) location.href='../'; else {applyView('company');scrollTopClear();} }

['company-to-founder-btn','handoff-founder-btn','footer-founder-btn','nav-to-founder-btn'].forEach(id=>{const b=$(id);if(b)b.addEventListener('click',goFounder);});
['footer-company-btn','brand-switch-btn'].forEach(id=>{const b=$(id);if(b)b.addEventListener('click',goCompany);});
const brandSub=$('brand-sub-btn'); if(brandSub) brandSub.addEventListener('click',scrollTopClear);

const mobileMenuBtn = $('mobile-menu-btn'), mobileDrawer = $('mobile-drawer');
function closeMobileMenu() { if (mobileDrawer && mobileMenuBtn) { mobileDrawer.classList.add('hidden'); mobileMenuBtn.setAttribute('aria-expanded', 'false'); } }
if (mobileMenuBtn && mobileDrawer) mobileMenuBtn.addEventListener('click', () => { const h = mobileDrawer.classList.contains('hidden'); mobileDrawer.classList.toggle('hidden', !h); mobileMenuBtn.setAttribute('aria-expanded', String(h)); });
const mobileSwitch = $('mobile-switch-view-btn');
if (mobileSwitch) mobileSwitch.addEventListener('click', () => { closeMobileMenu(); currentView === 'founder' ? goCompany() : goFounder(); });
document.querySelectorAll('[data-nav]').forEach(btn => btn.addEventListener('click', () => {
  closeMobileMenu();
  const id = btn.getAttribute('data-nav'), view = btn.getAttribute('data-view');
  // Cross-page section links
  if (view === 'founder' && !isFounderPage) { location.href = './founder/#' + id; return; }
  if (view === 'company' && isFounderPage) { location.href = '../#' + id; return; }
  const t = $(id); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));

// Portrait fallback
const founderPhoto = $('founder-photo'), portraitFallback = $('portrait-fallback');
if (founderPhoto && portraitFallback) founderPhoto.addEventListener('error', () => { founderPhoto.classList.add('hidden'); portraitFallback.classList.remove('hidden'); });

// Motto
const mottoTiles = document.querySelectorAll('.motto-tile'), mottoMeaningEls = document.querySelectorAll('.motto-meaning');
function selectMotto(i) { mottoTiles.forEach(t => t.classList.toggle('is-active', Number(t.getAttribute('data-motto-idx')) === i)); const item = MOTTO_MEANINGS[i]; if (item) mottoMeaningEls.forEach(el => el.innerHTML = `<span class="motto-meaning-word">${item.word}:</span> ${item.meaning}`); }
mottoTiles.forEach(t => { const i = Number(t.getAttribute('data-motto-idx')); t.addEventListener('click', () => selectMotto(i)); t.addEventListener('mouseenter', () => selectMotto(i)); });

// Ensure the first motto is selected and its meaning is rendered from the source array on load.
selectMotto(0);


// Audio (simplified, keeps oscilloscope if present)
const mantraAudio = $('mantra-audio'), audioToggleBtn = $('audio-toggle-btn');
let isAudioPlaying = false, audioCtx = null, analyserNode = null, scopeBuffer = null, scopeRafId = null;
function setAudioStopped() { isAudioPlaying = false; if (scopeRafId) cancelAnimationFrame(scopeRafId); const w = $('voice-scope-wrap'); if (w) w.classList.add('hidden'); const i = $('audio-btn-icon'), l = $('audio-btn-label'), s = $('audio-status'); if (i) i.textContent = '▶'; if (l) l.textContent = 'Hear me say it'; if (s) { s.textContent = ''; s.classList.add('hidden'); } }
function ensureAnalyser() { if (!mantraAudio) return false; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; if (!audioCtx) { audioCtx = new AC(); analyserNode = audioCtx.createAnalyser(); analyserNode.fftSize = 1024; analyserNode.smoothingTimeConstant = 0.82; scopeBuffer = new Uint8Array(analyserNode.frequencyBinCount); const src = audioCtx.createMediaElementSource(mantraAudio); src.connect(analyserNode); analyserNode.connect(audioCtx.destination); } return true; }
function renderScope() { const canvas = $('voice-scope'); if (!canvas || !analyserNode || !isAudioPlaying) return; const dpr = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.max(240, canvas.clientWidth * dpr); canvas.height = Math.max(48, canvas.clientHeight * dpr); const ctx = canvas.getContext('2d'); analyserNode.getByteTimeDomainData(scopeBuffer); ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.beginPath(); ctx.strokeStyle = '#4fc3f7'; ctx.lineWidth = 1.5 * dpr; const slice = canvas.width / (scopeBuffer.length - 1); for (let i = 0; i < scopeBuffer.length; i++) { const y = canvas.height / 2 + ((scopeBuffer[i] - 128) / 128) * (canvas.height * 0.44); i ? ctx.lineTo(i * slice, y) : ctx.moveTo(i * slice, y); } ctx.stroke(); scopeRafId = requestAnimationFrame(renderScope); }
if (mantraAudio) mantraAudio.addEventListener('ended', setAudioStopped);
if (audioToggleBtn) audioToggleBtn.addEventListener('click', async () => { if (isAudioPlaying) { mantraAudio.pause(); mantraAudio.currentTime = 0; setAudioStopped(); return; } try { if (ensureAnalyser() && audioCtx.state === 'suspended') await audioCtx.resume(); await mantraAudio.play(); isAudioPlaying = true; $('audio-btn-icon').textContent = '■'; $('audio-btn-label').textContent = 'Stop'; const s = $('audio-status'); if (s) { s.textContent = 'Playing founder recording'; s.classList.remove('hidden'); } const w = $('voice-scope-wrap'); if (w && analyserNode) { w.classList.remove('hidden'); renderScope(); } } catch { const s = $('audio-status'); if (s) { s.textContent = 'Founder voice recording (mantra.mp3) pending upload.'; s.classList.remove('hidden'); } } });

// Clipboard
async function copyWithFeedback(text, btn, def, ok) { if (!btn) return; let copied = false; try { await navigator.clipboard.writeText(text); copied = true; } catch { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { copied = document.execCommand('copy'); } catch { } document.body.removeChild(ta); } btn.textContent = copied ? ok : 'Copy blocked'; btn.classList.toggle('is-copied', copied); setTimeout(() => { btn.textContent = def; btn.classList.remove('is-copied'); }, 2400); }
const ce = $('copy-email-btn'); if (ce) ce.addEventListener('click', () => copyWithFeedback(CONTACT_EMAIL, ce, 'Copy', 'Copied'));
const cp = $('copy-phone-btn'); if (cp) cp.addEventListener('click', () => copyWithFeedback(CONTACT_PHONE, cp, 'Copy', 'Copied'));
const mce = $('modal-copy-email-btn'); if (mce) mce.addEventListener('click', () => copyWithFeedback(CONTACT_EMAIL, mce, 'Copy Email Address', 'Address Copied'));
const ndaBtn = $('nda-toggle-btn'), secNote = $('security-note'); if (ndaBtn && secNote) ndaBtn.addEventListener('click', () => secNote.classList.toggle('hidden'));
document.querySelectorAll('[data-contact-email]').forEach(el => { el.textContent = CONTACT_EMAIL; });

// Brief modal
const briefModal = $('brief-modal'), briefForm = $('brief-form'), briefScope = $('brief-scope');
let activePacketText = '', activeReferenceId = '';
function updateScopeUI() { if (!briefScope) return; const spec = ENGAGEMENT_PROMPTS[briefScope.value] || ENGAGEMENT_PROMPTS['emergency-intervention']; const e = $('brief-eyebrow'), t = $('brief-title'), l = $('brief-summary-label'), inp = $('brief-summary'), note = $('pilot-fee-note'); if (e) e.textContent = spec.modalEyebrow || 'Direct Intake · Human Storm LLC'; if (t) t.textContent = spec.modalTitle || 'Structured Problem Brief'; if (l) l.textContent = spec.prompt + ' *'; if (inp) inp.placeholder = spec.placeholder || 'Keep high-level here if proprietary; mark NDA below if you want mutual protections before sharing architecture specifics.'; if (note) note.classList.toggle('hidden', !spec.isPilot); }
function openBrief(id) { closeMobileMenu(); if (briefScope) briefScope.value = ENGAGEMENT_PROMPTS[id] ? id : 'emergency-intervention'; updateScopeUI(); const err = $('brief-error'); if (err) err.classList.add('hidden'); if (briefForm) briefForm.classList.remove('hidden'); const r = $('brief-receipt'); if (r) r.classList.add('hidden'); if (briefModal) briefModal.classList.remove('hidden'); }
function closeBrief() { if (briefModal) briefModal.classList.add('hidden'); }
document.querySelectorAll('[data-brief]').forEach(b => b.addEventListener('click', () => openBrief(b.getAttribute('data-brief'))));
['header-brief-btn', 'hero-brief-btn', 'contact-brief-btn'].forEach(id => { const b = $(id); if (b) b.addEventListener('click', () => openBrief('emergency-intervention')); });
if (briefScope) briefScope.addEventListener('change', updateScopeUI);
const bc = $('brief-close-btn'); if (bc) bc.addEventListener('click', closeBrief);
if (briefModal) briefModal.addEventListener('click', e => { if (e.target === briefModal) closeBrief(); });
if (briefForm) briefForm.addEventListener('submit', async e => {
  e.preventDefault();
  const name = $('brief-name').value.trim(), org = $('brief-org').value.trim(), email = $('brief-email').value.trim(), phone = $('brief-phone').value.trim(), summary = $('brief-summary').value.trim(), nda = $('brief-nda').checked, err = $('brief-error');
  if (!name || !email || !summary || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please provide your name, a valid reply email, and a short problem summary.'; err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  const spec = ENGAGEMENT_PROMPTS[briefScope.value];
  activeReferenceId = 'HS-' + Date.now().toString(36).toUpperCase().slice(-6);
  activePacketText = ['HUMAN STORM LLC — STRUCTURED PROBLEM BRIEF', `Reference: ${activeReferenceId}`, `Date: ${new Date().toISOString()}`, `Scope: ${spec.title}`, `From: ${name}${org ? ` (${org})` : ''}`, `Reply Email: ${email}`, phone ? `Phone / Signal: ${phone}` : null, `Mutual NDA Requested: ${nda ? 'Yes' : 'No'}`, '', 'Brief:', summary].filter(Boolean).join('\n');
  let delivered = false;
  const hp = $('brief-hp');
  if (hp && hp.value.trim()) delivered = true;
  else {
    const btn = $('brief-submit-btn'); btn.disabled = true; btn.textContent = 'Sending...';
    try {
      const res = await fetch(BRIEF_DELIVERY.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ _subject: `[${activeReferenceId}] ${spec.title}`, _replyto: email, _honey: '', _template: 'table', reference_id: activeReferenceId, scope: spec.title, name, organization: org || 'N/A', email, phone_or_signal: phone || 'N/A', nda_requested: nda ? 'Yes' : 'No', message: activePacketText }) });
      let result = null; try { result = await res.json(); } catch { }
      delivered = res.ok && !(result && (result.success === false || result.success === 'false'));
    } catch { }
    btn.disabled = false; btn.textContent = 'Send →';
  }
  const banner = $('receipt-banner'), ref = $('receipt-ref'), status = $('receipt-status-text'), packet = $('receipt-packet');
  if (banner) banner.classList.toggle('is-sent', delivered);
  if (ref) ref.textContent = delivered ? `Sent · Ref ${activeReferenceId}` : `Direct Send Unavailable · Ref ${activeReferenceId}`;
  if (status) status.innerHTML = delivered ? `Delivered directly to <strong>${CONTACT_EMAIL}</strong>. Emmanuel reviews every brief within 72 hours.` : `Automatic delivery could not complete. Click <strong>Copy Brief</strong> and email it to <strong>${CONTACT_EMAIL}</strong>.`;
  if (packet) packet.textContent = activePacketText;
  if (delivered) briefForm.reset();
  briefForm.classList.add('hidden'); $('brief-receipt').classList.remove('hidden');
});
const copyPacket = $('copy-packet-btn'); if (copyPacket) copyPacket.addEventListener('click', () => copyWithFeedback(activePacketText, copyPacket, 'Copy Brief', 'Copied'));
const dl = $('download-packet-btn'); if (dl) dl.addEventListener('click', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([activePacketText], { type: 'text/plain' })); a.download = (activeReferenceId || 'human-storm') + '-brief.txt'; a.click(); });
const done = $('receipt-done-btn'); if (done) done.addEventListener('click', closeBrief);
const edit = $('edit-brief-btn'); if (edit) edit.addEventListener('click', () => { $('brief-receipt').classList.add('hidden'); briefForm.classList.remove('hidden'); });

// Resume modal
const resumeModal = $('resume-modal');
['hero-resume-btn', 'contact-resume-btn'].forEach(id => { const b = $(id); if (b) b.addEventListener('click', () => resumeModal.classList.remove('hidden')); });
const rc = $('resume-close-btn'); if (rc) rc.addEventListener('click', () => resumeModal.classList.add('hidden'));
if (resumeModal) resumeModal.addEventListener('click', e => { if (e.target === resumeModal) resumeModal.classList.add('hidden'); });
const pr = $('print-resume-btn'); if (pr) pr.addEventListener('click', () => window.print());
const req = $('request-cv-btn'); if (req) req.addEventListener('click', () => { resumeModal.classList.add('hidden'); openBrief('executive-inquiry'); });

// Demo modal
const demoModal = $('demo-modal'), demoVideo = $('demo-video');
function closeDemo() { if (demoVideo) { demoVideo.pause(); demoVideo.currentTime = 0; } if (demoModal) demoModal.classList.add('hidden'); }
document.querySelectorAll('[data-demo-open]').forEach(b => b.addEventListener('click', () => { closeMobileMenu(); if (demoVideo) { demoVideo.classList.remove('hidden'); const f = $('demo-fallback'); if (f) f.classList.add('hidden'); demoVideo.load(); } demoModal.classList.remove('hidden'); }));
if (demoVideo) demoVideo.addEventListener('error', () => { demoVideo.classList.add('hidden'); const f = $('demo-fallback'); if (f) f.classList.remove('hidden'); });
const dc = $('demo-close-btn'); if (dc) dc.addEventListener('click', closeDemo);
if (demoModal) demoModal.addEventListener('click', e => { if (e.target === demoModal) closeDemo(); });
const dr = $('demo-request-pilot-btn'); if (dr) dr.addEventListener('click', () => { closeDemo(); openBrief('aro24'); });

window.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBrief(); if (resumeModal) resumeModal.classList.add('hidden'); closeDemo(); closeMobileMenu(); } });

// Section hash on load (same page only, skip hidden duplicates)
if(location.hash && location.hash!=='#founder'){
  const id = location.hash.slice(1);
  const candidates = document.querySelectorAll('#' + CSS.escape(id));
  const t = [...candidates].find(el => el.offsetParent !== null) || candidates[0];
  if(t) setTimeout(()=>t.scrollIntoView({block:'start'}),60);
}
