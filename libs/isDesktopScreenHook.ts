import { useEffect, useState } from 'react';

const useIsDesktopScreen = (breakpoint = 768) => {
  const [isDesktopScreen, setIsDesktopScreen] = useState(false);

  useEffect(() => {
    // Guard for SSR
    if (typeof window === 'undefined') return;

    const checkScreenSize = () => {
      setIsDesktopScreen(window.innerWidth >= breakpoint);
    };

    // Initial check
    checkScreenSize();

    // Listen to resize
    window.addEventListener('resize', checkScreenSize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', checkScreenSize);
    };
  }, [breakpoint]);

  return isDesktopScreen;
};

export default useIsDesktopScreen;
