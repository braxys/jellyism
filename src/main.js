import { buttonStatusText } from './button-feedback.js';
import { initPlayground } from './playground.js';

const root = document.documentElement;
const jellyButton = document.querySelector('#jelly-button');
const demoStatus = document.querySelector('#demo-status');
const intensity = document.querySelector('#intensity');
const intensityValue = document.querySelector('#intensity-value');
const reducedMotion = document.querySelector('#reduced-motion');
const motionDescription = document.querySelector('#motion-description');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const jellyCard = document.querySelector('#jelly-card');
const jellyTextarea = document.querySelector('#jelly-textarea');
const inputCount = document.querySelector('#input-count');
const demoSwitch = document.querySelector('#demo-switch');
const demoCheckbox = document.querySelector('#demo-checkbox');
const switchStatus = document.querySelector('#switch-status');
const checkboxStatus = document.querySelector('#checkbox-status');
const tabs = [...document.querySelectorAll('#tabs-demo .jelly-tab')];
const dialog = document.querySelector('#jelly-dialog');
const openDialog = document.querySelector('#open-dialog');
const closeDialog = document.querySelector('#close-dialog');
const continueDialog = document.querySelector('#dialog-continue');
const copyTokens = document.querySelector('#copy-tokens');

let isPressed = false;
let isCardPressed = false;
let activatedOnKeydown = false;

function setIntensity(value) {
  const amount = Number(value) / 100;
  const squashX = 1 + amount * 0.14;
  const squashY = 1 - amount * 0.11;

  root.style.setProperty('--squash-x', squashX.toFixed(3));
  root.style.setProperty('--squash-y', squashY.toFixed(3));
  root.style.setProperty('--squash-progress', `${value}%`);
  intensityValue.textContent = `${value}%`;
}

function setPressed(next, source = 'pointer', { announce = true } = {}) {
  if (isPressed === next) return;

  isPressed = next;
  jellyButton.classList.toggle('is-pressed', next);

  if (!announce) return;

  if (next) {
    demoStatus.textContent = buttonStatusText('press', { source });
  } else {
    demoStatus.textContent = buttonStatusText('release', {
      reduced: root.classList.contains('is-reduced-motion'),
    });
  }
}

intensity.addEventListener('input', (event) => setIntensity(event.target.value));

reducedMotion.addEventListener('change', (event) => {
  if (motionPreference.matches) return;

  root.classList.toggle('is-reduced-motion', event.target.checked);
  demoStatus.textContent = event.target.checked
    ? 'Reduced motion preview on. Press to see the alternate state.'
    : 'Press, hold, then release.';
});

jellyButton.addEventListener('pointerdown', (event) => {
  jellyButton.setPointerCapture(event.pointerId);
  setPressed(true);
});
jellyButton.addEventListener('pointerup', () => setPressed(false));
jellyButton.addEventListener('pointercancel', () => setPressed(false));
jellyButton.addEventListener('lostpointercapture', () => setPressed(false));

jellyButton.addEventListener('keydown', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  if (event.repeat) return;
  if (event.key === 'Enter') activatedOnKeydown = true;
  setPressed(true, 'keyboard');
});
jellyButton.addEventListener('keyup', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  const activated = activatedOnKeydown;
  activatedOnKeydown = false;
  setPressed(false, 'keyboard', { announce: !activated });
});
jellyButton.addEventListener('blur', () => setPressed(false));
jellyButton.addEventListener('click', () => {
  demoStatus.textContent = buttonStatusText('activate');
  jellyButton.classList.remove('is-activated');
  void jellyButton.offsetWidth;
  jellyButton.classList.add('is-activated');
  window.setTimeout(() => jellyButton.classList.remove('is-activated'), 320);
});

function setCardPressed(next) {
  if (isCardPressed === next) return;

  isCardPressed = next;
  jellyCard.classList.toggle('is-pressed', next);
}

jellyCard.addEventListener('pointerdown', (event) => {
  jellyCard.setPointerCapture(event.pointerId);
  setCardPressed(true);
});
jellyCard.addEventListener('pointerup', () => setCardPressed(false));
jellyCard.addEventListener('pointercancel', () => setCardPressed(false));
jellyCard.addEventListener('lostpointercapture', () => setCardPressed(false));
jellyCard.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') setCardPressed(true);
});
jellyCard.addEventListener('keyup', (event) => {
  if (event.key === 'Enter') setCardPressed(false);
});
jellyCard.addEventListener('blur', () => setCardPressed(false));

