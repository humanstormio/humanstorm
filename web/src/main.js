// Raw Vanilla JavaScript for Emmanuel Cephas, Jr. · Human Storm LLC
// Zero TypeScript, zero framework dependencies.

/* ============================================================================
 * DEFAULT VIEW & INITIALIZATION GUIDE
 * ----------------------------------------------------------------------------
 * How default view selection works:
 *   1. HTML visibility: Set `hidden` on `<main id="founder">` and remove
 *      `hidden` from `<main id="company-view">` (or vice versa) so the
 *      intended view is visible immediately on first paint.
 *   2. JS initial state: Keep `currentView` initialized to match the default
 *      HTML view ('company' or 'founder') so toggle state starts in sync.
 *   3. Startup sync: Apply initial view state / labels on `DOMContentLoaded`
 *      at the bottom of this file rather than scattering startup calls mid-file.
 *
 * What to edit vs. leave alone later:
 *   - EDIT to change the default landing view: HTML `hidden` classes on the
 *     `<main>` elements, `currentView`, and the startup sync at the bottom.
 *   - LEAVE ALONE unless changing navigation behavior: `switchView(...)`
 *     handles interactive view switching, menu/drawer sync, and target
 *     scrolling—keep navigation side effects separated from initial load.
 * ============================================================================ */

const CONTACT_EMAIL = 'emmanuel.cephas@humanstorm.io';
const CONTACT_PHONE = '+1 (443) 768-4642';

// Direct 1-click email delivery for static hosting (GitHub Pages):
// Uses FormSubmit out of the box (no account or secret API key required; first live submission sends
// one activation link to my humanstorm.io email. You can also swap to Formspree or Web3Forms.
const BRIEF_DELIVERY = {
  // note: 87a6d9fbcaa41062de929c9ecdd42237 is a FormSubmit string associated with email I am sending to.
  endpoint: 'https://formsubmit.co/ajax/87a6d9fbcaa41062de929c9ecdd42237',
  web3formsKey: '',
};

const MOTTO_MEANINGS = [
  {
    word: 'Change',
    meaning: 'Reframe the problem outside the representation where it appears unsolvable.',
  },
  {
    word: 'Freedom',
    meaning: 'Establish room to maneuver unclouded by the old constraints.',
  },
  {
    word: 'Operate',
    meaning: 'Execute inside the new form with ambition.',
  },
  {
    word: 'Return',
    meaning: 'Translate the verified answer back into the original form.',
  },
  {
    word: 'Emerge',
    meaning: 'A second shape outside the plan — named when real, silent when nothing came.',
  },
];

const ENGAGEMENT_PROMPTS = {
  'emergency-intervention': {
    title: 'Emergency Technical Intervention',
    isPilot: false,
    prompt: 'Share the immediate operational fire, timeline, and current engineering blockers:',
  },
  'protocol-design': {
    title: 'Cybersecurity, Threat Modeling & Protocol Architecture',
    isPilot: false,
    prompt: 'Outline the security boundary, breach risk, or protocol architecture goal:',
  },
  coop: {
    title: 'Continuity of Operations Planning (COOP) & Cyber-Resilience',
    isPilot: false,
    prompt: 'Describe your continuity scope, regulatory tier, or recovery-time requirements:',
  },
  'system-autopsy': {
    title: 'High-Stakes Architecture & System Autopsies',
    isPilot: false,
    prompt: 'Describe the failing system, architecture constraints, or recent incident:',
  },
  aro24: {
    title: 'ARO24 · Adaptive Reliability Oracle',
    isPilot: true,
    prompt: 'Tell me about your monitored facility, site count, or power-audit requirement:',
  },
  cdp: {
    title: 'CDP · Controlled Disclosure Protocol',
    isPilot: true,
    prompt: 'Describe the disclosure parties, compliance constraints, or selective-reveal workflow:',
  },
  'rap-battle': {
    title: 'RAP BATTLE Protocol',
    isPilot: true,
    prompt: 'Describe your bot-detection surface, verification volume, or integration target:',
  },
  'rapid-prototype': {
    title: 'Rapid Prototype & Framework Development',
    isPilot: false,
    prompt: 'Describe the concept to prove, target stack, and handoff timeline for your team:',
  },
  other: {
    title: 'General Inquiry / Custom Scope',
    isPilot: false,
    prompt: "Describe the problem, opportunity, or what you'd like to discuss:",
    modalEyebrow: 'Direct Intake · Human Storm LLC',
    modalTitle: 'Start a Conversation',
    placeholder: 'Share the high-level goal, system context, or question. Mark NDA below if sensitive.',
  },
  'executive-inquiry': {
    title: 'Tailored Résumé / Subcontracting Inquiry',
    isPilot: false,
    prompt: 'Describe the role, subcontracting vehicle, or requested CV details:',
    modalEyebrow: 'Procurement & Executive CV · Human Storm LLC',
    modalTitle: 'Request Tailored Résumé / CV',
    placeholder: 'Specify the target role, federal/prime vehicle, or formatting requirements needed for this tailored CV.',
  },
};

