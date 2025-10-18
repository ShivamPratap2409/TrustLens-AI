
'use client';

import { useCallback } from 'react';

export function useSmoothScroll() {
  const handleScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
        });
      }
    }
  }, []);

  return handleScroll;
}
