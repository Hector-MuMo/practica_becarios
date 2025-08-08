import "../styles/pagination.css"

interface PaginationProps {
    pages: number,
    onClick: (value: number) => void
}

const Pagination = ({pages, onClick}: PaginationProps) => {
  
  const pagesList = Array.from({ length: pages }, (_, i) => i + 1)
  
    return (
    <div className="pagination-container">
        {pagesList.map((num) => 
            <>
                <button className="pagination-num" onClick={() => onClick(num)}>
                    {num}
                </button>
            </>
        )}
    </div>
  )
}

export default Pagination