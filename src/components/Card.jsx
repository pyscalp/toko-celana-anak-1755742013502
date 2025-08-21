import { motion } from 'framer-motion';

/**
 * @typedef {Object} CardProps
 * @property {string} children - Content of the card.
 * @property {string} [className] - Additional CSS classes.
 * @property {boolean} [hoverEffect=true] - Whether to apply hover effects.
 */

/**
 * Reusable Card component.
 * @param {CardProps} props - The component props.
 */
function Card({ children, className = '', hoverEffect = true }) {
  const baseClasses = 'bg-white rounded-lg shadow-md p-6';
  const hoverClasses = hoverEffect ? 'transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.02]' : '';

  return (
    <motion.div
      className={`${baseClasses} ${hoverClasses} ${className}`}
      whileHover={hoverEffect ? { y: -5 } : {}}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  );
}

export default Card;