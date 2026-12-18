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

let isPressed = false;
let isCardPressed = false;

function setIntensity(value) {
  const amount = Number(value) / 100;
  const squashX = 1 + amount * 0.14;
  const squashY = 1 - amount * 0.11;

  root.style.setProperty('--squash-x', squashX.toFixed(3));
  root.style.setProperty('--squash-y', squashY.toFixed(3));
  root.style.setProperty('--squash-progress', `${value}%`);
  intensityValue.textContent = `${value}%`;
}

function setPressed(next, source = 'pointer') {
  if (isPressed === next) return;

  isPressed = next;
  jellyButton.classList.toggle('is-pressed', next);

  if (next) {
    demoStatus.textContent = source === 'keyboard' ? 'Held with the keyboard.' : 'Held. The surface gives under pressure.';
  } else {
    demoStatus.textContent = root.classList.contains('is-reduced-motion')
      ? 'Released. Reduced motion keeps the state change clear.'
      : 'Released. The surface springs back.';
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
  event.preventDefault();
  setPressed(true, 'keyboard');
});
jellyButton.addEventListener('keyup', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  event.preventDefault();
  setPressed(false, 'keyboard');
});
jellyButton.addEventListener('blur', () => setPressed(false));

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

if (typeof motionPreference.addEventListener === 'function') {
  motionPreference.addEventListener('change', applyMotionPreference);
} else {
  motionPreference.addListener(applyMotionPreference);
}
