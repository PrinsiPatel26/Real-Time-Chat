import React from 'react';
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export function Input({ label, id, ...props }: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="mb-3">
      {label &&
      <label
        htmlFor={inputId}
        className="form-label fw-medium"
        style={{
          fontSize: '0.9rem'
        }}>
        
          {label}
        </label>
      }
      <input id={inputId} className="form-input" {...props} />
    </div>);

}