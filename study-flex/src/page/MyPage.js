import React, { useEffect } from "react";
import Person from "../assets/icons/personIcon.svg";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useRecoilValue } from "recoil";
import { EmailState } from "../components/atom";

const MyPage = () => {
  const [cookies] = useCookies();
  const navigate = useNavigate();
  const email = useRecoilValue(EmailState);
  useEffect(() => {
    console.log(cookies);
  }, []);
  return (
    <div className="sm:px-10 md:px-46 mx-2 py-5 flex flex-col px-3">
      <div className="md:w-full flex justify-start gap-2 items-center">
        <img src={Person} className="md:mr-3" />
        <div>
          <div className="flex justify-center items-center gap-4">
            <div className="md:text-3xl sm:text-xl font-bold">김이안</div>
            <div className="md:text-xl sm:text-xs text-xs font-bold">
              (한국외국어대학교 재학)
            </div>
          </div>
          <div className="pl-1 text-xs font-bold text-gray-400">
            {email}
          </div>
        </div>
        <div className="text-xs border-2 border-black border-solid rounded-md p-1 bg-subColor shadow-md">
          인증완료
        </div>
      </div>
      <div className="mt-10 md:grid md:grid-flow-col md:grid-cols-2 md:gap-5">
        <div className="mb-10 ">
          <div className="text-2xl font-bold border-b-2 py-2 ">계정</div>
          <div className="text-lg font-bold  border-b-2 py-2">이메일 변경</div>
          <div className="text-lg font-bold  border-b-2 py-2">
            비밀번호 변경
          </div>
          <div
            className="text-lg font-bold  border-b-2 py-2"
            onClick={() => {
              navigate("/");
            }}
          >
            내 스터디
          </div>
        </div>
        <div>
          <div className="text-2xl font-bold border-b-2 py-2">이용안내</div>
          <div className="text-lg font-bold  border-b-2 py-2">문의하기</div>
          <div className="text-lg font-bold  border-b-2 py-2">공지사항</div>
          <div className="text-lg font-bold  border-b-2 py-2">
            서비스 이용 약관
          </div>
          <div className="text-lg font-bold  border-b-2 py-2">서비스 정보</div>
          <div className="text-lg font-bold  border-b-2 py-2">회원탈퇴</div>
        </div>
      </div>
    </div>
  );
};

export default MyPage;
