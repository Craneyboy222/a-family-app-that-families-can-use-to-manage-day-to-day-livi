import React, { useState, ReactNode } from 'react';

interface TabItem {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <ul className="flex border-b">
        {tabs.map((tab, index) => (
          <li key={index} className="mr-1">
            <button
              className={`inline-block py-2 px-4 ${index === activeIndex ? 'text-blue-500 border-blue-500' : 'text-gray-500 border-transparent'} font-semibold hover:text-blue-800 hover:border-blue-800`}
              onClick={() => setActiveIndex(index)}
              aria-selected={index === activeIndex}
              role="tab"
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="p-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;