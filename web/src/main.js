// Raw Vanilla JavaScript for Emmanuel Cephas, Jr. · Human Storm LLC
// Zero TypeScript, zero framework dependencies.

const CONTACT_EMAIL = 'emmanuel.cephas@humanstorm.io';
const CONTACT_PHONE = '+1 (443) 768-4642';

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
    meaning: 'Execute inside the new form — with ambition.',
  },
  {
    word: 'Return',
    meaning: 'Translate the verified answer back into the original form.',
  },
  {
    word: 'Emerge',
    meaning: 'Sometimes something else emerges from the process. Be ready to hold it.',
  },
];

const ENGAGEMENT_PROMPTS = {
  'system-autopsy': {
    title: 'High-Stakes Architecture & System Autopsies',
    isPilot: false,
    prompt: 'Describe the failing system, architecture constraints, or recent incident:',
  },
  coop: {
    title: 'Continuity of Operations Planning (COOP)',
    isPilot: false,
    prompt: 'Describe your continuity scope, regulatory tier, or recovery-time requirements:',
  },
  'protocol-design': {
    title: 'Complex Protocol & Cryptographic Design',
    isPilot: false,
    prompt: 'Outline the trust boundary, adversarial threat model, or protocol goal:',
  },
  'emergency-intervention': {
    title: 'Emergency Technical Intervention',
    isPilot: false,
    prompt: 'Share the immediate operational fire, timeline, and current engineering blockers:',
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
  'executive-inquiry': {
    title: 'Tailored Résumé / Subcontracting Inquiry',
    isPilot: false,
    prompt: 'Describe the role, subcontracting vehicle, or requested CV details:',
    modalEyebrow: 'Procurement & Executive CV · Human Storm LLC',
    modalTitle: 'Request Tailored Résumé / CV',
    placeholder: 'Specify the target role, federal/prime vehicle, or formatting requirements needed for this tailored CV.',
    submitLabel: 'Prepare CV Request →',
  },
};

// ─── DOM ELEMENTS ───
const founderView = document.getElementById('founder-view');
const companyView = document.getElementById('company-view');
const brandSwitchBtn = document.getElementById('brand-switch-btn');
const toCompanyBtn = document.getElementById('to-company-btn');
const companyToFounderBtn = document.getElementById('company-to-founder-btn');
const handoffFounderBtn = document.getElementById('handoff-founder-btn');
const footerCompanyBtn = document.getElementById('footer-company-btn');
const footerFounderBtn = document.getElementById('footer-founder-btn');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileSwitchViewBtn = document.getElementById('mobile-switch-view-btn');

const founderPhoto = document.getElementById('founder-photo');
const portraitFallback = document.getElementById('portrait-fallback');

const mottoTiles = document.querySelectorAll('.motto-tile');
const mottoMeaningEl = document.getElementById('motto-meaning');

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
const briefSubmitBtn = document.getElementById('brief-submit-btn');
const briefError = document.getElementById('brief-error');
const briefReceipt = document.getElementById('brief-receipt');
const receiptRef = document.getElementById('receipt-ref');
const receiptPacket = document.getElementById('receipt-packet');
const copyPacketBtn = document.getElementById('copy-packet-btn');
const downloadPacketBtn = document.getElementById('download-packet-btn');
const mailtoPacketLink = document.getElementById('mailto-packet-link');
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

let currentView = 'founder';
let activePacketText = '';
let activeReferenceId = '';
let isAudioPlaying = false;

// ─── PORTRAIT FALLBACK ───
if (founderPhoto && portraitFallback) {
  founderPhoto.addEventListener('error', () => {
    founderPhoto.classList.add('hidden');
    portraitFallback.classList.remove('hidden');
  });
}

// ─── VIEW SWITCHING & NAVIGATION ───
function switchView(viewName, scrollTargetId) {
  currentView = viewName;
  if (viewName === 'company') {
    founderView.classList.add('hidden');
    companyView.classList.remove('hidden');
    if (mobileSwitchViewBtn) {
      mobileSwitchViewBtn.querySelector('span').textContent = 'View Founder Dossier';
    }
  } else {
    companyView.classList.add('hidden');
    founderView.classList.remove('hidden');
    if (mobileSwitchViewBtn) {
      mobileSwitchViewBtn.querySelector('span').textContent = 'View Human Storm Company Page';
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

function closeMobileMenu() {
  if (mobileDrawer && mobileMenuBtn) {
    mobileDrawer.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
}

if (brandSwitchBtn) {
  brandSwitchBtn.addEventListener('click', () => {
    closeMobileMenu();
    switchView(currentView === 'founder' ? 'company' : 'founder');
  });
}

[toCompanyBtn, footerCompanyBtn].forEach((btn) => {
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

document.querySelectorAll('[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sectionId = btn.getAttribute('data-nav');
    closeMobileMenu();
    if (currentView !== 'founder') {
      switchView('founder', sectionId);
    } else if (sectionId) {
      const target = document.getElementById(sectionId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── OPERATING MOTTO INTERACTION ───
function selectMotto(index) {
  mottoTiles.forEach((tile) => {
    const tileIdx = Number(tile.getAttribute('data-motto-idx'));
    tile.classList.toggle('is-active', tileIdx === index);
  });

  const item = MOTTO_MEANINGS[index];
  if (item && mottoMeaningEl) {
    mottoMeaningEl.innerHTML = `<span class="motto-meaning-word">${item.word}:</span> ${item.meaning}`;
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
    copyWithFeedback(CONTACT_EMAIL, modalCopyEmailBtn, 'Copy Email', 'Email Copied')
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
  const spec = ENGAGEMENT_PROMPTS[briefScope.value] || ENGAGEMENT_PROMPTS['system-autopsy'];
  if (briefEyebrow) briefEyebrow.textContent = spec.modalEyebrow || 'Direct Intake · Human Storm LLC';
  if (briefTitle) briefTitle.textContent = spec.modalTitle || 'Structured Problem Brief';
  if (briefSummaryLabel) briefSummaryLabel.textContent = `${spec.prompt} *`;
  if (briefSummaryInput) briefSummaryInput.placeholder = spec.placeholder || DEFAULT_BRIEF_PLACEHOLDER;
  if (briefSubmitBtn) briefSubmitBtn.textContent = spec.submitLabel || 'Prepare Brief Packet →';
  if (pilotFeeNote) pilotFeeNote.classList.toggle('hidden', !spec.isPilot);
}

function openBriefModal(engagementId) {
  closeMobileMenu();
  if (briefScope && engagementId && ENGAGEMENT_PROMPTS[engagementId]) {
    briefScope.value = engagementId;
  } else if (briefScope) {
    briefScope.value = 'system-autopsy';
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
  if (el) el.addEventListener('click', () => openBriefModal('system-autopsy'));
});

if (briefScope) briefScope.addEventListener('change', updateScopeUI);
if (briefCloseBtn) briefCloseBtn.addEventListener('click', closeBriefModal);

if (briefModal) {
  briefModal.addEventListener('click', (e) => {
    if (e.target === briefModal) closeBriefModal();
  });
}

if (briefForm) {
  briefForm.addEventListener('submit', (e) => {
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
    const spec = ENGAGEMENT_PROMPTS[briefScope.value] || ENGAGEMENT_PROMPTS['system-autopsy'];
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

    if (receiptRef) receiptRef.textContent = `Brief Packet Ready · Ref ${activeReferenceId}`;
    if (receiptPacket) receiptPacket.textContent = activePacketText;
    if (mailtoPacketLink) {
      mailtoPacketLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `[${activeReferenceId}] ${spec.title}`
      )}&body=${encodeURIComponent(activePacketText)}`;
    }

    briefForm.classList.add('hidden');
    briefReceipt.classList.remove('hidden');
  });
}

if (copyPacketBtn) {
  copyPacketBtn.addEventListener('click', () =>
    copyWithFeedback(activePacketText, copyPacketBtn, 'Copy Brief Packet', 'Packet Copied')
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
