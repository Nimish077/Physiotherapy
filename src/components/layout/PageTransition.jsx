import { motion } from 'framer-motion';
import { pageTransition } from '../../lib/motion';

export function PageTransition({ children }) {
  return (
    <motion.main
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-[70vh]"
    >
      {children}
    </motion.main>
  );
}
