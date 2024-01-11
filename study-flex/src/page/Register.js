import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import Terms from "../assets/terms/term";

const Register = () => {
  const [isChecked, setIsChecked] = useState(false);
  const { register, handleSubmit } = useForm();
  const onValid = (data) => {
    console.log(data);
  };
  const navigate = useNavigate();
  const onCertifyClick = () => {
    isChecked ? navigate("./certify") : alert("약관에 동의가 필요합니다.");
  };
  const onAgree = (e) => {
    e.target.checked ? setIsChecked(true) : setIsChecked(false);
    console.log(isChecked);
  };
  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5 px-5">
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
      <div className="mt-5">
        <div className="sm:text-2xl font-bold border-t-2 py-3">
          대학교 웹메일 인증하기
        </div>
        <div className="sm:text-xl border-b-2 py-3">
          Study Flex는 소속 대학교 웹메일인증 방식을 통해 철저한 실명제를
          바탕으로 스터디에 참여합니다.
          <br />
          <br />
          하단 약관 동의 후 웹메일 인증하기를 진행해주세요.
        </div>
      </div>
      <div>
        <div className="sm:text-2xl font-bold mt-10">약관 동의</div>
        <div className="text-xl mt-10 border-l-4 border-gray-200 pl-2 mb-2">
          이용 약관 동의(필수)
        </div>
        <div className="border-2 border-black border-solid h-56 overflow-y-scroll">
          {Terms[0]}
        </div>

        <div className="text-xl mt-10 border-l-4 border-gray-200 pl-2 mb-2">
          개인정보 수집에 의한 동의(필수)
        </div>
        <div className="border-2 border-black border-solid h-56 overflow-y-scroll">
          {Terms[1]}
        </div>

        <div className="flex justify-end text-xl font-bold items-center">
          <div className="mr-5 ">전체 동의하기</div>
          <input type="checkbox" className="w-5 h-5" onChange={onAgree} />
        </div>
      </div>
      <div className="text-center mt-5 text-2xl font-bold">
        <input
          type="button"
          value="웹 메일 인증하기"
          className="border-2 border-black border-solid rounded-md px-20 py-2 bg-subColor shadow-xl hover:cursor-pointer
          "
          onClick={onCertifyClick}
        />
      </div>
    </div>
  );
};

export default Register;
