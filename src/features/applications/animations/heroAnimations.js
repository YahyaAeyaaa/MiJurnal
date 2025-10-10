// Hero section animation presets
export const heroAnimations = {
  container: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.8 }
  },
  text: {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.8, delay: 0.3 }
  },
  image: {
    initial: { opacity: 0, x: 50, scale: 0.8 },
    animate: { opacity: 1, x: 0, scale: 1 },
    transition: { duration: 0.8, delay: 0.4 }
  },
  button: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.6 }
  }
};
