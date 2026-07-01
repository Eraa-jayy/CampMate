export const viewport = {
  once: false,
  amount: 0.2,
  margin: "0px 0px -80px 0px",
};

export const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const cardHover = {
  whileHover: { y: -6, scale: 1.02, transition: { duration: 0.25 } },
};

export const scaleHover = {
  whileHover: { scale: 1.05, transition: { duration: 0.2 } },
};

export const buttonHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
};
