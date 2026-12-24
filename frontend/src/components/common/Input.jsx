import React from 'react';
import { formatClassNames } from '../../utils/helpers';

const Input = ({
  label,
  id,
  name,
  type = 'text',
  as = 'input',
  options = [],
  error = '',
  className = '',
  ...props
}) => {
  const inputId = id || name;

  return (
    <div className={formatClassNames('kfc-field', className)}>
      {label && (
        <label htmlFor={inputId} className="kfc-field__label">
          {label}
        </label>
      )}

      {as === 'textarea' ? (
        <textarea id={inputId} name={name} className="kfc-field__control kfc-field__textarea" {...props} />
      ) : as === 'select' ? (
        <select id={inputId} name={name} className="kfc-field__control" {...props}>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input id={inputId} name={name} type={type} className="kfc-field__control" {...props} />
      )}

      {error && <span className="kfc-field__error">{error}</span>}
    </div>
  );
};

export default Input;
