import React from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";

const Certify = () => {
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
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
      <div className="mt-10 border-b-2 border-solid pb-10">
        <form>
          <div className="text-2xl font-bold border-t-2 pt-5">학교선택</div>
          <input
            placeholder="이메일 주소 입력"
            {...register("uni")}
            className="border-2 border-solid mt-5 w-full h-12 focus:outline-mainColor"
          />
          <div className="mt-10 text-2xl font-bold">학교 선택</div>
          <div className="mt-5 flex">
            <input
              placeholder="소속대학교 선택"
              className="border-2 border-solid w-3/4 h-12 focus:outline-mainColor"
            />
            <input
              type="button"
              value="학교선택"
              className="border-2 border-black border-solid w-1/4 h-12 bg-mainColor hover:cursor-pointer "
            />
          </div>
          <input
            placeholder="이메일 주소 입력"
            className="mt-5 w-full h-12 focus:outline-mainColor border-2 border-solid"
          />
        </form>
      </div>
      <div>
        <form>
          <div className="mt-5 text-2xl font-bold">인증코드 입력하기</div>
          <div className="w-full flex mt-5">
            <input
              placeholder="인증코드 입력"
              className="border-solid border-2 w-3/4 h-12 focus:outline-mainColor"
            />
            <input
              type="button"
              value="인증하기"
              className="border-2 w-1/4 h-12 border-black bg-mainColor hover:cursor-pointer"
            />
          </div>
          <div className="w-full gap-2 flex justify-end">
            <div>남은시간</div>
            <div className="text-red-500">05:00</div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Certify;
