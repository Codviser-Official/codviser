import { useSyncExternalStore } from 'react';

const mobileQuery = '(max-width: 768px), (hover: none) and (pointer: coarse)';

function subscribe(onChange) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getSnapshot() {
  return window.matchMedia(mobileQuery).matches;
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
