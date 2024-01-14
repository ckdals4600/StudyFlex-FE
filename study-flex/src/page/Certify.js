import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Footer from "../components/Footer";
import SearchInput from "../components/SearchInput";
import SelectUni from "../components/SelectUni";
import axios from "axios";
import Timer from "../components/Timer";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";

const Certify = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [cookies] = useCookies();
  useEffect(() => {
    console.log(cookies);
  }, []);
  const navigate = useNavigate();
  const [uni, setUni] = useState("");
  const [isSearch, setIsSearch] = useState(false);
  const [isTimerStart, setIsTimerStart] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [uniEmail, setUniEmail] = useState("");

  const clear = () => {
    axios
      .post(`${process.env.REACT_APP_BASE_URL}/app/member/clear`)
      .then((res) => console.log(res));
  };
  const onValid = (data) => {
    console.log(data);
    clear();
    setUniEmail(data.emailAdr);
    setUni(data.uni);
    axios
      .post(`${process.env.REACT_APP_BASE_URL}/app/member/sendAuthCode`, {
        email: `${data.emailAdr}`,
        univName: `${data.uni}`,
      })
      .then((res) => {
        if (res.data.is_success) {
          alert("인증코드가 학교웹메일로 전송되었습니다.");
          setIsTimerStart(true);
        } else {
          alert("인증코드 전송에 실패했습니다. 정보를 확인해주세요.");
        }
      })
      .catch((e) => console.log(e));
  };
  const checkWebMail = (e) => {
    e.preventDefault();
    axios
      .post(
        `${process.env.REACT_APP_BASE_URL}/app/member/checkAuthCode`,
        {
          webEmail: `${uniEmail}`,
          univName: `${uni}`,
          code: `${e.target[0].value}`,
        },
        {
          headers: {
            Authorization: `${cookies.userToken}`,
          },
        }
      )
      .then((res) => {
        console.log(res);
        if (res.data.is_success) {
          alert("학교인증에 성공했습니다.");
          navigate("/mypage");
        } else {
          alert("학교인증에 실패했습니다. 인증코드를 확인해주세요.");
        }
      })
      .catch((e) => console.log(e));
  };

  return (
    <div className="sm:px-20 md:px-56 mx-2 py-5 px-3">
      {isSearch ? (
        <div className="flex justify-center items-center h-dvh w-dvw absolute bottom-0 right-0 bg-black bg-opacity-70 z-50">
          <SelectUni setIsSearch={setIsSearch} setUni={setUni} uni={uni} />
        </div>
      ) : null}
      <SearchInput />

      <div className="mt-10 pb-10">
        <form onSubmit={handleSubmit(onValid)}>
          <div className="text-2xl font-bold border-t-2 pt-5">아이디 입력</div>
          <input
            placeholder="아이디 입력"
            {...register("userId", { required: true })}
            aria-invalid={errors.userId ? "true" : "false"}
            className="border-2 border-solid mt-5 w-full h-12 focus:outline-mainColor"
          />
          {errors.userId?.type === "required" && (
            <p role="alert" className="text-red-500">
              필수 입력 항목입니다.
            </p>
          )}

          <div className="mt-10 text-2xl font-bold">학교 선택</div>
          <div className="mt-5 flex sm:flex-row flex-col">
            <div className="w-full sm:w-3/4">
              <input
                placeholder="소속대학교 선택"
                {...register("uni", { required: true })}
                aria-invalid={errors.uni ? "true" : "false"}
                className="border-2 border-solid w-full h-12 focus:outline-mainColor select-none"
                value={uni}
              />
              {errors.uni?.type === "required" && (
                <p role="alert" className="text-red-500">
                  필수 입력 항목입니다.
                </p>
              )}
            </div>
            <div
              onClick={() => {
                setIsSearch(true);
              }}
              className="border-2 border-black border-solid sm:w-1/4 w-full h-12 bg-mainColor hover:cursor-pointer flex justify-center items-center"
            >
              <div>학교선택</div>
            </div>
          </div>
          <div className="mt-5 flex sm:flex-row flex-col">
            <div className="w-full md:w-3/4 ">
              <input
                type="email"
                placeholder="이메일 주소 입력"
                {...register("emailAdr", { required: true })}
                aria-invalid={errors.emailAdr ? "true" : "false"}
                className="w-full h-12 focus:outline-mainColor border-2 border-solid"
              />
              {errors.emailAdr?.type === "required" && (
                <p role="alert" className="text-red-500">
                  필수 입력 항목입니다.
                </p>
              )}
            </div>
            <input
              type="submit"
              value="인증코드 받기"
              className="border-2 border-black border-solid sm:w-1/4 w-full h-12 bg-mainColor hover:cursor-pointer flex justify-center items-center"
            />
          </div>
        </form>

        <form onSubmit={checkWebMail}>
          <div className="mt-10 text-2xl font-bold border-t-2 pt-5">
            인증코드 입력하기
          </div>
          <div className="w-full flex mt-5">
            <input
              placeholder="인증코드 입력"
              className="border-solid border-2 w-3/4 h-12 focus:outline-mainColor"
            />
            <input
              type="submit"
              value="인증하기"
              className="border-2 w-1/4 h-12 border-black bg-mainColor hover:cursor-pointer"
            />
          </div>
          {isTimerStart ? (
            <div className="w-full gap-2 flex justify-end">
              <div>남은시간</div>
              <Timer />
            </div>
          ) : null}
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Certify;
