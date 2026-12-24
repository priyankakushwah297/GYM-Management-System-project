import React from 'react';
import { formatClassNames } from '../../utils/helpers';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={formatClassNames(
        'kfc-btn',
        `kfc-btn--${variant}`,
        `kfc-btn--${size}`,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
