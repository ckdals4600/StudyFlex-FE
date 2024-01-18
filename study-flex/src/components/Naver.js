import naver from "../assets/icons/btnG_아이콘사각.png";

export default function Naver() {
  const handleNaver = () => {
    window.location.href = `https://nid.naver.com/oauth2.0/authorize?client_id=jCY_4IR0V30ue3FcwaJe&redirect_uri=${process.env.REACT_APP_DEPLOY_URL}app/naver/callback&response_type=code`;
  };

  return (
    <>
      <img
        onClick={handleNaver}
        src={naver}
        alt="네이버 로그인"
        className="md:w-12 w-10 rounded-full hover:cursor-pointer"
      />
    </>
  );
}