function updateInputCount() {
  inputCount.textContent = jellyTextarea.value.length;
}

jellyTextarea.addEventListener('input', updateInputCount);
updateInputCount();

function updateSwitchStatus() {
  if (switchStatus) {
    switchStatus.textContent = demoSwitch.checked
      ? 'Tactile feedback is enabled.'
      : 'Tactile feedback is disabled.';
  }
}

function updateCheckboxStatus() {
  if (checkboxStatus) {
    checkboxStatus.textContent = demoCheckbox.checked
      ? 'Labels will remain steady.'
      : 'Label stability preference is off.';
  }
}

demoSwitch.addEventListener('change', updateSwitchStatus);
demoCheckbox.addEventListener('change', updateCheckboxStatus);

function selectTab(nextTab) {
  tabs.forEach((tab) => {
    const selected = tab === nextTab;
    const panel = document.querySelector(`#${tab.getAttribute('aria-controls')}`);
    tab.classList.toggle('is-selected', selected);
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panel.hidden = !selected;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;

    event.preventDefault();
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? tabs.length - 1
        : (index + (event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[nextIndex].focus();
    selectTab(tabs[nextIndex]);
  });
});

openDialog.addEventListener('click', () => {
  if (typeof dialog.showModal === 'function') dialog.showModal();
});
closeDialog.addEventListener('click', () => dialog.close());
continueDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

async function copyText(text, button, label) {
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    } else {
      const copyArea = document.createElement('textarea');
      copyArea.value = text;
      copyArea.setAttribute('readonly', '');
      copyArea.style.position = 'fixed';
      copyArea.style.opacity = '0';
      document.body.append(copyArea);
      try {
        copyArea.select();
        copied = document.execCommand('copy') === true;
      } finally {
        copyArea.remove();
      }
    }
  } catch {
    copied = false;
  }

  button.textContent = copied ? 'Copied' : 'Copy failed';
  window.setTimeout(() => { button.textContent = label; }, 1600);
}

document.querySelectorAll('.recipe pre').forEach((pre) => {
  const button = document.createElement('button');
  button.className = 'copy-button recipe-copy-button';
  button.type = 'button';
  button.textContent = 'Copy code';
  button.addEventListener('click', () => copyText(pre.textContent, button, 'Copy code'));
  pre.parentElement.classList.add('recipe-code');
  pre.parentElement.insertBefore(button, pre);
});

const tokenText = `--jelly-canvas: #170F2E;
--jelly-surface: #2A1D52;
--jelly-surface-quiet: #21163F;
--jelly-ink: #FFF6FF;
--jelly-ink-muted: #CBBDEE;
--jelly-lime: #B4F03C;
--jelly-pink: #FF4FA8;
--jelly-cyan: #3EE0FF;
--jelly-rim: #4A3A80;
--jelly-grape: #9B7BFF;`;

copyTokens.addEventListener('click', () => copyText(tokenText, copyTokens, 'Copy tokens'));

setIntensity(intensity.value);

function applyMotionPreference() {
  const systemReducedMotion = motionPreference.matches;

  if (systemReducedMotion) {
    reducedMotion.checked = true;
    reducedMotion.disabled = true;
    root.classList.add('is-reduced-motion');
    motionDescription.textContent = 'Enabled by your system preference; it cannot be turned off here.';
    demoStatus.textContent = 'Reduced motion is on from your system preference.';
    return;
  }

  reducedMotion.disabled = false;
  root.classList.toggle('is-reduced-motion', reducedMotion.checked);
  motionDescription.textContent = 'Use a clear state change without squash.';
  demoStatus.textContent = reducedMotion.checked
    ? 'Reduced motion preview on. Press to see the alternate state.'
    : 'Press, hold, then release.';
}

applyMotionPreference();

initPlayground();

function initReveals() {
  const items = [...document.querySelectorAll('.reveal')];
  if (!items.length) return;

  const reduced = motionPreference.matches || root.classList.contains('is-reduced-motion');

  if (reduced || typeof IntersectionObserver !== 'function') {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  root.classList.add('has-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );

  items.forEach((item) => observer.observe(item));
}

initReveals();

if (typeof motionPreference.addEventListener === 'function') {
  motionPreference.addEventListener('change', applyMotionPreference);
} else {
  motionPreference.addListener(applyMotionPreference);
}
