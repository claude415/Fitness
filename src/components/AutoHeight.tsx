import React, { useEffect, useRef } from 'react';

interface FullPanelProps {
  children?: React.ReactNode;
  safeOffsetBottom?: number;
  onResize?: () => void;
}

const FullPanel: React.FC<FullPanelProps> = ({
  children,
  safeOffsetBottom = 20,
  onResize,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  // simple debounce
  const debounce = (func: () => void, delay: number) => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(func, delay);
  };

  const setFullPanelHeight = (e?: Event) => {
    if (!panelRef.current) return;
    
    const elem = panelRef.current;
    const fullHeight = window.innerHeight - elem.getBoundingClientRect().top - safeOffsetBottom;
    elem.style.height = `${fullHeight}px`;

    if (e) {
      onResize?.();
    }
  };

  const handleResize = () => {
    debounce(() => setFullPanelHeight(), 1000);
  };

  useEffect(() => {
    setFullPanelHeight();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div ref={panelRef}>
      {children}
    </div>
  );
};

export default FullPanel;