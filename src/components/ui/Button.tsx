import React from 'react';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  fullWidth?: boolean;
}
export function Button({
  children,
  fullWidth,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`btn-primary-custom ${fullWidth ? 'w-100' : ''} ${className}`}
      {...props}>
      
      {children}
    </button>);

}