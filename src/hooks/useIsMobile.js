import { useEffect, useState } from 'react';

// Single mobile breakpoint, kept in sync with the `max-width: 960px` media
// queries in the CSS. The desktop menu needs ~920px, so below 960px (with some
// margin) every screen switches to the mobile layout.
export const MOBILE_QUERY = '(max-width: 960px)';

const matches = () =>
  typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches;

// Reactive: re-renders when the viewport crosses the breakpoint
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(matches);

  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}
