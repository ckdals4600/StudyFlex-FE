import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import Footer from "../components/Footer";
import SearchInput from "../components/SearchInput";
import { useCookies } from "react-cookie";

const Certify = () => {
  const [cookies, setCookie] = useCookies(["n"]);
  useEffect(() => {
    console.log(cookies);
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onValid = (data) => console.log(data);

  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5 px-5">
      <SearchInput />

      <div className="mt-10 pb-10">
        <form onSubmit={handleSubmit(onValid)}>
          <div className="text-2xl font-bold border-t-2 pt-5">학교선택</div>

          <input
            placeholder="이메일 주소 입력"
            {...register("university", { required: true })}
            aria-invalid={errors.university ? "true" : "false"}
            className="border-2 border-solid mt-5 w-full h-12 focus:outline-mainColor"
          />
          {errors.university?.type === "required" && (
            <p role="alert" className="text-red-500">
              필수 입력 항목입니다.
            </p>
          )}

          <div className="mt-10 text-2xl font-bold">학교 선택</div>
          <div className="mt-5 flex">
            <div className="w-3/4">
              <input
                placeholder="소속대학교 선택"
                {...register("school", { required: true })}
                aria-invalid={errors.school ? "true" : "false"}
                className="border-2 border-solid w-full h-12 focus:outline-mainColor"
              />
              {errors.school?.type === "required" && (
                <p role="alert" className="text-red-500">
                  필수 입력 항목입니다.
                </p>
              )}
            </div>
            <div className="border-2 border-black border-solid w-1/4 h-12 bg-mainColor hover:cursor-pointer flex justify-center items-center">
              <div>학교선택</div>
            </div>
          </div>
          <input
            placeholder="이메일 주소 입력"
            {...register("emailAdr", { required: true })}
            aria-invalid={errors.emailAdr ? "true" : "false"}
            className="mt-5 w-full h-12 focus:outline-mainColor border-2 border-solid"
          />
          {errors.emailAdr?.type === "required" && (
            <p role="alert" className="text-red-500">
              필수 입력 항목입니다.
            </p>
          )}
          <input type="submit" className="hidden" />
        </form>

        <form>
          <div className="mt-10 text-2xl font-bold border-t-2 pt-5">
            인증코드 입력하기
          </div>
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
      <Footer />
    </div>
  );
};

export default Certify;
