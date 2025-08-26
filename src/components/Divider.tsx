import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return orientation === 'horizontal' ? (
    <hr className="border-t border-gray-300 my-4" />
  ) : (
    <div className="border-r border-gray-300 mx-4 h-full"/>
  );
};

export default Divider;