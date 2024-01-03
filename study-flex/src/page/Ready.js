import React from "react";
import Icon from "../assets/icons/study_flex_logo.svg";
import { useNavigate } from "react-router-dom";

const Ready = () => {
  const navigate = useNavigate();
  const onHomeClick = () => {
    navigate("/signin");
  };
  return (
    <div className="text-center flex items-center flex-col pt-40 gap-20">
      <div className="text-3xl font-bold">준비중인 서비스 입니다</div>
      <input
        onClick={onHomeClick}
        type="button"
        value="홈으로 이동하기"
        className="border-2 border-black border-solid rounded-md px-10 py-3 bg-subColor shadow-2xl hover:cursor-pointer"
      />
      <img src={Icon} className="sm:w-1/2 md:w-1/4" />
    </div>
  );
};

export default Ready;
