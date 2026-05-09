import anime from 'animejs';

export const animateOnScroll = (element, options = {}) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        anime({
          targets: entry.target,
          translateY: [50, 0],
          opacity: [0, 1],
          duration: 800,
          easing: 'easeOutQuart',
          ...options
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(element);
  return observer;
};

export const animateCounter = (element, target, duration = 2000) => {
  anime({
    targets: element,
    innerHTML: [0, target],
    duration: duration,
    round: 1,
    easing: 'easeInOutQuart'
  });
};

export const animateFloat = (elements) => {
  elements.forEach((element, index) => {
    anime({
      targets: element,
      translateY: [
        { value: -10, duration: 2000, delay: index * 200 },
        { value: 10, duration: 2000 },
        { value: -10, duration: 2000 }
      ],
      loop: true,
      easing: 'easeInOutSine'
    });
  });
};

export const animatePulse = (element) => {
  anime({
    targets: element,
    scale: [
      { value: 1.05, duration: 1000 },
      { value: 1, duration: 1000 }
    ],
    loop: true,
    easing: 'easeInOutSine'
  });
};

export const animateSlideIn = (elements, direction = 'left') => {
  const translateMap = {
    left: [-50, 0],
    right: [50, 0],
    up: [0, 50],
    down: [0, -50]
  };

  const translate = translateMap[direction] || translateMap.left;

  anime({
    targets: elements,
    translateX: translate[0] !== 0 ? translate : undefined,
    translateY: translate[0] === 0 ? translate : undefined,
    opacity: [0, 1],
    duration: 800,
    delay: anime.stagger(100),
    easing: 'easeOutQuart'
  });
};

export const animateButtonHover = (button) => {
  button.addEventListener('mouseenter', () => {
    anime({
      targets: button,
      scale: 1.05,
      duration: 300,
      easing: 'easeOutQuad'
    });
  });

  button.addEventListener('mouseleave', () => {
    anime({
      targets: button,
      scale: 1,
      duration: 300,
      easing: 'easeOutQuad'
    });
  });

  button.addEventListener('mousedown', () => {
    anime({
      targets: button,
      scale: 0.95,
      duration: 100,
      easing: 'easeOutQuad'
    });
  });

  button.addEventListener('mouseup', () => {
    anime({
      targets: button,
      scale: 1.05,
      duration: 100,
      easing: 'easeOutQuad'
    });
  });
};

export const animateCardHover = (card) => {
  card.addEventListener('mouseenter', () => {
    anime({
      targets: card,
      translateY: -5,
      duration: 300,
      easing: 'easeOutQuad'
    });
  });

  card.addEventListener('mouseleave', () => {
    anime({
      targets: card,
      translateY: 0,
      duration: 300,
      easing: 'easeOutQuad'
    });
  });
};

export const animateTextReveal = (element) => {
  anime({
    targets: element,
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 600,
    easing: 'easeOutQuart'
  });
};

export const staggeredAnimation = (elements, options = {}) => {
  anime({
    targets: elements,
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 800,
    delay: anime.stagger(100),
    easing: 'easeOutQuart',
    ...options
  });
};
