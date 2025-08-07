import React from 'react';
import classNames from 'classnames';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <nav aria-label="Page navigation">
      <ul className="inline-flex items-center space-x-2">
        <li>
          <button
            className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <FaAngleLeft />
          </button>
        </li>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map(page => (
          <li key={page}>
            <button
              className={classNames(
                'px-3 py-1 rounded-md',
                {
                  'bg-blue-500 text-white': page === currentPage,
                  'bg-gray-200 hover:bg-gray-300': page !== currentPage
                }
              )}
              onClick={() => handlePageChange(page)}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          </li>
        ))}
        <li>
          <button
            className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <FaAngleRight />
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
