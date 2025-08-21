import { motion } from 'framer-motion';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} quote - The testimonial quote.
 * @property {string} author - Name of the author.
 * @property {string} role - Role or description of the author.
 */

/**
 * TestimonialCard component for displaying customer testimonials.
 * @param {TestimonialCardProps} props - The component props.
 */
function TestimonialCard({ quote, author, role }) {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 text-center flex flex-col justify-between h-full"
      whileHover={{ scale: 1.02, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <p className="text-neutral-700 italic mb-4">"{quote}"</p>
      <div>
        <p className="font-semibold text-primary mb-1">{author}</p>
        <p className="text-sm text-neutral-500">{role}</p>
      </div>
    </motion.div>
  );
}

export default TestimonialCard;