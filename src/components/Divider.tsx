import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      className={orientation === 'horizontal' ? 'border-t my-4' : 'border-l mx-4'}
      role="separator"
      aria-orientation={orientation}
    />
  );
};

export default Divider;
