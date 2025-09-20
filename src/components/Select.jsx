import React from 'react';
import { ChevronDown } from 'lucide-react';

const Select = ({ 
  label, 
  options = [], 
  error, 
  className = '', 
  placeholder = 'Select an option',
  ...props 
}) => {
  const selectClasses = `w-full px-3 py-2 border rounded-md text-body bg-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-150 appearance-none ${
    error ? 'border-red-300' : 'border-gray-300'
  } ${className}`;
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div className="relative">
        <select className={selectClasses} {...props}>
          <option value="">{placeholder}</option>
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary pointer-events-none" />
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

export default Select;