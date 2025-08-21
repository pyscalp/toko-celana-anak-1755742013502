import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react'; // Import all icons

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} title - Title of the service.
 * @property {string} description - Description of the service.
 * @property {string} icon - Name of the Lucide icon to display.
 */

/**
 * ServiceCard component for displaying individual service details.
 * @param {ServiceCardProps} props - The component props.
 */
function ServiceCard({ title, description, icon }) {
  const IconComponent = LucideIcons[icon];

  if (!IconComponent) {
    console.warn(`Icon "${icon}" not found in LucideIcons.`);
    return null; // Or render a fallback icon/message
  }

  return (
    <motion.div
      className="bg-white rounded-lg shadow-md p-6 text-center flex flex-col items-center"
      whileHover={{ scale: 1.03, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="p-4 bg-primary-light rounded-full mb-4">
        <IconComponent className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">{title}</h3>
      <p className="text-neutral-600">{description}</p>
    </motion.div>
  );
}

export default ServiceCard;