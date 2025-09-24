import { useState, useEffect, useRef } from 'react';

export default function Counter({ target, label }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef();

  useEffect(() => {
    const ref = counterRef.current;
    if (!ref) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 2000;
          let start = null;

          const animate = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(ref); // unobserve only this element after animation starts
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(ref);

    return () => {
      if (ref) observer.unobserve(ref);
    };
  }, [target]);

  return (
    <div
      ref={counterRef}
      className="text-center p-2"
      style={{ minWidth: '100px' }}
    >
      <h4 className="fw-bold display-6 text-primary">{count.toLocaleString()}</h4>
      <p className="text-muted">{label}</p>
    </div>
  );
}
