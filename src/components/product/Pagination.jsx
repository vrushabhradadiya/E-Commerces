
export default function Pagination({ CurrentPage, TotalPage=1, onPageChange }) {

    return (
        <div className="flex justify-center items-center gap-2 py-7 flex-wrap">
            <button
                disabled={CurrentPage === 1}
                onClick={() => onPageChange(CurrentPage - 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-blue-500 hover:text-white disabled:opacity-40"
            >
                Previous
            </button>
            <button
                disabled={CurrentPage === 1}
                onClick={() => onPageChange(1)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-blue-500 hover:text-white disabled:opacity-40"
            >
                1
            </button>
            {[CurrentPage - 1, CurrentPage, CurrentPage + 1]
                .filter(n => n >= 1 && n <= TotalPage)
                .map(n => (
                    <button
                        key={n}
                        onClick={() => onPageChange(n)}
                        className={`px-4 py-2 rounded-lg border transition ${CurrentPage === n
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-100'
                            }`}
                    >
                        {n}
                    </button>
                ))}
            <button
                disabled={CurrentPage === TotalPage}
                onClick={() => onPageChange(TotalPage)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-blue-500 hover:text-white disabled:opacity-40"
            >
                {TotalPage}
            </button>
            <button
                disabled={CurrentPage === TotalPage}
                onClick={() => onPageChange(CurrentPage + 1)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-blue-500 hover:text-white disabled:opacity-40"
            >
                Next
            </button>
        </div>
    )
}
