import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: string;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-300 rounded mb-2">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full text-left p-4 bg-gray-100 focus:outline-none focus:bg-gray-200">
        {title}
      </button>
      {isOpen && <div className="p-4">{content}</div>}
    </div>
  );
};

export default Accordion;