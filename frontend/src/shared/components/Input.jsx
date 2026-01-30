/**
 * Composant Input réutilisable
 * Composant partagé
 */

import React from 'react';
import './Input.css';

export const Input = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder,
    required = false,
    error,
    icon
}) => {
    return (
        <div className="input-group">
            {label && (
                <label htmlFor={name} className="input-label">
                    {label} {required && <span className="required">*</span>}
                </label>
            )}
            <div className="input-wrapper">
                {icon && <span className="input-icon">{icon}</span>}
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    className={`input-field ${error ? 'input-error' : ''} ${icon ? 'input-with-icon' : ''}`}
                />
            </div>
            {error && <span className="error-message">{error}</span>}
        </div>
    );
};

export default Input;
