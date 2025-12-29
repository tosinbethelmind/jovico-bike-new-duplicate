import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  // Enhanced base styles: shadow, active scale, better transitions
  const baseStyles = "inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 shadow-sm hover:shadow-md";
  
  const variants = {
    primary: "bg-jovico-green text-white hover:bg-jovico-darkGreen focus:ring-jovico-green border border-transparent",
    secondary: "bg-jovico-black text-white hover:bg-gray-800 focus:ring-jovico-black border border-transparent",
    accent: "bg-jovico-orange text-white hover:bg-orange-600 focus:ring-jovico-orange border border-transparent",
    outline: "border-2 border-jovico-green text-jovico-green hover:bg-jovico-green hover:text-white focus:ring-jovico-green bg-transparent",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-base",
    lg: "px-8 py-3.5 text-lg",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;