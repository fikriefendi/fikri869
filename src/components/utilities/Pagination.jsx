const Pagination = ({ page, lastPage, setPage }) => {

    const scrollTop = () => {
        scrollTo({
            behavior: "smooth",
            top: 0
        })
    }

    const handleNextPage = () => {
        setPage((prevState) => prevState + 1)
        scrollTop()
    }

    const handlePrevPage = () => {
        setPage((prevState) => prevState - 1)
        scrollTop()
    }

    return (
        <div className="flex justify-center items-center py-4 px-2 gap-4 text-xl">
            {page <= 1 ? null :
                <button onClick={handlePrevPage} className="transition-all hover:text-red-700 cursor-pointer">Previous</button>
            }
            <p>{page} 0f {lastPage}</p>
            {page >= lastPage ? null :
                <button onClick={handleNextPage} className="transition-all hover:text-red-700 cursor-pointer">Next</button>}
        </div>
    )

}

export default Pagination