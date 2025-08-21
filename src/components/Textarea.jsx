/**
 * @typedef {Object} TextareaProps
 * @property {string} id - Unique ID for the textarea.
 * @property {string} label - Label text for the textarea.
 * @property {string} [placeholder] - Placeholder text.
 * @property {string} [value] - Current value of the textarea.
 * @property {(e: React.ChangeEvent<HTMLTextAreaElement>) => void} [onChange] - Change event handler.
 * @property {string} [error] - Error message to display.
 * @property {boolean} [required=false] - Whether the textarea is required.
 * @property {Object} [register] - React Hook Form register object.
 * @property {string} [className] - Additional CSS classes for the textarea element.
 */

/**
 * Reusable Textarea component with label and error handling.
 * @param {TextareaProps} props - The component props.
 */
function Textarea({ id, label, placeholder, value, onChange, error, required = false, register, className = '' }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="block text-sm font-medium text-neutral-800 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={4}
        className={`w-full px-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary transition-all duration-200 ${error ? 'border-red-500' : ''} ${className}`}
        {...(register && register(id))}
      ></textarea>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default Textarea;