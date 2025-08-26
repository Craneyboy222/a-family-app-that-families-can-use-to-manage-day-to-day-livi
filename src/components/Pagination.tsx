import React from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';

interface PaginationProps {
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  totalCount,
  currentPage,
  pageSize,
  onPageChange
}) => {
  const paginationRange = usePagination({
    totalCount,
    pageSize,
    currentPage
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  return (
    <ul aria-label="Pagination Navigation" className="flex list-none">
      <li
        className={classNames(
          'page-item',
          { 'disabled': currentPage === 1 }
        )}
        onClick={onPrevious}
      >
        <FaChevronLeft />
      </li>
      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return <li key={idx} className="dots">&#8230;</li>;
        }

        return (
          <li
            key={idx}
            className={classNames('page-item', {
              'selected': pageNumber === currentPage
            })}
            onClick={() => onPageChange(pageNumber as number)}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={classNames(
          'page-item',
          { 'disabled': currentPage === Math.ceil(totalCount / pageSize) }
        )}
        onClick={onNext}
      >
        <FaChevronRight />
      </li>
    </ul>
  );
};

export default Pagination;