// ─── DOM ELEMENTS ───
const founderView = document.getElementById('founder');
const companyView = document.getElementById('company-view');
const homeButton = document.getElementById('brand-switch-btn');
const companyToFounderBtn = document.getElementById('company-to-founder-btn');
const handoffFounderBtn = document.getElementById('handoff-founder-btn');
const footerCompanyBtn = document.getElementById('footer-company-btn');
const footerFounderBtn = document.getElementById('footer-founder-btn');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileSwitchViewBtn = document.getElementById('mobile-switch-view-btn');

const companyNav = document.getElementById('company-nav');
const founderNav = document.getElementById('founder-nav');
const mobileCompanyLinks = document.getElementById('mobile-company-links');
const mobileFounderLinks = document.getElementById('mobile-founder-links');
const navToFounderBtn = document.getElementById('nav-to-founder-btn');

const brandCrumbWrap = document.getElementById('brand-crumb-wrap');
const brandSubBtn = document.getElementById('brand-sub-btn');


const founderPhoto = document.getElementById('founder-photo');
const portraitFallback = document.getElementById('portrait-fallback');

const mottoTiles = document.querySelectorAll('.motto-tile');
const mottoMeaningEls = document.querySelectorAll('.motto-meaning');

const audioToggleBtn = document.getElementById('audio-toggle-btn');
const audioBtnIcon = document.getElementById('audio-btn-icon');
const audioBtnLabel = document.getElementById('audio-btn-label');
const audioStatus = document.getElementById('audio-status');
const mantraAudio = document.getElementById('mantra-audio');
const voiceScopeWrap = document.getElementById('voice-scope-wrap');
const voiceScopeCanvas = document.getElementById('voice-scope');

const ndaToggleBtn = document.getElementById('nda-toggle-btn');
const securityNote = document.getElementById('security-note');
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyPhoneBtn = document.getElementById('copy-phone-btn');

const briefModal = document.getElementById('brief-modal');
const briefEyebrow = document.getElementById('brief-eyebrow');
const briefTitle = document.getElementById('brief-title');
const briefForm = document.getElementById('brief-form');
const briefScope = document.getElementById('brief-scope');
const pilotFeeNote = document.getElementById('pilot-fee-note');
const briefSummaryLabel = document.getElementById('brief-summary-label');
const briefSummaryInput = document.getElementById('brief-summary');
const briefHoneypot = document.getElementById('brief-hp');
const briefSubmitBtn = document.getElementById('brief-submit-btn');
const briefError = document.getElementById('brief-error');
const briefReceipt = document.getElementById('brief-receipt');
const receiptBanner = document.getElementById('receipt-banner');
const receiptRef = document.getElementById('receipt-ref');
const receiptStatusText = document.getElementById('receipt-status-text');
const receiptPacket = document.getElementById('receipt-packet');
const copyPacketBtn = document.getElementById('copy-packet-btn');
const downloadPacketBtn = document.getElementById('download-packet-btn');
const receiptDoneBtn = document.getElementById('receipt-done-btn');
const modalCopyEmailBtn = document.getElementById('modal-copy-email-btn');
const editBriefBtn = document.getElementById('edit-brief-btn');
const briefCloseBtn = document.getElementById('brief-close-btn');

