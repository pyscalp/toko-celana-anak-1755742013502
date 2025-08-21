/**
 * @typedef {Object} InputProps
 * @property {string} id - Unique ID for the input.
 * @property {string} label - Label text for the input.
 * @property {string} [type='text'] - Type of the input (text, email, password, etc.).
 * @property {string} [placeholder] - Placeholder text.
 * @property {string} [value] - Current value of the input.
 * @property {(e: React.ChangeEvent<HTMLInputElement>) => void} [onChange] - Change event handler.
 * @property {string} [error] - Error message to display.
 * @property {boolean} [required=false] - Whether the input is required.
 * @property {Object} [register] - React Hook Form register object.
 * @property {string} [className] - Additional CSS classes for the input element.
 */

/**
 * Reusable Input component with label and error handling.
 * @param {InputProps} props - The component props.
 */
function Input({ id, label, type = 'text', placeholder, value, onChange, error, required = false, register, className = '' }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-neutral-800 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary transition-all duration-200 ${error ? 'border-red-500' : ''} ${className}`}
        {...(register && register(id))}
      />
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default Input;