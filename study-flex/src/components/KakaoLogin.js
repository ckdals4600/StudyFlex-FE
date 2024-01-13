import axios from "axios";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { HashLoader } from "react-spinners";
import { useRecoilState } from "recoil";
import { EmailState } from "./atom";

export default function KakaoLogin() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const code = searchParams.get("code");
  const [cookies, setCookie] = useCookies();
  const [email, setEmail] = useRecoilState(EmailState);
  const navigate = useNavigate();
  const getToken = () => {
    axios
      .get(
        `${process.env.REACT_APP_BASE_URL}/app/member/kakao/callback?code=${code}`
      )
      .then((res) => {
        if (res.data.is_success) {
          setCookie("userToken", res.data.result.token.split(" ")[1]);
          setEmail(res.data.result.email);
          if (res.data.result.newUser) {
            navigate("/register");
          } else {
            navigate("/mypage");
          }
          setCookie("loginState", true);
        } else {
          alert("로그인에 실패했습니다.");
          navigate("/signin");
        }
      })
      .catch((e) => console.log(e));
  };
  useEffect(() => {
    getToken();
  }, []);
  return (
    <div className="px-10 py-10 h-screen">
      <div className="h-full flex justify-center items-center">
        <HashLoader color="#b4e42a" size="100px" />
      </div>
    </div>
  );
}