const resumeModal = document.getElementById('resume-modal');
const resumeCloseBtn = document.getElementById('resume-close-btn');
const printResumeBtn = document.getElementById('print-resume-btn');
const requestCvBtn = document.getElementById('request-cv-btn');

const demoModal = document.getElementById('demo-modal');
const demoVideo = document.getElementById('demo-video');
const demoFallback = document.getElementById('demo-fallback');
const demoCloseBtn = document.getElementById('demo-close-btn');
const demoRequestPilotBtn = document.getElementById('demo-request-pilot-btn');

let currentView = 'company';
let activePacketText = '';
let activeReferenceId = '';
let isAudioPlaying = false;

document.querySelectorAll('[data-contact-email]').forEach((el) => {
  el.textContent = CONTACT_EMAIL;
  if (el.tagName === 'A') el.href = `mailto:${CONTACT_EMAIL}`;
});

// ─── PORTRAIT FALLBACK ───
if (founderPhoto && portraitFallback) {
  founderPhoto.addEventListener('error', () => {
    founderPhoto.classList.add('hidden');
    portraitFallback.classList.remove('hidden');
  });
}

// ─── VIEW SWITCHING & NAVIGATION ───
// `updateHash` defaults to true for user clicks and is set to false on initial load
// or browser Back/Forward events so we don't overwrite browser history.
function switchView(viewName, scrollTargetId, updateHash = true) {
  currentView = viewName;
  const isCompany = viewName === 'company';

  // Toggle main views
  founderView.classList.toggle('hidden', isCompany);
  companyView.classList.toggle('hidden', !isCompany);

  // Swap desktop & mobile nav links so the header always matches the active view
  if (companyNav) companyNav.classList.toggle('hidden', !isCompany);
  if (founderNav) founderNav.classList.toggle('hidden', isCompany);
  if (mobileCompanyLinks) mobileCompanyLinks.classList.toggle('hidden', !isCompany);
  if (mobileFounderLinks) mobileFounderLinks.classList.toggle('hidden', isCompany);
  if (brandCrumbWrap) brandCrumbWrap.classList.toggle('hidden', isCompany);

  if (mobileSwitchViewBtn) {
    mobileSwitchViewBtn.querySelector('span').textContent = isCompany
      ? 'View Founder Dossier'
      : 'View Human Storm Company Page';
  }

  // Sync the URL hash without causing an abrupt browser jump
  if (updateHash) {
    const newHash = scrollTargetId ? `#${scrollTargetId}` : viewName === 'founder' ? '#founder' : '';
    if (newHash) {
      history.replaceState(null, '', newHash);
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  if (scrollTargetId) {
    setTimeout(() => {
      const target = document.getElementById(scrollTargetId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// Include the new top-bar "Founder" button alongside existing Founder switchers
[companyToFounderBtn, handoffFounderBtn, footerFounderBtn, navToFounderBtn].forEach((btn) => {
  if (btn) btn.addEventListener('click', () => switchView('founder'));
});

if (footerCompanyBtn) {
  footerCompanyBtn.addEventListener('click', () => switchView('company'));
}


// Route each section button to the view specified in `data-view` (or currentView)
// and update the URL hash so section links are always shareable.
document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sectionId = btn.getAttribute('data-nav');
    const targetView = btn.getAttribute('data-view') || currentView;
    closeMobileMenu();
    switchView(targetView, sectionId);
  });
});



function closeMobileMenu() {
  if (mobileDrawer && mobileMenuBtn) {
    mobileDrawer.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
}

if (homeButton) {
  homeButton.addEventListener('click', () => {
    closeMobileMenu();
    switchView('company');
  });
}

if (brandSubBtn) {
  brandSubBtn.addEventListener('click', () => {
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}



[ footerCompanyBtn].forEach((btn) => {
  if (btn) btn.addEventListener('click', () => switchView('company'));
});

[companyToFounderBtn, handoffFounderBtn, footerFounderBtn].forEach((btn) => {
  if (btn) btn.addEventListener('click', () => switchView('founder'));
});

if (mobileMenuBtn && mobileDrawer) {
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileDrawer.classList.contains('hidden');
    mobileDrawer.classList.toggle('hidden', !isHidden);
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });
}

if (mobileSwitchViewBtn) {
  mobileSwitchViewBtn.addEventListener('click', () => {
    closeMobileMenu();
    switchView(currentView === 'founder' ? 'company' : 'founder');
  });
}

// ─── OPERATING MOTTO INTERACTION ───
function selectMotto(index) {
  mottoTiles.forEach((tile) => {
    const tileIdx = Number(tile.getAttribute('data-motto-idx'));
    tile.classList.toggle('is-active', tileIdx === index);
  });

  const item = MOTTO_MEANINGS[index];
  if (item) {
    mottoMeaningEls.forEach((el) => {
      el.innerHTML = `<span class="motto-meaning-word">${item.word}:</span> ${item.meaning}`;
    });
  }
}

mottoTiles.forEach((tile) => {
  const idx = Number(tile.getAttribute('data-motto-idx'));
  tile.addEventListener('click', () => selectMotto(idx));
  tile.addEventListener('mouseenter', () => selectMotto(idx));
});

// ─── METHOD AUDIO PLAYER & VOICE OSCILLOSCOPE ───
let audioCtx = null;
let analyserNode = null;
let mediaSource = null;
let scopeBuffer = null;
let scopeRafId = null;

function stopScopeLoop() {
  if (scopeRafId !== null) {
    cancelAnimationFrame(scopeRafId);
    scopeRafId = null;
  }
  if (voiceScopeWrap) {
    voiceScopeWrap.classList.add('hidden');
  }
}

function ensureAudioAnalyser() {
  if (!mantraAudio) return false;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
    analyserNode = audioCtx.createAnalyser();
    analyserNode.fftSize = 1024;
    analyserNode.smoothingTimeConstant = 0.82;
    scopeBuffer = new Uint8Array(analyserNode.frequencyBinCount);
    mediaSource = audioCtx.createMediaElementSource(mantraAudio);
    mediaSource.connect(analyserNode);
    analyserNode.connect(audioCtx.destination);
  }
  return true;
}

function renderVoiceScope() {
  if (!voiceScopeCanvas || !analyserNode || !scopeBuffer || !isAudioPlaying) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetWidth = Math.max(240, Math.floor(voiceScopeCanvas.clientWidth * dpr));
  const targetHeight = Math.max(48, Math.floor(voiceScopeCanvas.clientHeight * dpr));
  if (voiceScopeCanvas.width !== targetWidth || voiceScopeCanvas.height !== targetHeight) {
    voiceScopeCanvas.width = targetWidth;
    voiceScopeCanvas.height = targetHeight;
  }

  const ctx = voiceScopeCanvas.getContext('2d');
  if (!ctx) return;

  const width = voiceScopeCanvas.width;
  const height = voiceScopeCanvas.height;
  const midY = height / 2;

  ctx.clearRect(0, 0, width, height);

  // Subtle center reference hairline
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(79, 195, 247, 0.16)';
  ctx.lineWidth = Math.max(1, dpr * 0.75);
  ctx.moveTo(0, midY);
  ctx.lineTo(width, midY);
  ctx.stroke();

  analyserNode.getByteTimeDomainData(scopeBuffer);

  ctx.save();
  ctx.beginPath();
  ctx.strokeStyle = '#4fc3f7';
  ctx.lineWidth = Math.max(1.5, dpr * 1.35);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(79, 195, 247, 0.65)';
  ctx.shadowBlur = 8 * dpr;

  const sliceWidth = width / (scopeBuffer.length - 1);
  for (let i = 0; i < scopeBuffer.length; i += 1) {
    const sample = (scopeBuffer[i] - 128) / 128;
    const x = i * sliceWidth;
    const y = midY + sample * (height * 0.44);
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }
  ctx.stroke();
  ctx.restore();

  scopeRafId = requestAnimationFrame(renderVoiceScope);
}

function startVoiceScope() {
  if (!voiceScopeWrap || !voiceScopeCanvas) return;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !analyserNode) return;

  voiceScopeWrap.classList.remove('hidden');
  if (scopeRafId !== null) cancelAnimationFrame(scopeRafId);
  scopeRafId = requestAnimationFrame(renderVoiceScope);
}

function setAudioStopped() {
  isAudioPlaying = false;
  stopScopeLoop();
  if (audioBtnIcon) audioBtnIcon.textContent = '▶';
  if (audioBtnLabel) audioBtnLabel.textContent = 'Hear me say it';
  if (audioStatus) {
    audioStatus.textContent = '';
    audioStatus.classList.add('hidden');
  }
}

function stopAllAudio() {
  if (mantraAudio) {
    mantraAudio.pause();
    mantraAudio.currentTime = 0;
  }
  setAudioStopped();
}

if (mantraAudio) {
  mantraAudio.addEventListener('ended', setAudioStopped);
}

if (audioToggleBtn) {
  audioToggleBtn.addEventListener('click', async () => {
    if (isAudioPlaying) {
      stopAllAudio();
      return;
    }

    if (mantraAudio) {
      try {
        try {
          if (ensureAudioAnalyser() && audioCtx && audioCtx.state === 'suspended') {
            await audioCtx.resume();
          }
        } catch {
          // Continue audio playback even if Web Audio analyser initialization fails
        }

        await mantraAudio.play();
        isAudioPlaying = true;
        if (audioBtnIcon) audioBtnIcon.textContent = '■';
        if (audioBtnLabel) audioBtnLabel.textContent = 'Stop';
        if (audioStatus) {
          audioStatus.textContent = 'Playing founder recording';
          audioStatus.classList.remove('hidden');
        }
        startVoiceScope();
        return;
      } catch {
        stopScopeLoop();
      }
    }

    if (audioStatus) {
      audioStatus.textContent = 'Founder voice recording (mantra.mp3) pending upload.';
      audioStatus.classList.remove('hidden');
    }
  });
}

// ─── CLIPBOARD HELPERS ───
function fallbackCopyText(text) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '0';
  textarea.style.width = '1px';
  textarea.style.height = '1px';
  textarea.style.opacity = '0';
  textarea.style.fontSize = '12pt';
  document.body.appendChild(textarea);

  const selection = document.getSelection();
  const previousRange = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null;

  textarea.focus({ preventScroll: true });
  textarea.select();
  textarea.setSelectionRange(0, text.length);

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  if (previousRange && selection) {
    selection.removeAllRanges();
    selection.addRange(previousRange);
  }
  return copied;
}

async function copyWithFeedback(text, btn, defaultLabel, successLabel) {
  if (!btn || !text) return;

  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }

  if (!copied) {
    copied = fallbackCopyText(text);
  }

  if (btn._copyTimer) {
    clearTimeout(btn._copyTimer);
  }

  if (copied) {
    btn.textContent = successLabel;
    btn.classList.add('is-copied');
  } else {
    btn.textContent = 'Copy blocked';
    btn.classList.remove('is-copied');
  }

  btn._copyTimer = setTimeout(() => {
    btn.textContent = defaultLabel;
    btn.classList.remove('is-copied');
  }, 2400);
}

