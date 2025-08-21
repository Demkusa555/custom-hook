import usePaginationLogic from "./customHook/usePaginationLogic";

function App() {
  const { pages, handleChangePage } = usePaginationLogic();

  const page = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "15px",
      }}
    >
      {page.map((singlePage) => {
        return (
          <div
            onClick={() => {
              handleChangePage(singlePage);
            }}
            key={singlePage}
            style={{
              width: "30px",
              height: "30px",
              border: "1px solid black",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: page === singlePage,
              color: "red",
            }}
          >
            {singlePage}
          </div>
        );
      })}
    </div>
  );
}

export default App;
