import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * @typedef {'primary' | 'secondary' | 'outline'} ButtonVariant
 */

/**
 * @typedef {Object} ButtonProps
 * @property {string} [to] - Path for navigation if it's a link.
 * @property {string} children - Content of the button.
 * @property {ButtonVariant} [variant='primary'] - Visual style of the button.
 * @property {string} [className] - Additional CSS classes.
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 * @property {() => void} [onClick] - Click handler for the button.
 * @property {'submit' | 'button' | 'reset'} [type='button'] - Type of the button (for form).
 */

/**
 * Reusable Button component with variants and optional navigation.
 * @param {ButtonProps} props - The component props.
 */
function Button({ to, children, variant = 'primary', className = '', disabled = false, onClick, type = 'button' }) {
  let baseClasses = 'px-6 py-3 rounded-full font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-primary-dark focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-accent text-neutral-900 hover:bg-accent-dark focus:ring-accent';
      break;
    case 'outline':
      variantClasses = 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-primary-dark focus:ring-primary';
  }

  const combinedClasses = `${baseClasses} ${variantClasses} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`;

  const buttonContent = (
    <motion.button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
    >
      {children}
    </motion.button>
  );

  if (to) {
    return <Link to={to}>{buttonContent}</Link>;
  }

  return buttonContent;
}

export default Button;