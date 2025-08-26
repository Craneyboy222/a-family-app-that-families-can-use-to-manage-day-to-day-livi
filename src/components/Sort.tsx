import React from 'react';
import { useDispatch } from 'react-redux';
import { sortItems } from '../redux/actions';

const Sort: React.FC = () => {
  const dispatch = useDispatch();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(sortItems(e.target.value));
  };

  return (
    <div className="flex flex-col">
      <label htmlFor="sort" className="mb-2">Sort By</label>
      <select id="sort" onChange={handleSortChange} className="border border-gray-300 rounded px-4 py-2">
        <option value="date">Date</option>
        <option value="name">Name</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
};

export default Sort;