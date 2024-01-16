import { useForm } from "react-hook-form";
import apple from "../assets/icons/appleid_button@2x.png";
import Footer from "../components/Footer";
import Kakao from "../components/Kakao";
import Naver from "../components/Naver";
import axios from "axios";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useRecoilState, useSetRecoilState } from "recoil";
import { EmailState } from "../components/atom";

function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [cookies, setCookies] = useCookies();
  const setEmail = useSetRecoilState(EmailState);

  const onSubmit = (data) => {
    axios
      .post("http://43.202.229.53:8080/app/member/login", {
        email: `${data.id}`,
        password: `${data.pw}`,
      })
      .then((res) => {
        console.log(res);
        if (res.data.is_success) {
          const result = res.data.result;
          console.log(result);
          setCookies("userToken", result.token.split(" ")[1]);
          console.log(result.email);
          setEmail(result.email);
          setCookies("loginState", true);
          navigate("/");
        } else {
          alert("로그인에 실패했습니다.");
        }
      })
      .catch((e) => console.log(e));
  };
  return (
    <div className="sm:px-10 py-5 flex flex-col justify-center items-center bg-white">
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
            {...register("id", { required: true })}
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
            {...register("pw", { required: true })}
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
          {/*<div className=" border-solid pr-2 hover:cursor-pointer">
            비밀번호찾기
          </div>
           <div className="pl-2 hover:cursor-pointer" onClick={()=>alert("sns로 로그인해주세요")}> 회원가입</div> */}
        </div>
      </div>

      <div className="gap-5 w-80 md:w-5/12 border-t-2 border-solid border-gray-300 mt-10 pt-10">
        <div className="sm:text-3xl text-center md:text-3xl font-bold">
          SNS로 로그인
        </div>
        <div className="flex justify-center items-center gap-11 mt-10 mb-10">
          <Kakao />
          <Naver />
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
