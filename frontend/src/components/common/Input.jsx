import React, { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { formatClassNames } from '../../utils/helpers';

const CustomSelect = ({
  id,
  name,
  value,
  options = [],
  placeholder = 'Select an option',
  onChange,
  disabled = false,
  ...rest
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [maxMenuHeight, setMaxMenuHeight] = useState(260);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const listboxId = `${id}-listbox`;

  const selectedOption = options.find((opt) => opt.value === value) || null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside, { passive: true });
    window.addEventListener('keydown', handleEscape, true);

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      window.removeEventListener('keydown', handleEscape, true);
    };
  }, [isOpen]);

  const computePlacement = () => {
    const triggerEl = triggerRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const modalEl = triggerEl.closest('.kfc-modal');
    const bounds = modalEl
      ? modalEl.getBoundingClientRect()
      : { top: 12, bottom: window.innerHeight - 12 };

    const spaceBelow = Math.max(0, bounds.bottom - rect.bottom - 12);
    const spaceAbove = Math.max(0, rect.top - bounds.top - 12);
    const shouldOpenUp = spaceBelow < 190 && spaceAbove > spaceBelow;

    const available = shouldOpenUp ? spaceAbove : spaceBelow;
    setOpenUp(shouldOpenUp);
    setMaxMenuHeight(Math.max(140, Math.min(260, Math.floor(available))));
  };

  const handleToggle = () => {
    if (disabled) return;
    if (!isOpen) {
      computePlacement();
    }
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (option) => {
    if (option.value !== value) {
      onChange?.({
        target: {
          name,
          value: option.value,
        },
      });
    }
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (disabled || options.length === 0) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        computePlacement();
        setIsOpen(true);
        return;
      }
      const currentIdx = selectedOption
        ? Math.max(
            0,
            options.findIndex((opt) => opt.value === selectedOption.value)
          )
        : -1;
      const nextIdx =
        event.key === 'ArrowDown'
          ? (currentIdx + 1) % options.length
          : currentIdx <= 0
            ? options.length - 1
            : currentIdx - 1;
      handleSelect(options[nextIdx]);
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={formatClassNames('kfc-select', isOpen && 'kfc-select--open')}
    >
      <input type="hidden" name={name} value={selectedOption?.value || ''} />
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        disabled={disabled}
        className="kfc-field__control kfc-select__trigger"
        onClick={handleToggle}
        onKeyDown={handleKeyDown}
        {...rest}
      >
        <span
          className={formatClassNames(
            'kfc-select__value',
            !selectedOption && 'kfc-select__value--placeholder'
          )}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown size={17} className="kfc-select__chevron" aria-hidden="true" />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={id}
          className={formatClassNames(
            'kfc-select__menu',
            openUp && 'kfc-select__menu--up'
          )}
          style={{ maxHeight: `${maxMenuHeight}px` }}
        >
          {options.map((opt) => {
            const isSelected = Boolean(selectedOption && opt.value === selectedOption.value);
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                tabIndex={-1}
                className={formatClassNames(
                  'kfc-select__option',
                  isSelected && 'kfc-select__option--selected'
                )}
                onClick={() => handleSelect(opt)}
              >
                <span className="kfc-select__option-label">{opt.label}</span>
                {isSelected && (
                  <Check size={16} className="kfc-select__check" aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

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
  const reactId = useId();
  const inputId = id || name || reactId;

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
        <CustomSelect id={inputId} name={name} options={options} {...props} />
      ) : (
        <input id={inputId} name={name} type={type} className="kfc-field__control" {...props} />
      )}

      {error && <span className="kfc-field__error">{error}</span>}
    </div>
  );
};

export default Input;
