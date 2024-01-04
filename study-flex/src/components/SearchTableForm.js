import { IoSearch } from "react-icons/io5";

const SearchTableForm = ({
  query,
  handleInputChange,
  handleQuerySubmit,
  formTitle,
}) => (
  <form
    className="border border-black bg-grayColor1  bg-opacity-50 p-3 mb-15 py-5"
    onSubmit={handleQuerySubmit}
  >
    <div className="font-bold text-xl mb-4">{formTitle}</div>
    <div className="flex justify-between">
      <input
        type="text"
        placeholder="검색어를 입력하세요."
        value={query}
        onChange={handleInputChange}
        className="bg-grayColor1 bg-opacity-70 border border-black w-5/6"
      />
      <button type="submit" className="border border-black w-10 h-10">
        <IoSearch size={40} />
      </button>
    </div>
  </form>
);

export default SearchTableForm;
