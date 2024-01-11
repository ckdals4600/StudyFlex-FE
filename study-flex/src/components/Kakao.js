import kakao from "../assets/icons/kakaotalk_sharing_btn_small.png";
import axios from "axios";

export default function Kakao() {
  const handleKakao = () => {
    window.location.href = `https://kauth.kakao.com/oauth/authorize?response_type=code&client_id=a6e75ba812b0214d4f01fdaec0af6ac1&redirect_uri=${process.env.REACT_APP_BASE_URL}/app/member/kakao/callback`;
  };
  return (
    <>
      <img
        onClick={handleKakao}
        src={kakao}
        alt="카카오톡 로그인"
        className="md:w-12 w-10 rounded-full hover:cursor-pointer"
      />
    </>
  );
}
