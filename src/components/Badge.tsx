import React from 'react';

interface BadgeProps {
  label: string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ label, color = 'bg-blue-500' }) => {
  return (
    <span
      className={`inline-block px-2 py-1 text-xs font-semibold text-white ${color} rounded-full`}
      aria-label={label}
    >
      {label}
    </span>
  );
};

export default Badge;