import React from 'react';
import { useDispatch } from 'react-redux';
import { filterItems } from '../redux/actions';

interface FilterProps {
  options: string[];
  label: string;
}

const Filter: React.FC<FilterProps> = ({ options, label }) => {
  const dispatch = useDispatch();

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(filterItems(e.target.value));
  };

  return (
    <div className="flex flex-col">
      <label htmlFor="filter" className="mb-2">{label}</label>
      <select id="filter" onChange={handleFilterChange} className="border border-gray-300 rounded px-4 py-2">
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
};

export default Filter;