if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', () =>
    copyWithFeedback(CONTACT_EMAIL, copyEmailBtn, 'Copy', 'Copied')
  );
}

if (copyPhoneBtn) {
  copyPhoneBtn.addEventListener('click', () =>
    copyWithFeedback(CONTACT_PHONE, copyPhoneBtn, 'Copy', 'Copied')
  );
}

if (modalCopyEmailBtn) {
  modalCopyEmailBtn.addEventListener('click', () =>
    copyWithFeedback(CONTACT_EMAIL, modalCopyEmailBtn, 'Copy Email Address', 'Address Copied')
  );
}


if (ndaToggleBtn && securityNote) {
  ndaToggleBtn.addEventListener('click', () => {
    securityNote.classList.toggle('hidden');
  });
}

// ─── PROBLEM BRIEF MODAL ───
const DEFAULT_BRIEF_PLACEHOLDER =
  'Keep high-level here if proprietary; mark NDA below if you want mutual protections before sharing architecture specifics.';

function updateScopeUI() {
  if (!briefScope) return;
  const spec = ENGAGEMENT_PROMPTS[briefScope.value] || ENGAGEMENT_PROMPTS['emergency-intervention'];
  if (briefEyebrow) briefEyebrow.textContent = spec.modalEyebrow || 'Direct Intake · Human Storm LLC';
  if (briefTitle) briefTitle.textContent = spec.modalTitle || 'Structured Problem Brief';
  if (briefSummaryLabel) briefSummaryLabel.textContent = `${spec.prompt} *`;
  if (briefSummaryInput) briefSummaryInput.placeholder = spec.placeholder || DEFAULT_BRIEF_PLACEHOLDER;
  if (briefSubmitBtn) briefSubmitBtn.textContent = 'Send →';
  if (pilotFeeNote) pilotFeeNote.classList.toggle('hidden', !spec.isPilot);
}

