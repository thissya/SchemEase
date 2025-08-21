const Button = ({ children, variant = "primary", fullWidth = false, onClick, type = "button", disabled }) => {
  const base = `py-2 px-4 rounded-lg font-medium focus:outline-none transition ${fullWidth ? 'w-full' : ''}`;
  const variants = {
    primary: 'bg-primary text-white hover:bg-green-700',
    secondary: 'bg-secondary text-white hover:bg-blue-600',
    outline: 'border border-primary text-primary hover:bg-blue-50',
    danger: 'bg-red-500 text-white hover:bg-red-600'
  };
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;