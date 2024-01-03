import { React, useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";

const Inquiry = () => {
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };

  const [query, setQuery] = useState("");
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleQuerySubmit = (event) => {
    event.preventDefault();
    console.log(`검색어: ${query}`);
  };

  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5">
      <form
        onSubmit={handleSubmit(onValid)}
        className="relative flex items-center"
      >
        <button className="absolute left-4">
          <IoSearch />
        </button>
        <input
          placeholder="어떤 스터디를 찾으시나요?"
          {...register("search")}
          className="border border-grayColor1 p-2 w-full rounded-full pl-10 focus:outline-mainColor"
        />
      </form>
      <div className="text-3xl font-bold text-center my-10">문의사항</div>
      <form
        className="border border-black bg-grayColor1  bg-opacity-50 p-3 mb-15 py-5"
        onSubmit={handleQuerySubmit}
      >
        <div className="font-bold text-xl mb-4">문의사항 검색</div>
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
      <div className="border border-black my-10">
        <table className="w-full border-collapse space-y-2">
          <tbody>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="border-b border-black h-14">
              <td className="p-2"></td>
            </tr>
            <tr className="h-14">
              <td className="p-2"></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className="flex justify-center space-x-2 my-4">
        <button className="border border-black px-3 py-1 bg-mainColor">
          <img src="left.png" />
        </button>
        <button className="px-3 py-2">1</button>
        <button className="px-3 py-2">2</button>
        <button className="px-3 py-2">3</button>
        <button className="px-3 py-2">4</button>
        <button className="px-3 py-2">5</button>
        <button className="border border-black px-3 py-1 bg-mainColor">
          <img src="right.png" />
        </button>
      </div>
    </div>
  );
};

export default Inquiry;
