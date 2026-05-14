export const Input = ({ label, errorMessage, ...props }) => (
  <div className="flex flex-col gap-1 mb-4">
    {label && <label className="text-sm font-semibold">{label}</label>}
    <input className={`border p-2 rounded ${errorMessage ? 'border-red-500' : 'border-gray-300'} text-black`} {...props} />
    {errorMessage && <span className="text-red-500 text-xs">{errorMessage}</span>}
  </div>
);