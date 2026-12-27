export const ACTIVATION_MESSAGE = 'Activated. This specimen has no product action.';

const PRESS_MESSAGES = {
  keyboard: 'Held with the keyboard.',
  pointer: 'Held. The surface gives under pressure.',
};

export function buttonStatusText(kind, { source = 'pointer', reduced = false } = {}) {
  if (kind === 'activate') return ACTIVATION_MESSAGE;

  if (kind === 'press') {
    return PRESS_MESSAGES[source] ?? PRESS_MESSAGES.pointer;
  }

  if (kind === 'release') {
    return reduced
      ? 'Released. Reduced motion keeps the state change clear.'
      : 'Released. The surface springs back.';
  }

  return 'Press, hold, then release.';
}
