import { useEffect, useRef } from 'react';
import { animateOnScroll, animateFloat, animateCounter, animateButtonHover, animateCardHover } from '../utils/animations';

export const useScrollAnimation = (options = {}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      const observer = animateOnScroll(ref.current, options);
      return () => observer.disconnect();
    }
  }, [options]);

  return ref;
};

export const useFloatAnimation = (delay = 0) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      const timer = setTimeout(() => {
        animateFloat([ref.current]);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [delay]);

  return ref;
};

export const useCounterAnimation = (target, duration = 2000) => {
  const ref = useRef(null);
  const isInView = useRef(false);

  useEffect(() => {
    if (ref.current && !isInView.current) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isInView.current) {
            animateCounter(entry.target, target, duration);
            isInView.current = true;
          }
        });
      }, { threshold: 0.5 });

      observer.observe(ref.current);
      return () => observer.disconnect();
    }
  }, [target, duration]);

  return ref;
};

export const useButtonAnimation = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      animateButtonHover(ref.current);
    }
  }, []);

  return ref;
};

export const useCardAnimation = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      animateCardHover(ref.current);
    }
  }, []);

  return ref;
};

export const useStaggeredAnimation = (elements, options = {}) => {
  const refs = useRef([]);

  useEffect(() => {
    if (refs.current.length > 0) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            import('../utils/animations').then(({ staggeredAnimation }) => {
              staggeredAnimation(refs.current, options);
            });
            observer.disconnect();
          }
        });
      }, { threshold: 0.1 });

      refs.current.forEach((ref) => {
        if (ref) observer.observe(ref);
      });

      return () => observer.disconnect();
    }
  }, [options]);

  return refs;
};
