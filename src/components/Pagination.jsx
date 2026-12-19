import { getPageRange } from '../utils/getPageRange.js'

function Pagination({ page, totalPages, onPageChange }) {
  const { pages } = getPageRange(page, totalPages)
  const isFirstPage = page <= 1
  const isLastPage = totalPages === 0 || page >= totalPages

  return (
    <nav className="pagination" aria-label="Пагінація"> 
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={isFirstPage}
      >
        Назад
      </button>

      <p className="pagination-status">
        Сторінка {page} з {totalPages}
      </p>

      <ol className="pagination-range">
        {pages.map((pageNumber) => (
          <li
            key={pageNumber}
            aria-current={pageNumber === page ? 'page' : undefined}
          >
            {pageNumber}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={isLastPage}
      >
        Вперед
      </button>
    </nav>
  )
}

export default Pagination
