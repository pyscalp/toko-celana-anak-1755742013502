import { motion } from 'framer-motion';

/**
 * @typedef {Object} TeamCardProps
 * @property {string} name - Name of the team member.
 * @property {string} role - Role of the team member.
 * @property {string} description - Short description about the team member.
 * @property {string} image - Path to the team member's image.
 */

/**
 * TeamCard component for displaying individual team member information.
 * @param {TeamCardProps} props - The component props.
 */
function TeamCard({ name, role, description, image }) {
  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center"
      whileHover={{ scale: 1.03, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <img
        src={image}
        alt={name}
        className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-primary-light"
        loading="lazy"
      />
      <h3 className="text-xl font-semibold text-neutral-900 mb-1">{name}</h3>
      <p className="text-primary font-medium mb-3">{role}</p>
      <p className="text-neutral-600 text-sm">{description}</p>
    </motion.div>
  );
}

export default TeamCard;