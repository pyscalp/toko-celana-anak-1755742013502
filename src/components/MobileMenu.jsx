import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';

/**
 * @typedef {Object} MobileMenuProps
 * @property {boolean} isOpen - Whether the mobile menu is open.
 * @property {() => void} onClose - Function to close the mobile menu.
 */

/**
 * Mobile menu component for small screens.
 * @param {MobileMenuProps} props - The component props.
 */
function MobileMenu({ isOpen, onClose }) {
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      initial="hidden"
      animate={isOpen ? 'visible' : 'hidden'}
      variants={menuVariants}
      className="fixed inset-0 bg-neutral-900 bg-opacity-95 z-50 flex flex-col items-center justify-center p-8 lg:hidden"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white p-2 rounded-full hover:bg-neutral-800 transition-colors"
        aria-label="Close menu"
      >
        <X className="w-8 h-8" />
      </button>

      <motion.nav
        className="flex flex-col space-y-6 text-center"
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
        }}
      >
        {NAV_LINKS.map((link) => (
          <motion.div key={link.name} variants={itemVariants}>
            <NavLink
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `text-3xl font-bold text-white hover:text-primary transition-colors duration-200 ${
                  isActive ? 'text-primary' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          </motion.div>
        ))}
      </motion.nav>
    </motion.div>
  );
}

export default MobileMenu;