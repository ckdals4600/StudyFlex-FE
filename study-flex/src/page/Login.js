import React from "react";
import { useForm } from "react-hook-form";

function Login() {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => console.log(data);
  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5 flex flex-col justify-center items-center">
      <form
        className="mt-10 flex flex-col items-center justify-center gap-5 w-full"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="sm:text-4xl text-center md:text-4xl font-bold mt-20">
          회원 로그인
        </div>
        <input
          placeholder="ID"
          {...register("id", { required: true, maxLength: 20 })}
          className="border-2 border-gray-400 border-solid pl-5 sm:h-10 md:h-20 w-3/4 sm:text-xl md:text-3xl"
        />
        <input
          placeholder="PW"
          type="password"
          className="border-2 border-gray-400 border-solid pl-5 sm:h-10 md:h-20 w-3/4 sm:text-xl md:text-3xl"
          {...register("pw", { pattern: /^[A-Za-z]+$/i })}
        />
        <input
          className="bg-black text-white sm:h-10 md:h-20 w-3/4 hover:cursor-pointer sm:text-xl md:text-3xl"
          type="submit"
          value="로그인"
        />
      </form>
      <div className="mt-5 flex w-3/4 justify-between">
        <div className="select-none font-extrabold sm:text-lg md:text-2xl">
          <input type="checkbox" className="w-6 h-6 hover:cursor-pointer" />
          로그인유지
        </div>
        <div className="font-extrabold sm:text-lg md:text-2xl flex">
          <div className="border-r-2 border-black border-solid pr-2 hover:cursor-pointer">
            비밀번호찾기
          </div>
          <div className="pl-2 hover:cursor-pointer"> 회원가입</div>
        </div>
      </div>
      <div className="border-t-2 border-solid border-gray-300 mt-20 w-3/4 pt-20">
        <div className="sm:text-4xl text-center md:text-4xl font-bold">
          SNS로 로그인
        </div>
      </div>
    </div>
  );
}

export default Login;
