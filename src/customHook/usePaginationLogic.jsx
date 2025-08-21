import { useState } from "react";

function usePaginationLogic() {
  const [pages, setPage] = useState(1);
  const [totalAmount, setTotalAmount] = useState(100);
  const [perPage, setPerPage] = useState(10);

  const handleChangePage = (newPage) => {
    setPage(newPage);
  };

  return {
    pages,
    handleChangePage,

    totalAmount,
    setTotalAmount,
    perPage,
    setPerPage,
  };
}

export default usePaginationLogic;
