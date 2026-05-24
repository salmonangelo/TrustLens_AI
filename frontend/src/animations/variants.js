export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
}

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

export const fadeInDown = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

export const slideInLeft = {
  initial: { opacity: 0, x: -16 },
  animate: { opacity: 1, x: 0 },
}

export const scaleIn = {
  initial: { scale: 0.95, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
}

export const staggerItem = (index, step = 0.08) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: index * step },
})

export const navExpand = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: 'auto' },
}

export const scanLineSweep = {
  animate: { top: ['0%', '100%', '0%'] },
  transition: { duration: 2.5, repeat: Infinity, ease: 'linear' },
}

export const pulseRing = {
  animate: { scale: [1, 1.05, 1] },
  transition: { repeat: Infinity, duration: 2 },
}