function openBriefModal(engagementId) {
  closeMobileMenu();
  if (briefScope && engagementId && ENGAGEMENT_PROMPTS[engagementId]) {
    briefScope.value = engagementId;
  } else if (briefScope) {
    briefScope.value = 'emergency-intervention';
  }
  updateScopeUI();
  if (briefError) briefError.classList.add('hidden');
  if (briefForm) briefForm.classList.remove('hidden');
  if (briefReceipt) briefReceipt.classList.add('hidden');
  if (briefModal) briefModal.classList.remove('hidden');
}

function closeBriefModal() {
  if (briefModal) briefModal.classList.add('hidden');
}

document.querySelectorAll('[data-brief]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    openBriefModal(trigger.getAttribute('data-brief'));
  });
});

['header-brief-btn', 'hero-brief-btn', 'contact-brief-btn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', () => openBriefModal('emergency-intervention'));
});

if (briefScope) briefScope.addEventListener('change', updateScopeUI);
if (briefCloseBtn) briefCloseBtn.addEventListener('click', closeBriefModal);

if (briefModal) {
  briefModal.addEventListener('click', (e) => {
    if (e.target === briefModal) closeBriefModal();
  });
}

if (briefForm) {
  briefForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const senderName = document.getElementById('brief-name').value.trim();
    const org = document.getElementById('brief-org').value.trim();
    const replyEmail = document.getElementById('brief-email').value.trim();
    const phoneOrSignal = document.getElementById('brief-phone').value.trim();
    const summary = document.getElementById('brief-summary').value.trim();
    const ndaRequired = document.getElementById('brief-nda').checked;

    if (!senderName || !replyEmail || !summary) {
      briefError.textContent = 'Please provide your name, reply email, and a short problem summary.';
      briefError.classList.remove('hidden');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyEmail)) {
      briefError.textContent = 'Please enter a valid email address.';
      briefError.classList.remove('hidden');
      return;
    }

    briefError.classList.add('hidden');
    const spec = ENGAGEMENT_PROMPTS[briefScope.value] || ENGAGEMENT_PROMPTS['emergency-intervention'];
    activeReferenceId = `HS-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    activePacketText = [
      'HUMAN STORM LLC — STRUCTURED PROBLEM BRIEF',
      `Reference: ${activeReferenceId}`,
      `Date: ${new Date().toISOString()}`,
      `Scope: ${spec.title}`,
      `From: ${senderName}${org ? ` (${org})` : ''}`,
      `Reply Email: ${replyEmail}`,
      phoneOrSignal ? `Phone / Signal: ${phoneOrSignal}` : null,
      `Mutual NDA Requested Prior to Technical Specs: ${ndaRequired ? 'Yes' : 'No'}`,
      '',
      'Brief:',
      summary,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      const existing = JSON.parse(localStorage.getItem('humanstorm_briefs') || '[]');
      localStorage.setItem(
        'humanstorm_briefs',
        JSON.stringify([{ referenceId: activeReferenceId, scope: spec.title, senderName, replyEmail }, ...existing].slice(0, 10))
      );
    } catch {
      // Ignore storage errors
    }

    let delivered = false;
    let relayFailed = false;
    const endpoint = BRIEF_DELIVERY.endpoint ? BRIEF_DELIVERY.endpoint.trim() : '';

    if (briefHoneypot && briefHoneypot.value.trim()) {
      // Silent drop for automated honeypot fills
      delivered = true;
    } else if (endpoint) {
      if (briefSubmitBtn) {
        briefSubmitBtn.disabled = true;
        briefSubmitBtn.textContent = 'Sending...';
      }

      try {
        const isWeb3Forms = Boolean(BRIEF_DELIVERY.web3formsKey && BRIEF_DELIVERY.web3formsKey.trim());
        const payload = isWeb3Forms
          ? {
            access_key: BRIEF_DELIVERY.web3formsKey.trim(),
            subject: `[${activeReferenceId}] ${spec.title}`,
            from_name: senderName,
            email: replyEmail,
            organization: org || 'N/A',
            phone_or_signal: phoneOrSignal || 'N/A',
            nda_required: ndaRequired ? 'Yes' : 'No',
            message: activePacketText,
          }
          : {
            _subject: `[${activeReferenceId}] ${spec.title}`,
            _replyto: replyEmail,
            _honey: '',
            _template: 'table',
            reference_id: activeReferenceId,
            scope: spec.title,
            name: senderName,
            organization: org || 'N/A',
            email: replyEmail,
            phone_or_signal: phoneOrSignal || 'N/A',
            nda_requested: ndaRequired ? 'Yes' : 'No',
            message: activePacketText,
          };

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        let result = null;
        try {
          result = await response.json();
        } catch {
          result = null;
        }

        const explicitFalse = result && (result.success === false || result.success === 'false');
        delivered = response.ok && !explicitFalse;
        if (!delivered) relayFailed = true;
      } catch {
        relayFailed = true;
      } finally {
        if (briefSubmitBtn) {
          briefSubmitBtn.disabled = false;
          briefSubmitBtn.textContent = 'Send →';
        }
      }
    }

    if (receiptBanner) {
      receiptBanner.classList.toggle('is-sent', delivered);
    }
    if (receiptRef) {
      receiptRef.textContent = delivered
        ? `Sent · Ref ${activeReferenceId}`
        : `Direct Send Unavailable · Ref ${activeReferenceId}`;
    }
    if (receiptStatusText) {
      receiptStatusText.innerHTML = delivered
        ? `Delivered directly to <strong>${CONTACT_EMAIL}</strong>. Emmanuel reviews every brief within 72 hours.`
        : `Automatic email delivery could not complete on this network. Click <strong>Copy Brief</strong> below and email it directly to <strong>${CONTACT_EMAIL}</strong>.`;
    }
    if (copyPacketBtn && receiptDoneBtn) {
      copyPacketBtn.className = delivered ? 'btn-secondary' : 'btn-primary';
      copyPacketBtn.style.borderColor = delivered ? 'var(--accent)' : '';
      receiptDoneBtn.className = delivered ? 'btn-primary' : 'btn-secondary';
    }
    if (receiptPacket) receiptPacket.textContent = activePacketText;
    if (delivered) {
      briefForm.reset();
    }

    briefForm.classList.add('hidden');
    briefReceipt.classList.remove('hidden');
  });
}

if (copyPacketBtn) {
  copyPacketBtn.addEventListener('click', () =>
    copyWithFeedback(activePacketText, copyPacketBtn, 'Copy Brief', 'Copied')
  );
}

if (downloadPacketBtn) {
  downloadPacketBtn.addEventListener('click', () => {
    const blob = new Blob([activePacketText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeReferenceId || 'human-storm'}-brief.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

if (receiptDoneBtn) {
  receiptDoneBtn.addEventListener('click', closeBriefModal);
}

if (editBriefBtn) {
  editBriefBtn.addEventListener('click', () => {
    briefReceipt.classList.add('hidden');
    briefForm.classList.remove('hidden');
  });
}

// ─── RÉSUMÉ MODAL ───
function openResumeModal() {
  if (resumeModal) resumeModal.classList.remove('hidden');
}

function closeResumeModal() {
  if (resumeModal) resumeModal.classList.add('hidden');
}

['hero-resume-btn', 'contact-resume-btn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', openResumeModal);
});

if (resumeCloseBtn) resumeCloseBtn.addEventListener('click', closeResumeModal);
if (resumeModal) {
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });
}
if (printResumeBtn) printResumeBtn.addEventListener('click', () => window.print());
if (requestCvBtn) {
  requestCvBtn.addEventListener('click', () => {
    closeResumeModal();
    openBriefModal('executive-inquiry');
  });
}

// ─── ARO24 SELF-HOSTED BENCH DEMO MODAL ───
function showDemoFallback() {
  if (demoVideo) demoVideo.classList.add('hidden');
  if (demoFallback) demoFallback.classList.remove('hidden');
}

function openDemoModal() {
  closeMobileMenu();
  if (demoVideo && demoFallback) {
    demoVideo.classList.remove('hidden');
    demoFallback.classList.add('hidden');
    demoVideo.load();
  }
  if (demoModal) demoModal.classList.remove('hidden');
}

function closeDemoModal() {
  if (demoVideo) {
    demoVideo.pause();
    demoVideo.currentTime = 0;
  }
  if (demoModal) demoModal.classList.add('hidden');
}

document.querySelectorAll('[data-demo-open]').forEach((btn) => {
  btn.addEventListener('click', openDemoModal);
});

if (demoVideo) {
  demoVideo.addEventListener('error', showDemoFallback);
}
if (demoCloseBtn) demoCloseBtn.addEventListener('click', closeDemoModal);
if (demoModal) {
  demoModal.addEventListener('click', (e) => {
    if (e.target === demoModal) closeDemoModal();
  });
}
if (demoRequestPilotBtn) {
  demoRequestPilotBtn.addEventListener('click', () => {
    closeDemoModal();
    openBriefModal('aro24');
  });
}

// ─── ESCAPE KEY HANDLER ───
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBriefModal();
    closeResumeModal();
    closeDemoModal();
    closeMobileMenu();
  }
});

// ─── INITIALIZATION & HASH ROUTING ───
// Handles direct deep links (e.g., #founder, #available, #company-pilots) on initial
// page load and whenever the user navigates with browser Back/Forward buttons.
function handleHashRoute() {
  const hash = window.location.hash.replace('#', '');
  if (!hash) {
    switchView(currentView, null, false);
    return;
  }

  if (hash === 'founder') {
    switchView('founder', null, false);
    return;
  }

  const target = document.getElementById(hash);
  if (!target) return;

  const inFounder = founderView.contains(target);
  if (inFounder && currentView !== 'founder') {
    switchView('founder', hash, false);
  } else if (!inFounder && currentView !== 'company') {
    switchView('company', hash, false);
  }
}

window.addEventListener('hashchange', handleHashRoute);
handleHashRoute();


document.querySelectorAll('.nav-top-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const backToTopBtn = document.getElementById('back-to-top-btn');

if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    backToTopBtn.classList.toggle('hidden', window.scrollY < 500);
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

[footerCompanyBtn].forEach((btn) => {
  if (btn) btn.addEventListener('click', () => switchView('company'));
});

window.addEventListener('hashchange', handleHashRoute);
handleHashRoute();



