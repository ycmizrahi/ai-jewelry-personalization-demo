import React from 'react';
import { Form } from 'react-bootstrap';

/**
 * NameInput Component
 * Input field for custom name with 9-character validation
 * @param {Object} props
 * @param {string} props.value - Current name value
 * @param {Function} props.onChange - Callback when value changes
 */
function NameInput({ value, onChange }) {
  const MAX_LENGTH = 9;
  const currentLength = value.length;
  const isAtLimit = currentLength >= MAX_LENGTH;

  const handleChange = (e) => {
    const newValue = e.target.value;
    // Only allow up to MAX_LENGTH characters
    if (newValue.length <= MAX_LENGTH) {
      onChange(newValue);
    }
  };

  return (
    <div className="name-input-section my-4">
      <Form.Group className="mb-0">
        <div className="name-input-header">
          <Form.Label className="mb-0 fw-bold">Enter name</Form.Label>
          <span
            className={`small ${isAtLimit ? 'text-danger' : 'text-muted'}`}
            aria-live="polite"
          >
            {currentLength}/{MAX_LENGTH} characters
          </span>
        </div>
        <Form.Control
          type="text"
          placeholder="Enter name (max 9 characters)"
          value={value}
          onChange={handleChange}
          maxLength={MAX_LENGTH}
          className={isAtLimit ? 'border-warning' : ''}
        />
      </Form.Group>
    </div>
  );
}

export default NameInput;
