import { React, useState } from "react";
import { useForm } from "react-hook-form";
import SearchInput from "../components/SearchInput";
import SearchTableForm from "../components/SearchTableForm";
import ListTableForm from "../components/ListTableForm";
import Pagination from "../components/Pagination";
import { useParams } from "react-router-dom";

const Inquiry = () => {
  const { register, handleSubmit } = useForm();
  const { studyNum } = useParams();
  const onValid = (data) => {
    console.log(data);
  };

  const [query, setQuery] = useState("");
  const handleInputChange = (event) => {
    setQuery(event.target.value);
  };

  const handleQuerySubmit = (apiUrl) => {
    console.log(`검색 API 주소: ${apiUrl}`);
    console.log(`검색어: ${query}`);

    // 여기에 API 요청 코드를 추가하세요.
    // 예를 들면, fetch 함수를 사용할 수 있습니다.
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        // 여기에서 검색 결과를 처리하세요.
        console.log(data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  const [currentPage, totalPages, handlePageChange] = useState("");

  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5">
      <SearchInput />
      <div className="text-3xl font-bold text-center my-10">공지사항</div>
      <SearchTableForm
        query={query}
        handleInputChange={handleInputChange}
        handleQuerySubmit={handleQuerySubmit}
        formTitle="공지사항 검색"
      />
      <ListTableForm apiUrl="app/notices" listName="noticeList" />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        handlePageChange={handlePageChange}
      />
    </div>
  );
};

export default Inquiry;
