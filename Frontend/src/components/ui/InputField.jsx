import { useState } from 'react';

const InputField = ({ label, name, type, value, onChange, placeholder, required }) => {
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState('');

  const validate = (value) => {
    if (required && !value) {
      setError('This field is required');
    } else {
      setError('');
    }
  };

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-medium text-white">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => {
          onChange(e);
          validate(e.target.value);
        }}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        className={`w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring focus:border-blue-500 ${touched && error ? 'border-red-500' : ''}`}
      />
      {touched && error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
};

export default InputField;