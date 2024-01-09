import React from "react";
import { useForm } from "react-hook-form";
import kakao from "../assets/icons/kakaotalk_sharing_btn_small.png";
import naver from "../assets/icons/btnG_아이콘사각.png";
import apple from "../assets/icons/appleid_button@2x.png";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const STATE = "false";
  const NAVER_AUTH_URL = `https://nid.naver.com/oauth2.0/authorize?response_type=code&client_id=${process.env.REACT_APP_NAVER_CLIENT_ID}&state=${STATE}&redirect_uri=${process.env.REACT_APP_NAVER_REDIRECT_URI}`;

  const KAKAO_URL = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=${process.env.REACT_APP_KAKAO_KEY}&redirect_uri=${process.env.REACT_APP_KAKAO_URI}`;

  const handleKakaoLogin = () => {
    window.location.href = KAKAO_URL;
  };

  const handleNaver = () => {
    window.location.href = NAVER_AUTH_URL;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => console.log(data);
  return (
    <div className="sm:px-10 mx-2 py-5 flex flex-col justify-center items-center">
      <form
        className="mt-10 flex flex-col items-center justify-center gap-5 w-80 md:w-5/12 "
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="w-full">
          <div className="sm:text-3xl text-center md:text-3xl font-bold mt-10">
            회원 로그인
          </div>
          <input
            placeholder="ID"
            {...register("id", { required: true, maxLength: 20 })}
            aria-invalid={errors.id ? "true" : "false"}
            className="border-2 border-gray-400 border-solid pl-5 sm:h-10 md:h-15 w-full sm:text-xl md:text-2xl focus:outline-mainColor"
          />
          {errors.id?.type === "required" && (
            <div role="alert" className="text-red-500 w-full">
              아이디를 입력하세요.
            </div>
          )}
        </div>

        <div className="w-full">
          <input
            placeholder="PW"
            type="password"
            className="border-2 border-gray-400 border-solid pl-5 sm:h-10 md:h-15 w-full md:text-2xl focus:outline-mainColor"
            {...register("pw", { pattern: /^[A-Za-z]+$/i })}
            aria-invalid={errors.pw ? "true" : "false"}
          />
          {errors.id?.type === "required" && (
            <div role="alert" className="text-red-500 w-full">
              비밀번호를 입력하세요.
            </div>
          )}
        </div>
        <input
          className="bg-black text-white sm:h-10 md:h-15 w-full hover:cursor-pointer sm:text-xl md:text-2xl"
          type="submit"
          value="로그인"
        />
      </form>

      <div className="mt-5 flex gap-5 w-80 md:w-5/12 justify-between">
        <div className="select-none font-bold text-sm flex items-center">
          <input
            type="checkbox"
            className="md:w-4 md:h-4 sm:w-3 sm:h-3 hover:cursor-pointer"
          />
          <div>로그인유지</div>
        </div>
        <div className="font-bold text-sm flex">
          <div className="border-r-2 border-black border-solid pr-2 hover:cursor-pointer">
            비밀번호찾기
          </div>
          <div className="pl-2 hover:cursor-pointer"> 회원가입</div>
        </div>
      </div>

      <div className="gap-5 w-80 md:w-5/12 border-t-2 border-solid border-gray-300 mt-10 pt-10">
        <div className="sm:text-3xl text-center md:text-3xl font-bold">
          SNS로 로그인
        </div>
        <div className="flex justify-center items-center gap-11 mt-10 mb-10">
          <img
            onClick={handleKakaoLogin}
            src={kakao}
            alt="카카오톡 로그인"
            className="md:w-12 w-10 rounded-full hover:cursor-pointer"
          />
          <img
            onClick={handleNaver}
            src={naver}
            alt="네이버 로그인"
            className="md:w-12 w-10 rounded-full"
          />
          <img
            src={apple}
            alt="애플 로그인"
            className="md:w-12 w-10 rounded-full"
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
