import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function SectionWrapper({ id, className = '', children }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`section-padding ${className}`}
    >
      {children}
    </motion.section>
  );
}
