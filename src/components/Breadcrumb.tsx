import React from 'react';
import { FaChevronRight } from 'react-icons/fa';

interface BreadcrumbItem {
  label: string;
  link: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <a href={item.link} className="text-blue-600 hover:text-blue-800">
              {item.label}
            </a>
            {index < items.length - 1 && <FaChevronRight className="mx-2" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumb;