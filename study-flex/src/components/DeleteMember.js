import axios from "axios";
import { useState } from "react";
import { useCookies } from "react-cookie";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useRecoilState } from "recoil";
import { EmailState } from "./atom";

export default function DeleteMember({ setIsDClicked }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onChange" });
  const [isError, setIsError] = useState(false);
  const [cookies, removeCookie] = useCookies();
  const [emailState, setEmailState] = useRecoilState(EmailState);
  const onValid = (data) => {
    console.log(cookies);
    if (data.pw !== data.pwCheck) {
      setIsError(true);
    } else {
      setIsError(false);
      axios
        .delete(`${process.env.REACT_APP_BASE_URL}/app/member/deleteMember`, {
          password: `${data.pwCheck}`,
        })
        .then((res) => {
          alert("정보가 삭제되었습니다.");
          removeCookie("loginState");
          removeCookie("userToken");
          setEmailState("");
          navigate("/");
        })
        .catch((e) => console.log(e));
    }
  };
  const navigate = useNavigate();
  const onClickCancel = () => {
    setIsDClicked(false);
  };

  return (
    <>
      <div className="bg-slate-100 rounded-xl sm:w-7/12 w-9/12 h-2/3 py-5 px-3">
        <div className="sm:text-3xl text-xl font-bold pb-5 border-b-2">
          회원탈퇴
        </div>

        <form
          className="border-black h-2/3 p-5 mt-10 flex flex-col gap-7"
          onSubmit={handleSubmit(onValid)}
        >
          <div>
            <div>비밀번호입력</div>
            <input
              {...register("pw", { required: true })}
              className="border-2 w-full h-10"
              placeholder="비밀번호 입력"
            />
          </div>
          <div>
            <div>비밀번호 확인</div>
            <div>
              <input
                {...register("pwCheck")}
                className="border-2 w-full h-10"
                placeholder="비밀번호 확인"
              />
              {isError ? (
                <div className="text-red-500">비밀번호가 일치하지 않는다.</div>
              ) : null}
            </div>
          </div>
          <div>확인을 누르면 회원 정보가 삭제됩니다.</div>
          <div className="flex justify-center items-center gap-5 mt-8">
            <div
              className="border-2 border-black sm:px-20 sm:py-2 px-8 py-2 cursor-pointer"
              onClick={onClickCancel}
            >
              취소
            </div>
            <input
              type="submit"
              value="확인"
              className="border-2 border-black sm:px-20 sm:py-2 px-8 py-2 cursor-pointer bg-mainColor"
            />
          </div>
        </form>
      </div>
    </>
  );
}
