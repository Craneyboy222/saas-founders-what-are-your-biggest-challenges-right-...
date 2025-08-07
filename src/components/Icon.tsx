import React from 'react';
import classNames from 'classnames';

interface IconProps {
  name: string;
  size?: 'small' | 'medium' | 'large';
  color?: string;
}

const Icon: React.FC<IconProps> = ({ name, size = 'medium', color = 'currentColor' }) => {
  const iconClasses = classNames('inline-block', {
    'h-4 w-4': size === 'small',
    'h-6 w-6': size === 'medium',
    'h-8 w-8': size === 'large',
  });

  return <i className={`icon-${name} ${iconClasses}`} style={{ color }} aria-hidden="true" />;
};

export default Icon;
