import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const [lastPathname, setLastPathname] = useState(location.pathname);
  const [prevChildren, setPrevChildren] = useState(children);

  const isRouteChange = location.pathname !== lastPathname;

  // Sync prevChildren with the live children while the page is visible and not changing routes.
  // This ensures language toggles and context/prop updates are instantly reflected.
  if (visible && !isRouteChange && children !== prevChildren) {
    setPrevChildren(children);
  }

  // Detect route changes during render to instantly trigger fade-out.
  // This prevents the new route's content from flashing before the animation.
  if (isRouteChange) {
    setLastPathname(location.pathname);
    setVisible(false);
  }

  // Once the page has faded out (300ms matching the CSS transition), fade in the new page.
  useEffect(() => {
    if (!visible) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  return (
    <div className={`page-fade ${visible ? 'page-fade-in' : 'page-fade-out'}`}>
      {visible ? children : prevChildren}
    </div>
  );
}
