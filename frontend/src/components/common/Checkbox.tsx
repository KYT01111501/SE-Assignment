import React, { useState } from 'react';

interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label = '',
  checked = false,
  onChange,
}) => {
  const [isChecked, setIsChecked] = useState(checked);

  const handleToggle = () => {
    const newValue = !isChecked;
    setIsChecked(newValue);
    if (onChange) {
          onChange(newValue);
    }
  };

  return (
    <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
      <span
        onClick={handleToggle}
        style={{
          width: '18px',
          height: '18px',
          borderRadius: '20%',
          border: '2px solid #E4E4E7',
          display: 'inline-block',
          marginRight: '10px',
          position: 'relative',
          backgroundColor: isChecked ? '#E4E4E7' : 'transparent',
          transition: '0.2s'
        }}
      ></span>
      {label}
    </label>
  );
};

export default Checkbox;
